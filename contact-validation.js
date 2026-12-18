const requestForm = document.getElementById("request-form");
const fields = [
  { id: "name", requiredMessage: "Enter your name." },
  { id: "email", requiredMessage: "Enter your email address." },
  { id: "request-type", requiredMessage: "Choose a request type." },
  { id: "details", requiredMessage: "Enter your question or order details." }
];

const formStatus = document.createElement("p");
formStatus.setAttribute("role", "status");
requestForm.appendChild(formStatus);

function getError(input, requiredMessage) {
  if (input.value.trim() === "") {
    return requiredMessage;
  }
  if (input.id === "email" && input.validity.typeMismatch) {
    return "Enter a valid email address, such as name@example.com.";
  }
  return "";
}

function showError(input, message) {
  const errorId = `${input.id}-error`;
  let error = document.getElementById(errorId);

  if (!error) {
    error = document.createElement("span");
    error.id = errorId;
    error.style.display = "block";
    input.after(error);
    input.setAttribute("aria-describedby", errorId);
  }

  error.textContent = message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
}

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  let firstInvalidField = null;

  for (const field of fields) {
    const input = document.getElementById(field.id);
    const message = getError(input, field.requiredMessage);
    showError(input, message);

    if (message && firstInvalidField === null) {
      firstInvalidField = input;
    }
  }

  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = "Your request passed validation. This demo does not send it.";
});

requestForm.noValidate = true;
