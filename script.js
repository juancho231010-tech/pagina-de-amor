
function reproducirYRevelar() {
    const musica = document.getElementById('musica');
    const mensajeFinal = document.getElementById('mensaje-final');
    const boton = document.getElementById('btn-reproducir');

    if (musica) {
        musica.play().catch(error => {
            console.log("Error al reproducir la música: ", error);
        });
    }

    if (mensajeFinal) {
        mensajeFinal.classList.remove('oculto');
    }

    if (boton) {
        boton.style.display = 'none';
    }
}
