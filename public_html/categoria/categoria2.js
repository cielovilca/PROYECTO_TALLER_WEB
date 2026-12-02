/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

// Esperamos a que todo el HTML cargue antes de ejecutar el script
document.addEventListener("DOMContentLoaded", function() {
    
    // Seleccionamos el menú y el contenedor de los libros
    const selectOrden = document.getElementById('orden');
    const trackLibros = document.querySelector('.track-libros');

    // Escuchamos cuando el usuario cambia la opción del menú
    selectOrden.addEventListener('change', function() {
        const opcion = this.value;

        // Si elige "Más Vendido", no hacemos nada (o podrías recargar la página)
        if (opcion === 'Más Vendido') return;

        // Obtenemos todas las tarjetas de libros actuales
        const tarjetas = document.querySelectorAll('.libro-card');

        // ==========================================
        // 1. CREACIÓN DEL ARREGLO BIDIRECCIONAL (Como en tu clase)
        // ==========================================
        let arrayLibros = []; // Este será nuestro arreglo de arreglos: [[precio, elementoHTML], ...]

        for (let index = 0; index < tarjetas.length; index++) {
            // Obtenemos el texto del precio (ej: "S/ 425.00")
            let textoPrecio = tarjetas[index].querySelector('.precio-libro').innerText;
            
            // Limpiamos el "S/ " y lo convertimos a número decimal para poder comparar
            let precioNumero = parseFloat(textoPrecio.replace('S/', '').trim());
            
            // Agregamos la "fila" al arreglo bidireccional: [Precio, TarjetaHTML]
            arrayLibros.push([precioNumero, tarjetas[index]]);
        }

        // (Opcional) Para que veas en la consola (F12) tu arreglo bidireccional funcionando
        console.log("Arreglo bidireccional original:", arrayLibros);

        // ==========================================
        // 2. ORDENAMIENTO DEL ARREGLO BIDIRECCIONAL
        // ==========================================
        //Control anidada
        if (opcion === 'Precio: menor a mayor') {
            // Comparamos el primer elemento de cada fila (el precio: a[0] y b[0])
            arrayLibros.sort((a, b) => a[0] - b[0]);
        } 
        else if (opcion === 'Precio: mayor a menor') {
            // Invertimos la resta para que sea descendente
            arrayLibros.sort((a, b) => b[0] - a[0]);
        }

        console.log("Arreglo bidireccional ordenado:", arrayLibros);

        // ==========================================
        // 3. MOSTRAR EL RESULTADO EN LA PÁGINA
        // ==========================================
        // Primero, limpiamos el contenedor actual
        trackLibros.innerHTML = '';

        // Luego, recorremos el arreglo ya ordenado y lo volvemos a insertar en el HTML
        for (let i = 0; i < arrayLibros.length; i++) {
            // arrayLibros[i][1] es el segundo elemento de la fila: la tarjeta HTML del libro
            trackLibros.appendChild(arrayLibros[i][1]);
        }
    });
});

