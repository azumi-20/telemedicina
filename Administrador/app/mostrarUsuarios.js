const lista_fb = document.querySelector('.lista_fb')

function mostrarUser(){
    const usuarioActual = JSON.parse(localStorage.getItem('usuario'))
    const link_admin = document.querySelector('.nombress')
    lista_fb.innerHTML = ''
    let id = 1
    
    if(usuarioActual && link_admin) {
    link_admin.textContent = usuarioActual.nombre;
    } else {
    console.log("No hay admin en localStorage o no existe .link_admin");
    }

    usuariosLista.get().then((querySnapshot)=>{
        querySnapshot.forEach(element => {
            const li_item = document.createElement('li')
            li_item.classList.add('fb_user')
            const datas = element.data()
            datas.id = element.id 
            
            li_item.innerHTML = `
                <a href="#" class="link_usuario">${id++}</a>
                <a href="#" class="link_usuario nombre">${datas.nombre}</a>
                <a href="#" class="link_usuario">${datas.email}</a>
                <a href="#" class="link_usuario eliminar"><i class="ri-delete-bin-fill"></i></a>
            `;
            const eliminar = li_item.querySelector('.eliminar')
            eliminar.addEventListener('click', ()=>{
                usuariosLista.doc(datas.id).delete().then(()=>{
                console.log("Dato Eliminado correctamente")
                mostrarUser()
                }).catch((err)=>{
                console.log("Error en agregar la nota correctamnte")
                })
            })

            const nombre = li_item.querySelector('.nombre')
            nombre.addEventListener('click', () =>{
                var datos1 = {nombre: datas.nombre, email: datas.email}
                localStorage.setItem('perfil', JSON.stringify(datos1))
                window.location.href= './perfilAdmin.html'
            })

            lista_fb.appendChild(li_item)
        });
    })
}

function buscarFiltrar() {
    const buscar = document.getElementById('buscar').value.trim();
    if (!buscar) return;

    usuariosLista.where('nombre', '==', buscar) // filtro Firestore
        .get()
        .then((querySnapshot) => {
            lista_fb.innerHTML = ''; 
            let id = 1;
            querySnapshot.forEach((doc) => {
                const datas = doc.data();
                datas.id = doc.id;

                const li_item = document.createElement('li');
                li_item.classList.add('fb_user');
                li_item.innerHTML = `
                    <a href="./perfilAdmin.html" class="link_usuario">${id++}</a>
                    <a href="#" class="link_usuario">${datas.nombre}</a>
                    <a href="#" class="link_usuario">${datas.email}</a>
                    <a href="#" class="link_usuario eliminar"><i class="ri-delete-bin-fill"></i></a>
                `;

                const eliminar = li_item.querySelector('.eliminar');
                eliminar.addEventListener('click', () => {
                    usuariosLista.doc(datas.id).delete().then(() => {
                        console.log("Dato Eliminado correctamente");
                        mostrarUser(); 
                    }).catch((err) => {
                        console.log("Error al eliminar:", err);
                    });
                });

                lista_fb.appendChild(li_item);
            });
        })
        .catch((err) => console.error("Error al buscar:", err));
}



mostrarUser()

//filtrar automanticamente
document.addEventListener('DOMContentLoaded', () => {
  const buscarEl = document.getElementById('buscar');
  if (buscarEl) {
    buscarEl.addEventListener('input', buscarFiltrar); // se ejecuta cada vez que escribes
  }


  const perfiles = document.querySelectorAll('.perfil');
  perfiles.forEach(perfil => {
    perfil.addEventListener('click', function(e){
      e.preventDefault();
      const usuarioActual = JSON.parse(localStorage.getItem('usuario'));
      console.log('Usuario actual:', usuarioActual);
      window.location.href = "./historialUsuario.html";
    });
  });


});

