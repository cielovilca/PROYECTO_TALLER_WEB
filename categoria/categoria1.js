/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
document.addEventListener("DOMContentLoaded", function() {
    
    const selectOrden = document.getElementById('orden');
    const trackLibros = document.querySelector('.track-libros');

    selectOrden.addEventListener('change', function() {
        const opcion = this.value;

        if (opcion === 'Más Vendido') return;

        // ==========================================================
        // CREAR ARREGLO UNIDIRECCIONAL
        // ==========================================================
        let arrayLibros = Array.from(document.querySelectorAll('.libro-card'));

        console.log("<strong>Arreglo Unidireccional:</strong> ", arrayLibros);
        console.log("<strong>Tamaño del Arreglo:</strong> ", arrayLibros.length);
        console.log("<strong>Primer elemento del arreglo:</strong> ", arrayLibros[0]);

        // ==========================================================
        //  ORDENAR el arreglo unidireccional
        // ==========================================================
        arrayLibros.sort((a, b) => {
            let precioA = parseFloat(a.querySelector('.precio-libro').innerText.replace('S/', '').trim());
            let precioB = parseFloat(b.querySelector('.precio-libro').innerText.replace('S/', '').trim());
            
            if (opcion === 'Precio: menor a mayor') {
                return precioA - precioB; // Orden ascendente
            } else {
                return precioB - precioA; // Orden descendente
            }
        });

        // ==========================================================
        // MOSTRAR EL RESULTADO EN LA PÁGINA
        // ==========================================================
        trackLibros.innerHTML = ''; 
        for (let i = 0; i < arrayLibros.length; i++) {
            trackLibros.appendChild(arrayLibros[i]); 
        }
    });
});

