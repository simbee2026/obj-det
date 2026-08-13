/* =========================================================
   OBJECT HUNT — demo auth (localStorage only)
   NOTE: this is a client-side demo for a competition build.
   It is NOT secure and must not be used to store real
   credentials in production — swap in a real backend later.
   ========================================================= */

const Auth = {
  USERS_KEY: "oh_users",
  SESSION_KEY: "oh_session",

  _getUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.USERS_KEY)) || [];
    } catch {
      return [];
    }
  },

  _saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  register(name, email, password) {
    const users = this._getUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, reason: "exists" };
    users.push({ name, email, password }); // demo only — plaintext, localStorage
    this._saveUsers(users);
    this._setSession({ name, email });
    return { ok: true };
  },

  login(email, password) {
    const users = this._getUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return { ok: false };
    this._setSession({ name: user.name, email: user.email });
    return { ok: true };
  },

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
  },

  _setSession(session) {
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
  },

  currentUser() {
    try {
      return JSON.parse(localStorage.getItem(this.SESSION_KEY));
    } catch {
      return null;
    }
  },
};

// ---- shared validation helpers ----
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setFieldState(fieldEl, valid) {
  fieldEl.classList.toggle("invalid", !valid);
  fieldEl.classList.toggle("valid", valid);
}

// ---- login form ----
function initLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailField = document.getElementById("field-email");
    const passField = document.getElementById("field-password");
    const email = form.email.value.trim();
    const password = form.password.value;

    const emailOk = isValidEmail(email);
    const passOk = password.length >= 6;
    setFieldState(emailField, emailOk);
    setFieldState(passField, passOk);
    if (!emailOk || !passOk) return;

    const result = Auth.login(email, password);
    if (!result.ok) {
      showToast(I18N.t("err_login_fail"), "error");
      setFieldState(emailField, false);
      setFieldState(passField, false);
      return;
    }
    showToast(I18N.t("toast_login_success"), "success");
    setTimeout(() => (window.location.href = "index.html"), 700);
  });
}

// ---- register form ----
function initRegisterForm() {
  const form = document.getElementById("register-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameField = document.getElementById("field-name");
    const emailField = document.getElementById("field-email");
    const passField = document.getElementById("field-password");
    const confirmField = document.getElementById("field-confirm");

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirm = form.confirm.value;

    const nameOk = name.length > 0;
    const emailOk = isValidEmail(email);
    const passOk = password.length >= 6;
    const confirmOk = confirm === password && passOk;

    setFieldState(nameField, nameOk);
    setFieldState(emailField, emailOk);
    setFieldState(passField, passOk);
    setFieldState(confirmField, confirmOk);
    if (!nameOk || !emailOk || !passOk || !confirmOk) return;

    const result = Auth.register(name, email, password);
    if (!result.ok) {
      showToast(I18N.t("err_email_exists"), "error");
      setFieldState(emailField, false);
      return;
    }
    showToast(I18N.t("toast_register_success"), "success");
    setTimeout(() => (window.location.href = "index.html"), 900);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLoginForm();
  initRegisterForm();
});
