document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("success-msg");
  const sendBtn = document.getElementById("send-btn");
  const charCounter = document.getElementById("char-counter");
  const messageEl = document.getElementById("contact-message");

  const fields = {
    name: { el: document.getElementById("contact-name"), err: document.getElementById("name-error") },
    email: { el: document.getElementById("contact-email"), err: document.getElementById("email-error") },
    subject: { el: document.getElementById("contact-subject"), err: document.getElementById("subject-error") },
    message: { el: messageEl, err: document.getElementById("message-error") }
  };

  messageEl.addEventListener("input", () => {
    charCounter.textContent = `${messageEl.value.length} / 500`;
  });

  function clearError(key) {
    fields[key].el.classList.remove("error");
    fields[key].err.textContent = "";
  }

  function showError(key, msg) {
    fields[key].el.classList.add("error");
    fields[key].err.textContent = msg;
  }

  function validateName() {
    const val = fields.name.el.value.trim();
    if (val.length < 3) {
      showError("name", "Name must be at least 3 characters");
      return false;
    }
    clearError("name");
    return true;
  }

  function validateEmail() {
    const val = fields.email.el.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      showError("email", "Please enter a valid email address");
      return false;
    }
    clearError("email");
    return true;
  }

  function validateSubject() {
    if (!fields.subject.el.value) {
      showError("subject", "Please select a subject");
      return false;
    }
    clearError("subject");
    return true;
  }

  function validateMessage() {
    const val = fields.message.el.value.trim();
    if (val.length < 10) {
      showError("message", "Message must be at least 10 characters");
      return false;
    }
    if (val.length > 500) {
      showError("message", "Message cannot exceed 500 characters");
      return false;
    }
    clearError("message");
    return true;
  }

  fields.name.el.addEventListener("blur", validateName);
  fields.name.el.addEventListener("input", () => clearError("name"));
  fields.email.el.addEventListener("blur", validateEmail);
  fields.email.el.addEventListener("input", () => clearError("email"));
  fields.subject.el.addEventListener("change", validateSubject);
  fields.message.el.addEventListener("blur", validateMessage);
  fields.message.el.addEventListener("input", () => clearError("message"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const ok = validateName() && validateEmail() && validateSubject() && validateMessage();
    if (!ok) return;

    form.reset();
    charCounter.textContent = "0 / 500";
    sendBtn.disabled = true;

    successMsg.style.display = "block";

    setTimeout(() => {
      successMsg.style.display = "none";
      sendBtn.disabled = false;
    }, 5000);
  });
});
