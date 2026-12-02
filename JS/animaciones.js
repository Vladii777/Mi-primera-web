/* =================================
   MAN$ORY - CINEMATIC ANIMATIONS
================================= */

// INTRO DEL LOGO

/* =================================
   MAN$ORY - INTRO
================================= */

const intro = document.getElementById("intro");

if (intro) {
    document.body.classList.add("intro-active");

    setTimeout(() => {
        intro.remove();
        document.body.classList.remove("intro-active");
    }, 5600);
}


// DETECTAR SI EL USUARIO SUBE O BAJA

let previousScroll = window.scrollY;
let scrollDirection = "down";

window.addEventListener("scroll", () => {

    const currentScroll = window.scrollY;

    if (currentScroll > previousScroll) {
        scrollDirection = "down";
    } else if (currentScroll < previousScroll) {
        scrollDirection = "up";
    }

    previousScroll = currentScroll;

}, { passive: true });


// ELEMENTOS QUE TENDRÁN ANIMACIÓN

const animatedElements = document.querySelectorAll(`
    .hero-content,
    .about,
    .section-heading,
    .auto-card,
    .purchase,
    .details-heading,
    .caracteristicas,
    footer
`);


// PREPARAR ANIMACIONES

animatedElements.forEach(element => {
    element.classList.add("reveal");
});


// MOVIMIENTO ESCALONADO DE LOS VEHÍCULOS

const cards = document.querySelectorAll(".auto-card");

cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.12}s`;
});


// OBSERVAR EL DESPLAZAMIENTO

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        const element = entry.target;

        if (entry.isIntersecting) {

            element.classList.remove(
                "enter-from-top",
                "enter-from-bottom"
            );

            if (scrollDirection === "down") {
                element.classList.add("enter-from-bottom");
            } else {
                element.classList.add("enter-from-top");
            }

            requestAnimationFrame(() => {
                element.classList.add("active");
            });

        } else {

            element.classList.remove("active");

        }

    });

}, {
    threshold: 0.15,
    rootMargin: "-40px 0px -40px 0px"
});


// ACTIVAR OBSERVADOR

animatedElements.forEach(element => {
    observer.observe(element);
});


// MOVIMIENTO DEL FONDO DEL HERO

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if (!hero) return;

    const scroll = window.scrollY;

    if (scroll < window.innerHeight) {

        hero.style.backgroundPositionY =
            `${50 + scroll * 0.035}%`;

    }

}, { passive: true });