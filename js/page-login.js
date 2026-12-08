// js/page-login.js
import { login, waitForUser, getProfile } from "./auth.js";

const errorDiv = document.getElementById("error-login");
const btn = document.getElementById("btn-login");

async function irSegunRol(user) {
  const perfil = await getProfile(user.uid).catch(() => null);
  window.location.href = perfil && perfil.role === "admin" ? "admin.html" : "agendar_cita.html";
}

// Already logged in? skip the form
const actual = await waitForUser();
if (actual) await irSegunRol(actual);

async function intentarLogin() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;
  errorDiv.style.display = "none";
  btn.disabled = true;
  try {
    const user = await login(u, p);
    await irSegunRol(user);
  } catch (e) {
    errorDiv.textContent = "Usuario o contraseña incorrectos.";
    errorDiv.style.display = "block";
    btn.disabled = false;
  }
}

btn.addEventListener("click", intentarLogin);
document.getElementById("password").addEventListener("keydown", (e) => {
  if (e.key === "Enter") intentarLogin();
});
