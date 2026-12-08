// js/page-citas.js - admin: list / add / delete appointments
import { db } from "./firebase-init.js";
import { requireAdmin, inactividad, fila } from "./auth.js";
import {
  collection, getDocs, addDoc, deleteDoc, doc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const admin = await requireAdmin();
if (admin) {
  inactividad();
  const tbody = document.querySelector("#tabla-citas tbody");

  async function cargar() {
    const snap = await getDocs(collection(db, "citas"));
    const citas = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    citas.sort((a, b) => `${a.fecha}T${a.hora}`.localeCompare(`${b.fecha}T${b.hora}`));

    tbody.innerHTML = "";
    citas.forEach((c) => {
      const tr = fila([`${c.mascota} (${c.dueno})`, c.servicio, c.fecha, c.hora]);
      const td = document.createElement("td");
      const b = document.createElement("button");
      b.className = "btn-delete-row";
      b.textContent = "Eliminar";
      b.addEventListener("click", async () => {
        if (!confirm("¿Eliminar esta cita?")) return;
        await deleteDoc(doc(db, "citas", c.id));
        cargar();
      });
      td.appendChild(b);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
  }

  document.getElementById("btn-agregar").addEventListener("click", async () => {
    const mascotaDueno = document.getElementById("mascota").value.trim();
    const servicio = document.getElementById("servicio").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;
    if (!mascotaDueno || !fecha || !hora) { alert("Por favor llena los campos requeridos."); return; }

    // Admin types "Rocky (Ana Ruiz)": split into mascota + dueno when possible
    const m = mascotaDueno.match(/^(.*?)\s*\((.*)\)$/);
    await addDoc(collection(db, "citas"), {
      uid: admin.uid,
      mascota: m ? m[1] : mascotaDueno,
      dueno: m ? m[2] : "—",
      servicio, fecha, hora,
      creado: serverTimestamp()
    });
    ["mascota", "fecha", "hora"].forEach((id) => (document.getElementById(id).value = ""));
    cargar();
  });

  cargar();
}
