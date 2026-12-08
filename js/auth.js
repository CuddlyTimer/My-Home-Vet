// js/auth.js  - shared login / session helpers
import { auth, db } from "./firebase-init.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  doc, getDoc, writeBatch, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// Resolves once Firebase has restored the session (user or null)
export function waitForUser() {
  return new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, (user) => { unsub(); resolve(user); });
  });
}

export async function getProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

export async function registrar({ nombre, email, username, password }) {
  const uname = username.trim().toLowerCase();
  if (!/^[a-z0-9_.-]{3,20}$/.test(uname)) throw new Error("username-invalid");
  if ((await getDoc(doc(db, "usernames", uname))).exists()) throw new Error("username-taken");

  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  const batch = writeBatch(db);
  batch.set(doc(db, "users", cred.user.uid), {
    nombre: nombre.trim(), email: email.trim(), username: uname,
    role: "cliente", creado: serverTimestamp()
  });
  batch.set(doc(db, "usernames", uname), { uid: cred.user.uid, email: email.trim() });
  await batch.commit();
  return cred.user;
}

// Accepts a username OR an email
export async function login(identificador, password) {
  let email = identificador.trim();
  if (!email.includes("@")) {
    const snap = await getDoc(doc(db, "usernames", email.toLowerCase()));
    if (!snap.exists()) throw new Error("not-found");
    email = snap.data().email;
  }
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function logout() {
  await signOut(auth);
  window.location.href = "index.html";
}

// Page guards
export async function requireUser() {
  const user = await waitForUser();
  if (!user) { window.location.replace("login.html"); return null; }
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (!user) return null;
  const perfil = await getProfile(user.uid).catch(() => null);
  if (!perfil || perfil.role !== "admin") { window.location.replace("index.html"); return null; }
  return user;
}

// Auto sign-out after inactivity (default 10 min), replaces your old timer
export function inactividad(ms = 600000) {
  let t;
  const reset = () => {
    clearTimeout(t);
    t = setTimeout(async () => { await signOut(auth); window.location.href = "login.html"; }, ms);
  };
  ["mousemove", "mousedown", "click", "keypress", "scroll"].forEach(
    (ev) => window.addEventListener(ev, reset, true)
  );
  reset();
}

// Small helper to build table cells safely (no innerHTML = no XSS)
export function fila(valores) {
  const tr = document.createElement("tr");
  valores.forEach((v) => { const td = document.createElement("td"); td.textContent = v; tr.appendChild(td); });
  return tr;
}
