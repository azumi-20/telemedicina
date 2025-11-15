const abierto = document.querySelector('.abierto')
const nav_menu = document.querySelector('.nav_menu')
const container = document.querySelector('.container')

abierto.addEventListener('click', ()=>{
        nav_menu.classList.toggle('active')
        container.classList.toggle('active')
})
