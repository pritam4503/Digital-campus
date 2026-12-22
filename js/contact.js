document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#enquiry-form");
  const success = document.querySelector("#form-success");

  const fields = {
    "full-name": {
      validate: (value) => value.trim() ? "" : "Please enter your full name."
    },
    email: {
      validate: (value) => {
        if (!value.trim()) return "Please enter your email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address.";
      }
    },
    subject: {
      validate: (value) => value.trim() ? "" : "Please enter the subject of your enquiry."
    },
    message: {
      validate: (value) => value.trim() ? "" : "Please enter your message."
    }
  };

  const setFieldError = (id, message) => {
    const input = document.querySelector(`#${id}`);
    const field = input.closest(".field");
    const error = document.querySelector(`#${id}-error`);
    field.classList.toggle("invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
  };

  Object.keys(fields).forEach((id) => {
    const input = document.querySelector(`#${id}`);
    input.addEventListener("blur", () => setFieldError(id, fields[id].validate(input.value)));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("invalid")) {
        setFieldError(id, fields[id].validate(input.value));
      }
      success.hidden = true;
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    let firstInvalid = null;

    Object.keys(fields).forEach((id) => {
      const input = document.querySelector(`#${id}`);
      const message = fields[id].validate(input.value);
      setFieldError(id, message);
      if (message) {
        valid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!valid) {
      success.hidden = true;
      firstInvalid.focus();
      return;
    }

    success.hidden = false;
    form.reset();
  });
});
