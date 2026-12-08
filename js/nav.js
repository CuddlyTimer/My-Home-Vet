// js/nav.js - include on public pages (index, acerca, catalogo, login, registro)
// Shows "Cerrar sesión" (and "Panel admin") when logged in, hides the ACCEDE box on index.
import { waitForUser, getProfile, logout } from "./auth.js";

const user = await waitForUser();
if (user) {
  const nav = document.querySelector("nav");
  const perfil = await getProfile(user.uid).catch(() => null);
  if (nav) {
    if (perfil && perfil.role === "admin") {
      const adm = document.createElement("a");
      adm.href = "admin.html";
      adm.textContent = "Panel admin";
      nav.appendChild(adm);
    }
    const out = document.createElement("a");
    out.href = "#";
    out.textContent = "Cerrar sesión";
    out.addEventListener("click", (e) => { e.preventDefault(); logout(); });
    nav.appendChild(out);
  }
  document.querySelectorAll(".caja-accede").forEach((el) => (el.style.display = "none"));
}
