document.addEventListener("DOMContentLoaded", function() {
    
    // Seleccionamos el selector de orden y todas las tarjetas de la página
    const selectOrden = document.getElementById('orden');

    selectOrden.addEventListener('change', function() {
        const opcion = this.value;

        // Si elige "Más Vendido", podemos recargar o no hacer nada según prefieras
        if (opcion === 'Más Vendido') return;

        // Buscamos todas las tarjetas de libros en ambas secciones (o contenedor general)
        const tarjetas = Array.from(document.querySelectorAll('.tarjeta-libro'));

        // CREACIÓN DEL ARREGLO BIDIRECCIONAL
        let arrayLibros = [];

        for (let index = 0; index < tarjetas.length; index++) {
            // Obtenemos el precio nuevo (el actual de oferta)
            let elementoPrecio = tarjetas[index].querySelector('.precio-nuevo');
            if (!elementoPrecio) continue; // Por seguridad si alguna tarjeta no lo tiene

            let textoPrecio = elementoPrecio.innerText;
            
            // Limpiamos el texto: quitamos "S/.", espacios, cambiamos la coma decimal por punto
            let precioLimpio = textoPrecio
                .replace('S/.', '')
                .replace('S/', '')
                .trim()
                .replace(',', '.'); 
            
            let precioNumero = parseFloat(precioLimpio);
            
            // Guardamos [PrecioNum, ElementoHTML, ContenedorPadreOriginal]
            arrayLibros.push([precioNumero, tarjetas[index], tarjetas[index].parentNode]);
        }

        console.log("Arreglo bidireccional original:", arrayLibros);

        // ORDENAMIENTO DEL ARREGLO BIDIRECCIONAL
        if (opcion === 'Precio: menor a mayor') {
            arrayLibros.sort((a, b) => a[0] - b[0]);
        } else if (opcion === 'Precio: mayor a menor') {
            arrayLibros.sort((a, b) => b[0] - a[0]);
        }

        console.log("Arreglo bidireccional ordenado:", arrayLibros);

        //  MOSTRAR EL RESULTADO EN LA PÁGINA
        // Como tenenos los libros divididos en dos <section class="grilla-libros">,
        // vamos a reinsertarlos ordenadamente distribuyéndolos en las grillas existentes.
        
        let grillas = document.querySelectorAll('.grilla-libros');
        let indexLibro = 0;

        grillas.forEach(grilla => {
            // Limpiamos la grilla actual
            grilla.innerHTML = '';
            
            // Rellenamos cada grilla con 4 libros ordenados (o los que quepan)
            while (indexLibro < arrayLibros.length && grilla.children.length < 4) {
                grilla.appendChild(arrayLibros[indexLibro][1]);
                indexLibro++;
            }
        });
    });
});