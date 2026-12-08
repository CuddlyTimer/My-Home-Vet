// js/page-registro.js
import { registrar } from "./auth.js";
import { auth } from "./firebase-init.js";
import { signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const btn = document.getElementById("btn-registro");

btn.addEventListener("click", async () => {
  const datos = {
    nombre: document.getElementById("nombre").value,
    email: document.getElementById("email").value,
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
  };
  if (!datos.nombre || !datos.email || !datos.username || !datos.password) {
    alert("Por favor completa todos los campos.");
    return;
  }
  btn.disabled = true;
  try {
    await registrar(datos);
    await signOut(auth); // Firebase logs the new user in automatically; sign out so they log in manually
    alert("¡Registro exitoso! Ya puedes iniciar sesión.");
    window.location.href = "login.html";
  } catch (e) {
    const msgs = {
      "username-taken": "Ese nombre de usuario ya existe.",
      "username-invalid": "Usuario: 3-20 caracteres (letras, números, . _ -).",
      "auth/email-already-in-use": "Ese correo ya está registrado.",
      "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
      "auth/invalid-email": "Correo electrónico inválido."
    };
    alert(msgs[e.code] || msgs[e.message] || "No se pudo registrar: " + e.message);
    btn.disabled = false;
  }
});