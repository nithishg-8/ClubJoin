"use strict";

const STORAGE_KEY = "clubjoin-registrations";
const form = document.querySelector("#registration-form");
const list = document.querySelector("#registration-list");
const emptyState = document.querySelector("#empty-state");
const memberCount = document.querySelector("#member-count");
const formMessage = document.querySelector("#form-message");

const fields = {
  name: { input: document.querySelector("#student-name"), error: document.querySelector("#name-error") },
  department: { input: document.querySelector("#department"), error: document.querySelector("#department-error") },
  email: { input: document.querySelector("#email"), error: document.querySelector("#email-error") },
  club: { input: document.querySelector("#club"), error: document.querySelector("#club-error") },
};

function readRegistrations() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter((item) =>
      item && typeof item.name === "string" && typeof item.department === "string" &&
      typeof item.email === "string" && typeof item.club === "string"
    ) : [];
  } catch (error) {
    console.error("Could not read saved club registrations.", error);
    return [];
  }
}

let registrations = readRegistrations();

function validateField(fieldName) {
  const field = fields[fieldName];
  const value = field.input.value.trim();
  let message = "";

  if (!value) {
    const labels = { name: "your name", department: "your department", email: "your email address" };
    message = fieldName === "club" ? "Please choose a club." : `Please enter ${labels[fieldName]}.`;
  } else if (fieldName === "name" && value.length < 2) {
    message = "Your name must be at least 2 characters.";
  } else if (fieldName === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
    message = "Enter a valid email address, like you@college.edu.";
  }

  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

function makeStudentCard(student) {
  const card = document.createElement("article");
  card.className = "student-card";
  const avatar = document.createElement("span");
  avatar.className = "student-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = student.name.split(/\s+/).slice(0, 2).map((part) => part[0].toUpperCase()).join("");

  const info = document.createElement("div");
  info.className = "student-info";
  const name = document.createElement("h3");
  name.className = "student-name";
  name.textContent = student.name;
  const details = document.createElement("p");
  details.className = "student-detail";
  details.textContent = `${student.department} · ${student.email}`;
  const club = document.createElement("span");
  club.className = "student-club";
  club.textContent = student.club;

  info.append(name, details, club);
  card.append(avatar, info);
  return card;
}

function renderRegistrations() {
  list.replaceChildren();
  
  if (registrations.length === 0) {
    list.append(emptyState);
  } else {
    registrations.forEach((student) => list.append(makeStudentCard(student)));
  }
  memberCount.textContent = `${registrations.length} ${registrations.length === 1 ? "member" : "members"}`;
}

Object.keys(fields).forEach((fieldName) => {
  const input = fields[fieldName].input;
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") validateField(fieldName);
    formMessage.textContent = "";
  });
  input.addEventListener("change", () => {
    if (input.getAttribute("aria-invalid") === "true") validateField(fieldName);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  const valid = Object.keys(fields).map(validateField).every(Boolean);

  if (!valid) {
    Object.values(fields).find((field) => field.input.getAttribute("aria-invalid") === "true").input.focus();
    return;
  }

  const student = {
    name: fields.name.input.value.trim(),
    department: fields.department.input.value,
    email: fields.email.input.value.trim(),
    club: fields.club.input.value,
  };
  registrations.unshift(student);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
  } catch (error) {
    registrations.shift();
    console.error("Could not save club registration.", error);
    formMessage.textContent = "We couldn't save your registration. Check your browser storage settings and try again.";
    return;
  }

  renderRegistrations();
  form.reset();
  Object.values(fields).forEach((field) => {
    field.input.removeAttribute("aria-invalid");
    field.error.textContent = "";
  });
  formMessage.textContent = `You're on the list! Welcome to ${student.club}.`;
});

renderRegistrations();
