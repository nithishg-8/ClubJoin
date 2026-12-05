const form = document.getElementById("registration-form");
const message = document.getElementById("message");
const studentList = document.getElementById("student-list");
const emailInput = document.getElementById("email");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  message.className = "";
  const name = document.getElementById("name").value.trim();
  const department = document.getElementById("department").value.trim();
  const email = emailInput.value.trim();
  const club = document.getElementById("club").value;
  if (name === "" || department === "" || email === "") {
    message.textContent = "Please fill in all the fields.";
    return;
  }
  if (!emailInput.checkValidity()) {
    message.textContent = "Please enter a valid email address.";
    return;
  }
  if (club === "") {
    message.textContent = "Please select a club.";
    return;
  }
  const student = document.createElement("li");
  student.textContent = `${name} - ${department} - ${email} - ${club}`;
  const emptyMessage = document.querySelector(".empty-message");
  if (emptyMessage) {
    emptyMessage.remove();
  }
  studentList.appendChild(student);
  message.textContent = "Registration successful!";
  message.className = "success";
  form.reset();
});
