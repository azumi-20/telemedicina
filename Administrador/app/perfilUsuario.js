let docIdGlobal = null;
// ===== Guardar o actualizar cita =====
function guardarCita() {
  const perfil = JSON.parse(localStorage.getItem('perfil'));

  const cita = {
    fecha: document.getElementById("fechaCita").value,
    hora: document.getElementById("horaCita").value,
    tipoConsulta: document.getElementById("tipoConsulta").value,
    medico: document.getElementById("medico").value.trim(),
    especialidad: document.getElementById("especialidad").value.trim(),
    estado: document.getElementById("estadoCita").value,
    consultorio: document.getElementById("consultorio").value.trim(),
    costo: parseFloat(document.getElementById("costo").value),
    metodoPago: document.getElementById("metodoPago").value,
    motivo: document.getElementById("motivo").value.trim(),
    observaciones: document.getElementById("observaciones").value.trim()
  };

  // Validar campos vacíos
  const camposVacios = Object.values(cita).some(valor => valor === "" || valor === null || valor === undefined || (typeof valor === 'number' && isNaN(valor)));
  if (camposVacios) {
    console.log("Faltan campos por llenar");
    return;
  }

  if (docIdGlobal) {
    // ===== Actualizar cita existente =====
    admiCita.doc(docIdGlobal).update(cita)
      .then(() => console.log("Cita actualizada correctamente"))
      .catch(err => console.error("Error al actualizar cita:", err));
  } else {
    // ===== Crear nueva cita =====
    admiCita.get()
      .then(snapshot => {
        const length = snapshot.size + 1;
        return admiCita.add({
          numeroCita: length,
          nombre: perfil.nombre,
          email: perfil.email,
          ...cita
        });
      })
      .then(() => console.log("Cita agregada correctamente"))
      .catch(err => console.error("Error al agregar cita:", err));
  }
}

// ===== Evento del formulario =====
const formCita = document.querySelector("form");
formCita.addEventListener("submit", (e) => {
  e.preventDefault();
  guardarCita();
});



guardarCita()

function mostrarCitas(){
const perfil = JSON.parse(localStorage.getItem('perfil'));
// Mostrar los datos en los elementos de la página
document.querySelector(".nombre").textContent = perfil.nombre;
document.querySelector(".correo").textContent = perfil.email;


  admiCita.where("nombre", "==", perfil.nombre)
  .where("email", "==", perfil.email)
  .get()
  .then((querySnapshot)=>{
    querySnapshot.forEach(element => {
        if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0]; // primer documento
        const datas = doc.data();
         docIdGlobal = doc.id; //
        docIdGlobal = datas.id; // guardamos el ID
        document.getElementById("numeroCita").value = datas.numeroCita || "";
        document.getElementById("fechaCita").value = datas.fecha || "";
        document.getElementById("horaCita").value = datas.hora || "";
        document.getElementById("tipoConsulta").value = datas.tipoConsulta || "";
        document.getElementById("medico").value = datas.medico || "";
        document.getElementById("especialidad").value = datas.especialidad || "";
        document.getElementById("estadoCita").value = datas.estado || "";
        document.getElementById("consultorio").value = datas.consultorio || "";
        document.getElementById("costo").value = datas.costo || "";
        document.getElementById("metodoPago").value = datas.metodoPago || "";
        document.getElementById("motivo").value = datas.motivo || "";
        document.getElementById("observaciones").value = datas.observaciones || "";
        }
    });
  }).then(() => {
    console.log("Mostrando");
  })
  .catch(err => console.error("Error al agregar cita:", err));
}




mostrarCitas()
