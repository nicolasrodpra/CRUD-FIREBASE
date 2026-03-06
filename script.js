const firebaseConfig = {
  apiKey: "AIzaSyDPO8LpEDPaPpfGWtDB01xZZD7MmCNwrbY",
  authDomain: "crud-firebase-8d480.firebaseapp.com",
  projectId: "crud-firebase-8d480",
  storageBucket: "crud-firebase-8d480.firebasestorage.app",
  messagingSenderId: "240724597942",
  appId: "1:240724597942:web:0b7edbd407cc92dd3c5a17"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const coleccion = db.collection("usuarios");

let editandoId = null;

// READ
coleccion.onSnapshot(snapshot => {
  const tbody = document.getElementById("tabla-body");
  tbody.innerHTML = "";
  snapshot.forEach(doc => {
    const d = doc.data();
    tbody.innerHTML += `
      <tr>
        <td>${d.nombre}</td>
        <td>${d.email}</td>
        <td>
          <button class="btn-editar"   onclick="cargarEdicion('${doc.id}','${d.nombre}','${d.email}')">Editar</button>
          <button class="btn-eliminar" onclick="eliminar('${doc.id}')">Eliminar</button>
        </td>
      </tr>`;
  });
});

// CREATE / UPDATE
async function guardar() {
  const nombre = document.getElementById("inp-nombre").value.trim();
  const email  = document.getElementById("inp-email").value.trim();
  if (!nombre || !email) { mostrar("Completa todos los campos.", "red"); return; }

  if (editandoId) {
    await coleccion.doc(editandoId).update({ nombre, email });
    mostrar("Registro actualizado.");
    cancelar();
  } else {
    await coleccion.add({ nombre, email });
    mostrar("Registro creado.");
    limpiar();
  }
}

// DELETE
async function eliminar(id) {
  if (!confirm("¿Eliminar este registro?")) return;
  await coleccion.doc(id).delete();
  mostrar("Registro eliminado.");
}

function cargarEdicion(id, nombre, email) {
  editandoId = id;
  document.getElementById("inp-nombre").value = nombre;
  document.getElementById("inp-email").value  = email;
  document.getElementById("btn-cancelar").style.display = "inline";
}

function cancelar() {
  editandoId = null;
  limpiar();
  document.getElementById("btn-cancelar").style.display = "none";
}

function limpiar() {
  document.getElementById("inp-nombre").value = "";
  document.getElementById("inp-email").value  = "";
}

function mostrar(msg, color = "green") {
  const el = document.getElementById("mensaje");
  el.style.color = color;
  el.textContent = msg;
  setTimeout(() => el.textContent = "", 3000);
}