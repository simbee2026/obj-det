/* =========================================================
   OBJECT HUNT — shared UI behavior
   ========================================================= */

// ---- mobile nav drawer ----
function initNavToggle() {
  const btn = document.querySelector(".hamburger");
  const links = document.querySelector(".nav-links");
  if (!btn || !links) return;
  btn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      btn.classList.remove("open");
    })
  );
}

// ---- button click "snap" ripple ----
function initButtonRipples() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height) * 1.4;
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${(e.clientX ?? rect.left + rect.width / 2) - rect.left - size / 2}px`;
      ripple.style.top = `${(e.clientY ?? rect.top + rect.height / 2) - rect.top - size / 2}px`;
      btn.style.overflow = "hidden";
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());

      // quick "lock-on" pulse on the bracket corners, if present
      btn.classList.add("locked");
      setTimeout(() => btn.classList.remove("locked"), 260);
    });
  });
}

// ---- theme toggle (light/dark) ----
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("oh_theme", next); } catch (e) {}
  });
}

// ---- intro loader (once per browser session) ----
function initIntroLoader() {
  const el = document.getElementById("intro-loader");
  if (!el) return;
  let alreadyShown = false;
  try { alreadyShown = sessionStorage.getItem("oh_intro_shown") === "1"; } catch (e) {}
  if (alreadyShown) {
    el.remove();
    return;
  }
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("ready")));
  setTimeout(() => {
    el.classList.add("hide");
    try { sessionStorage.setItem("oh_intro_shown", "1"); } catch (e) {}
    setTimeout(() => el.remove(), 600);
  }, 1150);
}

// ---- highlight current page in nav ----
function markActiveNav() {
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });
}

// ---- toast ----
function showToast(message, type = "success") {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ---- render nav actions based on session (see auth.js) ----
function renderAuthNav() {
  const slot = document.querySelector("[data-nav-auth]");
  if (!slot) return;
  const user = Auth.currentUser();

  slot.innerHTML = "";
  if (user) {
    const hello = document.createElement("span");
    hello.className = "eyebrow";
    hello.style.marginRight = "4px";
    hello.textContent = user.name;
    slot.appendChild(hello);

    const logout = document.createElement("button");
    logout.className = "btn btn-ghost brackets";
    logout.setAttribute("data-i18n", "nav_logout");
    logout.textContent = I18N.t("nav_logout");
    logout.addEventListener("click", () => {
      Auth.logout();
      showToast(I18N.t("toast_logout"), "success");
      renderAuthNav();
    });
    slot.appendChild(logout);
  } else {
    const login = document.createElement("a");
    login.href = "login.html";
    login.className = "btn btn-ghost brackets";
    login.setAttribute("data-i18n", "nav_login");
    login.textContent = I18N.t("nav_login");
    slot.appendChild(login);

    const cta = document.createElement("a");
    cta.href = "arcade.html";
    cta.className = "btn btn-primary brackets";
    cta.setAttribute("data-i18n", "nav_try");
    cta.textContent = I18N.t("nav_try");
    slot.appendChild(cta);
  }
  initButtonRipples();
}

document.addEventListener("DOMContentLoaded", () => {
  initIntroLoader();
  initThemeToggle();
  initNavToggle();
  initButtonRipples();
  markActiveNav();
  if (typeof Auth !== "undefined") renderAuthNav();
});
