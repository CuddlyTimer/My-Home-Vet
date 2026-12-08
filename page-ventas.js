// js/page-ventas.js - admin: sales CRUD (Firestore "ventas")
import { db } from "./firebase-init.js";
import { requireAdmin, inactividad, fila } from "./auth.js";
import {
  collection, getDocs, addDoc, deleteDoc, doc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const admin = await requireAdmin();
if (admin) {
  inactividad();
  const tbody = document.querySelector("#tabla-ventas tbody");

  async function cargar() {
    const snap = await getDocs(collection(db, "ventas"));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => a.fecha.localeCompare(b.fecha));

    tbody.innerHTML = "";
    items.forEach((v) => {
      const tr = fila([v.cliente, "$" + Number(v.monto).toFixed(2), v.metodo, v.fecha]);
      const td = document.createElement("td");
      const b = document.createElement("button");
      b.className = "btn btn-delete";
      b.textContent = "Eliminar";
      b.addEventListener("click", async () => {
        if (!confirm("¿Eliminar esta venta?")) return;
        await deleteDoc(doc(db, "ventas", v.id));
        cargar();
      });
      td.appendChild(b);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
  }

  document.getElementById("btn-agregar").addEventListener("click", async () => {
    const cliente = document.getElementById("cliente").value.trim();
    const monto = parseFloat(document.getElementById("monto").value);
    const metodo = document.getElementById("metodo").value;
    const fecha = document.getElementById("fecha").value;
    if (!cliente || isNaN(monto) || !fecha) { alert("Por favor completa todos los campos."); return; }

    await addDoc(collection(db, "ventas"), { cliente, monto, metodo, fecha });
    ["cliente", "monto", "fecha"].forEach((id) => (document.getElementById(id).value = ""));
    cargar();
  });

  cargar();
}