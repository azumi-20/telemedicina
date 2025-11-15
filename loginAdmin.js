
  // const firebaseConfig = {
  //   apiKey: "AIzaSyARhmLNobM-h6WcU01b8cuDV2M3E8nlDb4",
  //   authDomain: "pacientes-b0f93.firebaseapp.com",
  //   projectId: "pacientes-b0f93",
  //   storageBucket: "pacientes-b0f93.appspot.com",
  //   messagingSenderId: "578981073344",
  //   appId: "1:578981073344:web:f36827b73367d163ab7825",
  //   measurementId: "G-BFVLJJ13JE"
  // };

  // firebase.initializeApp(firebaseConfig);
  // const db = firebase.firestore();
  // const admiData = db.collection('admi');

 function login() {
  const emailEl = document.getElementById('email');
  const passEl = document.getElementById('password');
  const email = (emailEl?.value || '').trim();
  const password = (passEl?.value || '').trim();

  if (email === '' || password === '') {
    console.log("Datos vacíos, por favor llenarlos");
    return;
  }

  // Función para guardar admin y redirigir
  const guardarAdmin = (doc) => {
    const data = doc.data();
    localStorage.setItem('usuario', JSON.stringify({
      id: doc.id,
      nombre: data.nombre ?? 'Admin',
      email: data.email ?? data.correo
    }));
    if(emailEl) emailEl.value = '';
    if(passEl) passEl.value = '';
    window.location.href = './Administrador/listUserAdmin.html';
  };

  // Intentamos primero por ID
  admiData.doc(email).get()
    .then(docSnap => {
      if(docSnap.exists) {
        const data = docSnap.data();
        const stored = data.contra ?? data.password ?? data.pass ?? data.clave;
        if(String(stored).trim() === String(password).trim()) {
          console.log("Bienvenido (ID)");
          guardarAdmin(docSnap);
        } else {
          console.log("Contraseña incorrecta");
        }
      } else {
        // Intentamos por campo correo/email
        return admiData.where('correo', '==', email).limit(1).get()
          .then(q1 => {
            if(!q1.empty) {
              const doc = q1.docs[0];
              const stored = doc.data().contra ?? doc.data().password ?? doc.data().pass ?? doc.data().clave;
              if(String(stored).trim() === String(password).trim()) {
                console.log("Bienvenido (correo)");
                guardarAdmin(doc);
              } else {
                console.log("Contraseña incorrecta");
              }
            } else {
              return admiData.where('email', '==', email).limit(1).get()
                .then(q2 => {
                  if(!q2.empty) {
                    const doc = q2.docs[0];
                    const stored = doc.data().contra ?? doc.data().password ?? doc.data().pass ?? doc.data().clave;
                    if(String(stored).trim() === String(password).trim()) {
                      console.log("Bienvenido (email)");
                      guardarAdmin(doc);
                    } else {
                      console.log("Contraseña incorrecta");
                    }
                  } else {
                    console.log("Usuario no registrado");
                  }
                });
            }
          });
      }
    })
    .catch(error => {
      console.error("Error al validar admin en Firestore:", error);
    });


    
}



  function register() {
    var nombreEl = document.getElementById('fullName');
    var correoEl = document.getElementById('email');
    var passEl = document.getElementById('password');

    var nombre = (nombreEl?.value || '').trim();
    var correo = (correoEl?.value || '').trim().toLowerCase();
    var contra = (passEl?.value || '').trim();

    if (!nombre || !correo || !contra) {
      console.log("Datos vacíos, por favor llenarlos");
      return;
    }

    admiData.doc(correo).get()
    .then(function(docSnap) {
      if (docSnap.exists) {
        console.log("El usuario ya existe");
        return Promise.reject({ code: 'exists', message: 'Ya existe una cuenta con ese correo.' });
      }

      var payload = {
        nombre: nombre,
        correo: correo,
        email: correo,
        contra: String(contra),
        rol: 'admin',
        fechaRegistro: new Date().toISOString()
      };

      return admiData.doc(correo).set(payload);
    })
    .then(function() {
      var datos = { nombre: nombre, correo: correo, contra: String(contra), rol: 'admin' };
      try { localStorage.setItem('usuario', JSON.stringify(datos)); } catch (e) { }

      if (nombreEl) nombreEl.value = '';
      if (correoEl) correoEl.value = '';
      if (passEl) passEl.value = '';

      window.location.href = './Administrador/listUserAdmin.html';
    })
    .catch(function(err) {
      if (err && err.code === 'exists') {
        console.log(err.message);
        return;
      }
      console.error("Error al registrar:", err);
    });
  }


  document.addEventListener('DOMContentLoaded', function() {
    const signInForm = document.getElementById('loginAdminForm');
    if (signInForm) signInForm.addEventListener('submit', function(e){ e.preventDefault(); login(); });

    const signUpForm = document.getElementById('registerForm');
    if (signUpForm) signUpForm.addEventListener('submit', function(e){ e.preventDefault(); register(); });
  });

document.addEventListener('DOMContentLoaded', () => {
  const cerrar = document.querySelector('.cerrar');
  if (cerrar) {
    cerrar.addEventListener('click', function(e){
      e.preventDefault();
      localStorage.removeItem('usuario');
      window.location.href = '/telemedinaportal-main/index.html';
    });
  }


 
});
