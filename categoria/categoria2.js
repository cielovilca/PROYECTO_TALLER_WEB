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

        const tarjetas = document.querySelectorAll('.libro-card');

        // ==========================================
        //  CREACIÓN DEL ARREGLO BIDIRECCIONAL (Como en tu clase)
        // ==========================================
        let arrayLibros = []; 

        for (let index = 0; index < tarjetas.length; index++) {
            let textoPrecio = tarjetas[index].querySelector('.precio-libro').innerText;
            
            let precioNumero = parseFloat(textoPrecio.replace('S/', '').trim());
            
            arrayLibros.push([precioNumero, tarjetas[index]]);
        }

        console.log("Arreglo bidireccional original:", arrayLibros);

        // ==========================================
        //  ORDENAMIENTO DEL ARREGLO BIDIRECCIONAL
        // ==========================================
        //Control anidada
        if (opcion === 'Precio: menor a mayor') {
            arrayLibros.sort((a, b) => a[0] - b[0]);
        } 
        else if (opcion === 'Precio: mayor a menor') {
            arrayLibros.sort((a, b) => b[0] - a[0]);
        }

        console.log("Arreglo bidireccional ordenado:", arrayLibros);

        // ==========================================
        // MOSTRAR EL RESULTADO EN LA PÁGINA
        // ==========================================
        trackLibros.innerHTML = '';

        for (let i = 0; i < arrayLibros.length; i++) {
            trackLibros.appendChild(arrayLibros[i][1]);
        }
    });
});

