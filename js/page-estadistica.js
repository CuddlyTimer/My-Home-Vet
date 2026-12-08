// js/page-estadistica.js - admin: statistics CRUD (Firestore "estadistica")
import { db } from "./firebase-init.js";
import { requireAdmin, inactividad, fila } from "./auth.js";
import {
  collection, getDocs, addDoc, deleteDoc, doc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const admin = await requireAdmin();
if (admin) {
  inactividad();
  const tbody = document.querySelector("#tabla-estadistica tbody");

  async function cargar() {
    const snap = await getDocs(collection(db, "estadistica"));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => a.nombre.localeCompare(b.nombre));

    tbody.innerHTML = "";
    items.forEach((r) => {
      const tr = fila([r.nombre, r.margen + "%", "$" + Number(r.ingreso).toFixed(2), r.tendencia]);
      const td = document.createElement("td");
      const b = document.createElement("button");
      b.className = "btn btn-delete";
      b.textContent = "Eliminar";
      b.addEventListener("click", async () => {
        if (!confirm("¿Eliminar " + r.nombre + "?")) return;
        await deleteDoc(doc(db, "estadistica", r.id));
        cargar();
      });
      td.appendChild(b);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
  }

  document.getElementById("btn-agregar").addEventListener("click", async () => {
    const nombre = document.getElementById("nombre").value.trim();
    const margen = parseFloat(document.getElementById("margen").value);
    const ingreso = parseFloat(document.getElementById("ingreso").value);
    const tendencia = document.getElementById("tendencia").value;
    if (!nombre || isNaN(margen) || isNaN(ingreso)) { alert("Por favor completa todos los campos."); return; }

    await addDoc(collection(db, "estadistica"), { nombre, margen, ingreso, tendencia });
    ["nombre", "margen", "ingreso"].forEach((id) => (document.getElementById(id).value = ""));
    cargar();
  });

  cargar();
}
