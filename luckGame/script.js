const form = document.querySelector(".form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  validate();
});
function showError(input, message) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");

  error.innerText = message;
  formGroup.classList.add("error");
  formGroup.classList.remove("success");
}

function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.classList.remove("error");
  formGroup.classList.add("success");
}

function validate() {
  const nameInput = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const pan = document.getElementById("pan");
  const mobile = document.getElementById("mobile");

  let isValid = true;

  const nameRegex = /^[A-Za-z][A-Za-z0-9_ ]{2,29}$/;
  if (!nameRegex.test(nameInput.value.trim())) {
    showError(
      nameInput,
      "Name must start with letter, 3-30 chars"
    );
    isValid = false;
  } else {
    showSuccess(nameInput);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email.value.trim())) {
    showError(email, "Enter valid email");
    isValid = false;
  } else {
    showSuccess(email);
  }

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#()\-_])[A-Za-z\d@$!%*?&#()\-_]{8,}$/;
  if (!passwordRegex.test(password.value)) {
    showError(
      password,
      "Min 8 chars, uppercase, lowercase, number & special char"
    );
    isValid = false;
  } else {
    showSuccess(password);
  }

  const panRegex = /^[A-Z]{3}P[A-Z][0-9]{4}[A-Z]$/;
  if (!panRegex.test(pan.value)) {
    showError(pan, "Invalid PAN format");
    isValid = false;
  } else {
    showSuccess(pan);
  }

  const mobileRegex = /^[6-9]\d{9}$/;
  if (!mobileRegex.test(mobile.value)) {
    showError(mobile, "Enter valid 10-digit mobile number");
    isValid = false;
  } else {
    showSuccess(mobile);
  }

  if (isValid) {
    localStorage.setItem("userName", nameInput.value.trim());
    window.location.href = "game.html";
  }
}
