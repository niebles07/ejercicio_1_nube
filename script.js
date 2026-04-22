// Esperar a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('btnSaludo');
    const mensaje = document.getElementById('mensajeInteractivo');

    // Escuchar el evento de clic
    boton.addEventListener('click', () => {
        // Quitar la clase 'hidden' para mostrar el mensaje
        mensaje.classList.toggle('hidden');

        // Cambiar el texto del botón
        if (mensaje.classList.contains('hidden')) {
            boton.textContent = "Haz clic aquí";
        } else {
            boton.textContent = "Cerrar mensaje";
        }
    });
});