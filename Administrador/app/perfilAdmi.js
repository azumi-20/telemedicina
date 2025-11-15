let docIdGlobal = null


//agregar datos
function agregandoCita(){
const perfil = JSON.parse(localStorage.getItem('usuario'));
const datos = {
cargo :document.getElementById("cargoAdmin").value,
dni: document.getElementById("dni").value,
departamento: document.getElementById("departamento").value,
fechaIngreso: document.getElementById("fechaIngreso").value,
turno :document.getElementById("turno").value,
correoInstitucional: document.getElementById("correoInst").value,
telefonoInterno: document.getElementById("telefonoInt").value,
estadoCuenta: document.getElementById("estadoCuenta").value,
observacionesAdmin: document.getElementById("observacionesAdmin").value
}

//validamos si esta vacio
const camposVacios =  Object.values(datos).some(valor => valor === "" || valor === null || valor === undefined || (typeof valor === 'number' && isNaN(valor)));
if(camposVacios){
    console.log("Faltan campos por llenar");
    return;
}
 if (docIdGlobal) {
    // ===== Actualizar cita existente =====
    admin.doc(docIdGlobal).update(datos)
      .then(() => console.log("Cita actualizada correctamente"))
      .catch(err => console.error("Error al actualizar cita:", err));
  } else {
    // ===== Crear nueva cita =====
    admin.get()
      .then(snapshot => {
        const length = snapshot.size + 1;
        return admin.add({
          id: length,
          nombre: perfil.nombre,
          email: perfil.email,
          ...datos
        });
      })
      .then(docRef => {
    docIdGlobal = docRef.id; // guardamos el ID
    console.log("Datos agregados correctamente con ID:", docIdGlobal);
}).catch(err => console.error("Error al agregar cita:", err));
  }

}

// ===== Evento del formulario =====
const formCita = document.querySelector("form");
formCita.addEventListener("submit", (e) => {
  e.preventDefault();
  agregandoCita();
});


function mostrarCitas() {
    const perfil = JSON.parse(localStorage.getItem('usuario'));
    document.querySelector(".nombre").textContent = perfil.nombre;
    document.querySelector(".correo").textContent = perfil.email;

    admin.where("nombre", "==", perfil.nombre)
         .where("email", "==", perfil.email)
         .get()
         .then(querySnapshot => {
             if (!querySnapshot.empty) {
                 const element = querySnapshot.docs[0]; // primer documento
                 const datas = element.data();
                 docIdGlobal = element.id; // ✅ ID correcto

                 document.getElementById("cargoAdmin").value = datas.cargo || "";
                 document.getElementById("idEmpleado").value = datas.idEmpleado || "";
                 document.getElementById("dni").value = datas.dni || "";
                 document.getElementById("departamento").value = datas.departamento || "";
                 document.getElementById("fechaIngreso").value = datas.fechaIngreso || "";
                 document.getElementById("turno").value = datas.turno || "";
                 document.getElementById("correoInst").value = datas.correoInstitucional || "";
                 document.getElementById("telefonoInt").value = datas.telefonoInterno || "";
                 document.getElementById("estadoCuenta").value = datas.estadoCuenta || "";
                 document.getElementById("observacionesAdmin").value = datas.observacionesAdmin || "";
             } else {
                 console.log("No se encontraron datos del usuario");
             }
         })
         .catch(err => console.error("Error al mostrar datos:", err));
}





mostrarCitas()
