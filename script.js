// =========================================
// FORMULARIO DE CONTACTO
// =========================================

const formulario = document.getElementById("formularioContacto");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nombre = document.getElementById("nombre").value;

        alert(
            "¡Gracias por contactarnos, " +
            nombre +
            "! Hemos recibido tu mensaje."
        );

        formulario.reset();

    });

}