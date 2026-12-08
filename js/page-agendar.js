// js/page-agendar.js - client books an appointment (saved in Firestore "citas")
import { db } from "./firebase-init.js";
import { requireUser, getProfile, inactividad } from "./auth.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const user = await requireUser();
if (user) {
  const perfil = await getProfile(user.uid).catch(() => null);
  inactividad();

  document.getElementById("form-cita").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button[type=submit]");
    btn.disabled = true;
    try {
      await addDoc(collection(db, "citas"), {
        uid: user.uid,
        dueno: perfil ? perfil.nombre : user.email,
        mascota: document.getElementById("mascota").value.trim(),
        servicio: document.getElementById("servicio").value,
        tipoAnimal: document.getElementById("tipo-animal").value,
        talla: document.getElementById("talla").value,
        edad: document.getElementById("edad").value,
        fecha: document.getElementById("fecha").value, // YYYY-MM-DD
        hora: document.getElementById("hora").value,   // HH:MM
        creado: serverTimestamp()
      });
      alert("¡Cita agendada correctamente!");
      e.target.reset();
    } catch (err) {
      alert("No se pudo agendar la cita: " + err.message);
    }
    btn.disabled = false;
  });
}
