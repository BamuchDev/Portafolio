
// NAVBAR 

const navbar = document.getElementById('navbar'); // OBTENEMOS EL NAVBAR

window.addEventListener('scroll', () => { // ESCUCHAMOS EL SCROLL DE LA PÁGINA

  if (window.scrollY > 50) { // SI EL USUARIO BAJÓ MÁS DE 50PX CAMBIAMOS EL COLOR DEL BORDE
    navbar.style.borderBottomColor = 'var(--verde)'; // CAMBIAMOS EL COLOR DEL BORDE INFERIOR DEL NAVBAR

  } else {
    // SI EL USUARIO ESTÁ ARRIBA, VOLVEMOS AL COLOR ORIGINAL
    navbar.style.borderBottomColor = 'var(--gris-med)';
  }

});

// MENÚ MÓVIL

// OBTENEMOS EL MENÚ Y LOS LINKS
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) { // SE EJECUTA SI EL BOTÓN DE MENÚ EXISTE

  menuToggle.addEventListener('click', () => { // CUANDO EL USUARIO HACE CLIC EN EL BOTÓN DE MENÚ

    navLinks.classList.toggle('activo'); // MOSTRAMOS U OCULTAMOS LOS LINKS
    menuToggle.classList.toggle('activo'); // CAMBIAMOS EL ESTILO DEL BOTÓN DE MENÚ
  });

  const navItems = document.querySelectorAll('.nav-links a'); // OBTENEMOS CADA LINK DENTRO DEL MENÚ

  navItems.forEach((item) => { // RECORREMOS CADA LINK DEL MENÚ

    item.addEventListener('click', () => {
      // CUANDO EL USUARIO HACE CLIC EN UN LINK, CERRAMOS EL MENÚ (PORQUE YA SELECCIONÓ UNA SECCIÓN)
      navLinks.classList.remove('activo');
      menuToggle.classList.remove('activo');
    });

  });

}

// ANIMACIÓN DE SCROLL


const elementosAnimados = document.querySelectorAll( // SELECCIONAMOS LOS ELEMENTOS QUE QUEREMOS ANIMAR
  '.skill-card, .project-card, .stat, .about-texto'
);

const observer = new IntersectionObserver((entries) => { // DETECTA CUANDO LOS ELEMENTOS ENTRAN EN PANTALLA

  entries.forEach((entry) => { // RECORREMOS CADA ELEMENTO VIGILADO

    if (entry.isIntersecting) { // SI EL ELEMENTO ES VISIBLE EN PANTALLA

      entry.target.classList.add('visible'); // AGREGAMOS LA CLASE 'visible' PARA DISPARAR LA ANIMACIÓN
      observer.unobserve(entry.target); // DEJAMOS DE VIGILAR ESTE ELEMENTO, YA QUE LA ANIMACIÓN SE DISPARÓ Y NO NECESITAMOS VIGILARLO MÁS

    }

  });

}, {
  // OPCUIONES DEL OBSERVER

  threshold: 0.1 // QUÉ PORCENTAJE DEL ELEMENTO DEBE SER VISIBLE PARA DISPARAR LA ANIMACIÓN

});

// LE DECIMOS AL OBSERVER QUE VIGILE CADA ELEMENTO ANIMADO
elementosAnimados.forEach((elemento) => {
  observer.observe(elemento); // LE DECIMOS AL OBSERVER QUE VIGILE ESTE ELEMENTO
});

// AÑO AUTOMÁTICO EN EL FOOTER

// BUSCAMOS EL ELEMENTO DEL FOOTER DONDE QUEREMOS MOSTRAR EL AÑO ACTUAL
const footer = document.querySelector('footer p');

if (footer) {
  const anioActual = new Date().getFullYear(); // OBTENEMOS EL AÑO ACTUAL

  // PERMITE CAMBIAR EL CONTENIDO HTML DENTRO DEL ELEMENTO
  footer.innerHTML = `Hecho con <span class="accent">♥</span> por Braulio · ${anioActual}`;
  // EL AÑO SE ACTUALIZA AUTOMÁTICAMENTE
}