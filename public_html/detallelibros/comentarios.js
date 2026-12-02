/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.comment-form');
    const commentsList = document.querySelector('.comments-list');
    const resultadoDiv = document.getElementById('resultado');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Evita que la página se recargue

            // OBTENER DATOS DEL FORMULARIO
            const bookName = document.getElementById('nombre').value.trim();
            const commentText = document.getElementById('comment-text').value.trim();
            const ratingInput = document.querySelector('input[name="rating"]:checked');
            const rating = ratingInput ? parseInt(ratingInput.value) : 0;

            // Declaramos la variable resultado como en los ejemplos de clase
            var resultado = "";

            // ==========================================================
            //  CONTROL SIMPLE
            // ==========================================================
            if (commentText === "") {
                resultado += "<p style='color:red;'>⚠️ Por favor, escribe tu opinión antes de publicar.</p>";
                if (resultadoDiv) resultadoDiv.innerHTML = resultado;
                return; // Detiene la ejecución
            }

            // ==========================================================
            //CONTROL DOBLE
            // ==========================================================
            if (rating >= 3) {
                resultado += "<p style='color:green;'>✅ ¡Gracias por tu buena calificación!</p>";
            } else {
                resultado += "<p style='color:orange;'>⚠️ Lamentamos que no hayas disfrutado el libro.</p>";
            }

            // ==========================================================
            // CONTROL ANIDADO
            // ==========================================================
            if (bookName !== "") {
                if (rating === 5) {
                    resultado += "<p>¡Excelente elección de libro! Nos alegra que te haya encantado.</p>";
                } else if (rating <= 2) {
                    resultado += "<p>Tomaremos muy en cuenta tu crítica para mejorar.</p>";
                } else {
                    resultado += "<p>Gracias por tu opinión equilibrada y constructiva.</p>";
                }
            } else {
                resultado += "<p>Nota: No especificaste el nombre del libro.</p>";
            }

            // ==========================================================
            //  SWITCH-CASE
            // ==========================================================
            var mensajeEstrellas = "";
            switch(rating) {
                case 5: mensajeEstrellas += "<p><strong>Resumen:</strong> ¡Una obra maestra!</p>"; break;
                case 4: mensajeEstrellas += "<p><strong>Resumen:</strong> Muy recomendable.</p>"; break;
                case 3: mensajeEstrellas += "<p><strong>Resumen:</strong> Bueno, pero con detalles a mejorar.</p>"; break;
                case 2: mensajeEstrellas += "<p><strong>Resumen:</strong> No cumplió mis expectativas.</p>"; break;
                case 1: mensajeEstrellas += "<p><strong>Resumen:</strong> Muy decepcionante.</p>"; break;
                default: mensajeEstrellas += "<p><strong>Resumen:</strong> Sin calificación.</p>"; break;
            }
            resultado += mensajeEstrellas;

            // Mostrar los mensajes de validación en el div
            if (resultadoDiv) resultadoDiv.innerHTML = resultado;

            // ==========================================================
            // CONTROL WHILE
            // ==========================================================
            var a = 1;
            var b = 5;
            var estrellasHTML = "";
            
            while (a <= b) {
                if (a <= rating) {
                    estrellasHTML += "<span class='star'>★</span>"; // Estrella llena
                } else {
                    estrellasHTML += "<span class='star empty'>★</span>"; // Estrella vacía
                }
                a++; // Incrementamos para evitar bucle infinito
            }

            // ==========================================================
            // CONSTRUIR EL HTML DEL NUEVO COMENTARIO Y AGREGARLO
            // ==========================================================
            const fechaActual = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
            
            var htmlComentario = "";
            htmlComentario += "<article class='comment' tabindex='0'>";
            htmlComentario += "  <div class='comment-avatar'><img src='imagen/avatar.png' alt='Avatar de usuario'></div>";
            htmlComentario += "  <div class='comment-body'>";
            htmlComentario += "    <header class='comment-meta'>";
            htmlComentario += "      <h3 class='comment-author'>Tú (Lector)</h3>";
            htmlComentario += "      <span class='comment-date'>" + fechaActual + "</span>";
            htmlComentario += "    </header>";
            htmlComentario += "    <div class='comment-book'>";
            htmlComentario += "      <span class='book-label'>Sobre:</span>";
            htmlComentario += "      <strong class='book-title'>" + (bookName || "Libro sin nombre") + "</strong>";
            htmlComentario += "      <div class='rating' aria-label='" + rating + " de 5 estrellas'>";
            htmlComentario +=          estrellasHTML;
            htmlComentario += "      </div>";
            htmlComentario += "    </div>";
            htmlComentario += "    <p class='comment-text'>" + commentText + "</p>";
            htmlComentario += "    <footer class='comment-actions'>";
            htmlComentario += "      <button class='action-btn'>♡ <span>0</span></button>";
            htmlComentario += "      <button class='action-btn'>💬 <span>Responder</span></button>";
            htmlComentario += "      <button class='action-btn'>🔖 <span>Guardar</span></button>";
            htmlComentario += "    </footer>";
            htmlComentario += "  </div>";
            htmlComentario += "</article>";

            // Agregamos el nuevo comentario al principio de la lista
            if (commentsList) {
                commentsList.innerHTML = htmlComentario + commentsList.innerHTML;
            }

            // Limpiamos el formulario
            form.reset();
            
            // Limpia el mensaje de resultado después de 4 segundos para que no sature la vista
            setTimeout(() => {
                if (resultadoDiv) resultadoDiv.innerHTML = "";
            }, 4000);
        });
    }
});

