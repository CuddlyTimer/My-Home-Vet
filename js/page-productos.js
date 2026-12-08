// js/page-productos.js - admin: product CRUD (Firestore "productos")
import { db } from "./firebase-init.js";
import { requireAdmin, inactividad, fila } from "./auth.js";
import {
  collection, getDocs, addDoc, deleteDoc, doc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const admin = await requireAdmin();
if (admin) {
  inactividad();
  const tbody = document.querySelector("#tabla-productos tbody");

  async function cargar() {
    const snap = await getDocs(collection(db, "productos"));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    items.sort((a, b) => a.nombre.localeCompare(b.nombre));

    tbody.innerHTML = "";
    items.forEach((p) => {
      const tr = fila([p.nombre, "$" + Number(p.precio).toFixed(2), p.stock]);
      const td = document.createElement("td");
      const b = document.createElement("button");
      b.className = "btn btn-delete";
      b.textContent = "Eliminar";
      b.addEventListener("click", async () => {
        if (!confirm("¿Eliminar " + p.nombre + "?")) return;
        await deleteDoc(doc(db, "productos", p.id));
        cargar();
      });
      td.appendChild(b);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
  }

  document.getElementById("btn-agregar").addEventListener("click", async () => {
    const nombre = document.getElementById("producto").value.trim();
    const precio = parseFloat(document.getElementById("precio").value);
    const stock = parseInt(document.getElementById("stock").value, 10);
    if (!nombre || isNaN(precio) || isNaN(stock)) { alert("Por favor completa todos los campos."); return; }

    await addDoc(collection(db, "productos"), { nombre, precio, stock });
    ["producto", "precio", "stock"].forEach((id) => (document.getElementById(id).value = ""));
    cargar();
  });

  cargar();
}
