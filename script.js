/*====================================
        TOBIAS MARTINI PORTAFOLIO
====================================*/

/*==============================
        TOAST BIENVENIDA
==============================*/

document.addEventListener("DOMContentLoaded", () => {

    const toastElement = document.getElementById("welcomeToast");

    if (toastElement) {

        const toast = new bootstrap.Toast(toastElement, {

            delay: 3500

        });

        toast.show();

    }

});


/*==============================
        CAMBIO DE TEMA
==============================*/

const themeButton = document.getElementById("themeButton");

const body = document.body;

if(localStorage.getItem("theme") === "light"){

    body.classList.add("light");

    themeButton.innerHTML =
    '<i class="bi bi-sun-fill"></i>';

}

themeButton.addEventListener("click",()=>{

    body.classList.toggle("light");

    if(body.classList.contains("light")){

        themeButton.innerHTML =
        '<i class="bi bi-sun-fill"></i>';

        localStorage.setItem("theme","light");

    }

    else{

        themeButton.innerHTML =
        '<i class="bi bi-moon-stars-fill"></i>';

        localStorage.setItem("theme","dark");

    }

});


/*==============================
        NAVBAR
==============================*/

const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 60){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});


/*==============================
      BOTON SUBIR
==============================*/

const scrollButton =
document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        scrollButton.style.display="block";

    }

    else{

        scrollButton.style.display="none";

    }

});

scrollButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*==============================
        FECHA Y HORA
==============================*/

const fechaHora =
document.getElementById("fechaHora");

function actualizarFecha(){

    const fecha = new Date();

    fechaHora.innerHTML =
    fecha.toLocaleString("es-PY");

}

setInterval(actualizarFecha,1000);

actualizarFecha();


/*==============================
        VALIDACION
==============================*/

const formulario =
document.getElementById("contactForm");

formulario.addEventListener("submit",(e)=>{

    e.preventDefault();

    const nombre =
    document.getElementById("nombre");

    const correo =
    document.getElementById("correo");

    const mensaje =
    document.getElementById("mensaje");

    if(nombre.value.trim().length < 3){

        alert("Ingrese un nombre válido.");

        nombre.focus();

        return;

    }

    const email =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!email.test(correo.value)){

        alert("Ingrese un correo válido.");

        correo.focus();

        return;

    }

    if(mensaje.value.trim().length < 10){

        alert("El mensaje es demasiado corto.");

        mensaje.focus();

        return;

    }

    alert("Mensaje enviado correctamente.");

    formulario.reset();

});


const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const menu = document.getElementById("menu");

const bsCollapse = new bootstrap.Collapse(menu, {
    toggle: false
});

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth < 992) {
            bsCollapse.hide();
        }

    });

});