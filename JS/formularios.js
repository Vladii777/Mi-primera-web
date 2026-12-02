
/* =================================
   MAN$ORY - FORMULARIOS
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const formularios = document.querySelectorAll("form");

    formularios.forEach(formulario => {

        formulario.addEventListener("submit", (event) => {

            // Evitar el envío real
            event.preventDefault();

            // Mostrar confirmación
            alert(
                "¡Gracias por completar el formulario!\n\n" +
                "Tu información fue registrada correctamente en esta demostración."
            );

            // Limpiar los campos
            formulario.reset();

        });

    });

});
