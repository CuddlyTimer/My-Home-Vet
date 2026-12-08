// js/page-admin.js - admin menu guard + logout
import { requireAdmin, inactividad, logout } from "./auth.js";

const admin = await requireAdmin();
if (admin) {
  inactividad();
  document.getElementById("btn-logout").addEventListener("click", (e) => {
    e.preventDefault();
    logout();
  });
}
