const form = document.querySelector("form");
const input = document.querySelector("form input");
const output = document.querySelector("#user__email");
const formContainer = document.querySelector(".container");
const modal = document.querySelector(".modal");
const closeModal = document.querySelector(".modal__close");
const errorMessage = form.querySelector(".error");

const showValidationError = () => {
  errorMessage.style.display = "inline-block";
  input.classList.add("input--invalid");
  input.setAttribute("aria-invalid", "true");
  input.focus();
};

const clearValidationError = () => {
  errorMessage.style.display = "none";
  input.classList.remove("input--invalid");
  input.removeAttribute("aria-invalid");
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = input.value.trim();
  input.value = email;

  if (!input.checkValidity()) {
    showValidationError();
    return;
  }

  clearValidationError();
  formContainer.style.display = "none";
  modal.style.display = "grid";
  output.textContent = email;
});

input.addEventListener("input", () => {
  if (input.checkValidity()) {
    clearValidationError();
  }
});

closeModal.addEventListener("click", () => {
  formContainer.style.display = "grid";
  modal.style.display = "none";
  form.reset();
  clearValidationError();
  input.focus();
});
