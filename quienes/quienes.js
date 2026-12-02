// Tema: Eventos (DOMContentLoaded) | Funcionalidad: iniciar la página Quiénes Somos al cargar
document.addEventListener("DOMContentLoaded", () => {
    console.log("Módulo Quiénes Somos de LibroVive cargado exitosamente.");

    // Tema: Arreglo unidimensional | Funcionalidad: lista de comunicados oficiales
    const avisos = [
        " ¡Próxima apertura de nuestra nueva sede en Cuzco!",
        " Descuentos especiales del 20% en literatura peruana e internacional.",
        " Únete a nuestros talleres de lectura y fomento cultural este fin de semana."
    ];

    // Tema: Variables y DOM (querySelector) | Funcionalidad: comunicado actual y su contenedor
    let indiceActual = 0;
    const elementoMensaje = document.querySelector("#mensajeRotativo");

    // Tema: IF, setInterval/setTimeout y operador módulo (%) | Funcionalidad: rotar los comunicados cada 3.5 segundos
    if (elementoMensaje) {
        
        setInterval(() => {
 
            elementoMensaje.style.visibility = 'hidden';

            setTimeout(() => {

                indiceActual = (indiceActual + 1) % avisos.length;
                elementoMensaje.textContent = avisos[indiceActual];
                

                elementoMensaje.style.visibility = 'visible';
            }, 300); 

        }, 3500); 
    }
});