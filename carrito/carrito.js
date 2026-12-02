/* carrito.js - Módulo de Carrito de compras - LibroVive */


/* ===== 0. CONSTANTES Y VARIABLES ===== */

// Tema: JS externo | Funcionalidad: archivo enlazado con <script src="carrito/carrito.js">

// Tema: Constantes (const) y Cadenas de texto | Funcionalidad: claves, separadores, cupones y rutas
const CLAVE_CARRITO = "librovive_carrito";
const SEP_DATO = "||";
const SEP_ITEM = "##";
const SIMBOLO_SOLES = "S/ ";
const PAGINA_PRINCIPAL = "Pagina1encabezado.html";
const CUPON_DIEZ = "LIBRO10";
const CUPON_VEINTE = "VIVE20";

// Tema: Tipo Numérico (Integer y Double) | Funcionalidad: límites, IGV, envío y compra mínima
const CANTIDAD_MAXIMA = 10;
const TASA_IGV = 0.18;
const COSTO_ENVIO = 10;
const ENVIO_GRATIS_DESDE = 100;
const COMPRA_MINIMA_VEINTE = 100;
const MAXIMO_EN_GLOBO = 99;

// Tema: Variables (let), Cadena, Numérico y Booleano | Funcionalidad: cupón aplicado
let cuponActual = "";
let porcentajeDescuento = 0;
let hayCuponAplicado = false;


/* ===== 1. CLASE ItemCarrito ===== */

// Tema: Orientación a objetos (class) | Funcionalidad: libro dentro del carrito
class ItemCarrito {
    constructor(id, titulo, precio, imagen, enlace, cantidad) {
        this.id = id;
        this.titulo = titulo;
        this.precio = precio;
        this.imagen = imagen;
        this.enlace = enlace;
        this.cantidad = cantidad;
    }

    // Tema: Operadores matemáticos (*) | Funcionalidad: subtotal = precio por cantidad
    subtotal() {
        return this.precio * this.cantidad;
    }
}


/* ===== 2. ALMACENAMIENTO ===== */

// Tema: try/catch, arreglos unidimensionales, split y forEach | Funcionalidad: leer el carrito guardado
// (localStorage permite recordar el carrito al cambiar de página)
function leerCarrito() {
    let lista = [];
    try {
        let texto = localStorage.getItem(CLAVE_CARRITO);

        if (texto !== null && texto !== "") {
            let filas = texto.split(SEP_ITEM);

            filas.forEach(function (fila) {
                let c = fila.split(SEP_DATO);
                lista.push(new ItemCarrito(c[0], c[1], parseFloat(c[2]), c[3], c[4], parseInt(c[5])));
            });
        }
    } catch (error) {
        console.log("No se pudo leer el carrito: " + error);
    }
    return lista;
}

// Tema: try/catch, forEach y join | Funcionalidad: guardar el carrito (devuelve true o false)
function guardarCarrito(lista) {
    let filas = [];
    lista.forEach(function (item) {
        let campos = [item.id, item.titulo, item.precio, item.imagen, item.enlace, item.cantidad];
        filas.push(campos.join(SEP_DATO));
    });

    try {
        localStorage.setItem(CLAVE_CARRITO, filas.join(SEP_ITEM));
        return true;
    } catch (error) {
        console.log("No se pudo guardar el carrito: " + error);
        return false;
    }
}


/* ===== 3. FUNCIONES DE APOYO ===== */

// Tema: for e IF | Funcionalidad: buscar un libro por id en el carrito
function posicionEnCarrito(lista, id) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].id === id) {
            return i;
        }
    }
    return -1;
}

// Tema: for y operador += | Funcionalidad: sumar las unidades del carrito
function unidadesEnCarrito(lista) {
    let total = 0;
    for (let i = 0; i < lista.length; i++) {
        total += lista[i].cantidad;
    }
    return total;
}

// Tema: IF – ELSE | Funcionalidad: copias de un libro que hay en el carrito
function copiasEnCarrito(id) {
    let lista = leerCarrito();
    let posicion = posicionEnCarrito(lista, id);

    if (posicion === -1) {
        return 0;
    } else {
        return lista[posicion].cantidad;
    }
}

// Tema: Cadenas de texto (replace, trim) y conversión a Numérico | Funcionalidad: "S/. 45,00" pasa a 45
function precioDesdeTexto(texto) {
    let limpio = texto.replace("S/.", "").replace("S/", "").trim().replace(",", ".");
    let numero = parseFloat(limpio);

    if (isNaN(numero)) {
        return 0;
    } else {
        return numero;
    }
}

// Tema: Objeto window y pila (pop) | Funcionalidad: nombre del archivo de la página actual
function archivoDeEstaPagina() {
    let partes = window.location.pathname.split("/");
    let archivo = partes.pop();
    if (archivo === "") {
        archivo = PAGINA_PRINCIPAL;
    }
    return archivo;
}

// Tema: Cadenas de texto | Funcionalidad: id del libro = título en minúsculas
function idDeLibro(titulo) {
    return titulo.trim().toLowerCase();
}

// Tema: Cadenas de texto (concatenación) | Funcionalidad: dar formato de dinero "S/ 35.00"
function dinero(numero) {
    return SIMBOLO_SOLES + numero.toFixed(2);
}

// Tema: Arreglos y for | Funcionalidad: reunir las tarjetas de libros de la página
function reunirTarjetas() {
    let tarjetas = [];
    let clases = ["libro-card", "tarjeta-libro"];

    for (let c = 0; c < clases.length; c++) {
        let grupo = document.getElementsByClassName(clases[c]);
        for (let i = 0; i < grupo.length; i++) {
            tarjetas.push(grupo[i]);
        }
    }
    return tarjetas;
}

// Tema: DOM (getElementsByClassName) e IF | Funcionalidad: leer el precio de una tarjeta
function precioDeLaTarjeta(tarjeta) {
    let nuevo = tarjeta.getElementsByClassName("precio-nuevo");
    if (nuevo.length > 0) {
        return precioDesdeTexto(nuevo[0].innerHTML);
    }
    return precioDesdeTexto(tarjeta.getElementsByClassName("precio-libro")[0].innerHTML);
}

// Tema: DOM (parentElement, getAttribute) e IF | Funcionalidad: enlace al detalle del libro de una tarjeta
function enlaceDeLaTarjeta(tarjeta) {
    let enlace = tarjeta.parentElement.getAttribute("href");

    if (enlace === null) {
        let ver = tarjeta.getElementsByClassName("btn-ver-libro");
        if (ver.length > 0) {
            enlace = ver[0].getAttribute("href");
        }
    }
    if (enlace === null) {
        enlace = archivoDeEstaPagina();
    }
    return enlace;
}


/* ===== 4. AGREGAR AL CARRITO ===== */

// Tema: IF – ELSE anidado, operador ++ y alert | Funcionalidad: agregar una copia del libro al carrito
function agregarAlCarrito(libro) {
    let lista = leerCarrito();
    let posicion = posicionEnCarrito(lista, libro.id);
    let seAgrego;

    if (posicion === -1) {
        libro.cantidad = 1;
        lista.push(libro);
        seAgrego = true;
    } else {
        if (lista[posicion].cantidad >= CANTIDAD_MAXIMA) {
            alert("Solo puedes llevar hasta " + CANTIDAD_MAXIMA + " copias de \"" + libro.titulo + "\".");
            seAgrego = false;
        } else {
            lista[posicion].cantidad++;
            seAgrego = true;
        }
    }

    guardarCarrito(lista);
    actualizarGloboCarrito();
    return seAgrego;
}


/* ===== 5. GLOBO DEL ÍCONO DEL CARRITO ===== */

// Tema: DOM (getElementById, innerHTML, style, setAttribute) e IF – ELSE IF – ELSE | Funcionalidad: globo con la cantidad de libros
function actualizarGloboCarrito() {
    let globo = document.getElementById("contadorCarrito");
    if (globo === null) {
        return;
    }

    let unidades = unidadesEnCarrito(leerCarrito());
    let texto;

    if (unidades === 0) {
        texto = "";
        globo.style.display = "none";
    } else if (unidades > MAXIMO_EN_GLOBO) {
        texto = MAXIMO_EN_GLOBO + "+";
        globo.style.display = "flex";
    } else {
        texto = unidades;
        globo.style.display = "flex";
    }
    globo.innerHTML = texto;

    let enlace = globo.parentElement;
    enlace.setAttribute("title", "Mi carrito (" + unidades + ")");
}


/* ===== 6. BOTÓN "AÑADIR AL CARRITO" DEL DETALLE ===== */

// Tema: IF – ELSE y DOM (innerHTML) | Funcionalidad: texto del botón con las copias en el carrito
function pintarBotonCarrito(boton, textoBase, id) {
    let copias = copiasEnCarrito(id);
    if (copias > 0) {
        boton.innerHTML = textoBase + " (" + copias + ")";
    } else {
        boton.innerHTML = textoBase;
    }
}

// Tema: DOM (getElementsByClassName, getAttribute) y evento onclick | Funcionalidad: botón Añadir al carrito del detalle
function iniciarBotonDetalleCarrito() {
    let botones = document.getElementsByClassName("btn-carrito");
    if (botones.length === 0) {
        return;
    }
    let boton = botones[0];

    let titulo = document.getElementsByClassName("titulo")[0].innerHTML;
    let precio = precioDesdeTexto(document.getElementsByClassName("precio")[0].innerHTML);
    let imagen = document.getElementsByClassName("imagen-portada")[0].getAttribute("src");
    let id = idDeLibro(titulo);

    let textoBase = "Añadir al carrito";
    pintarBotonCarrito(boton, textoBase, id);

    boton.onclick = function (evento) {
        evento.preventDefault();
        agregarAlCarrito(new ItemCarrito(id, titulo, precio, imagen, archivoDeEstaPagina(), 1));
        pintarBotonCarrito(boton, textoBase, id);
    };
}


/* ===== 7. BOTÓN "AGREGAR AL CARRITO" EN LAS TARJETAS ===== */

// Tema: for, DOM (createElement, appendChild), hasAttribute/setAttribute y onclick | Funcionalidad: agregar el botón de carrito a cada tarjeta
function iniciarTarjetasCarrito() {
    let tarjetas = reunirTarjetas();

    for (let i = 0; i < tarjetas.length; i++) {
        let tarjeta = tarjetas[i];

        if (tarjeta.hasAttribute("data-car-listo")) {
            continue;
        }
        tarjeta.setAttribute("data-car-listo", "si");

        let titulo = tarjeta.getElementsByClassName("titulo-libro")[0].innerHTML;
        let precio = precioDeLaTarjeta(tarjeta);
        let imagen = tarjeta.getElementsByTagName("img")[0].getAttribute("src");
        let enlace = enlaceDeLaTarjeta(tarjeta);

        let id = idDeLibro(titulo);
        let libro = new ItemCarrito(id, titulo, precio, imagen, enlace, 1);

        let boton = document.createElement("button");
        boton.setAttribute("type", "button");
        boton.setAttribute("class", "btn-carrito-tarjeta");
        boton.setAttribute("data-id", id);
        pintarBotonCarrito(boton, "Agregar al carrito", id);
        tarjeta.appendChild(boton);

        boton.onclick = function (evento) {
            evento.preventDefault();
            evento.stopPropagation();
            agregarAlCarrito(libro);
            pintarBotonCarrito(boton, "Agregar al carrito", id);
        };
    }
}


/* ===== 8. SINCRONIZAR (botón "Atrás" del navegador) ===== */

// Tema: for y getAttribute | Funcionalidad: volver a pintar botones y globo con el carrito guardado
function sincronizarCarrito() {
    actualizarGloboCarrito();

    let botones = document.getElementsByClassName("btn-carrito-tarjeta");
    for (let i = 0; i < botones.length; i++) {
        pintarBotonCarrito(botones[i], "Agregar al carrito", botones[i].getAttribute("data-id"));
    }

    let detalle = document.getElementsByClassName("btn-carrito");
    if (detalle.length > 0) {
        let titulo = document.getElementsByClassName("titulo")[0].innerHTML;
        pintarBotonCarrito(detalle[0], "Añadir al carrito", idDeLibro(titulo));
    }
}


/* ===== 9. PÁGINA "MI CARRITO" ===== */

// Tema: Operadores matemáticos (*, /, +, -), lógicos (&&) e IF – ELSE IF – ELSE | Funcionalidad: calcular subtotal, descuento, envío, total e IGV
function calcularMontos(lista) {
    let subtotal = 0;
    for (let i = 0; i < lista.length; i++) {
        subtotal += lista[i].subtotal();
    }

    if (hayCuponAplicado && cuponActual === CUPON_VEINTE && subtotal < COMPRA_MINIMA_VEINTE) {
        cuponActual = "";
        porcentajeDescuento = 0;
        hayCuponAplicado = false;
    }

    let descuento = subtotal * porcentajeDescuento / 100;
    let baseConDescuento = subtotal - descuento;

    let envio;
    if (subtotal === 0) {
        envio = 0;
    } else if (baseConDescuento >= ENVIO_GRATIS_DESDE) {
        envio = 0;
    } else {
        envio = COSTO_ENVIO;
    }

    let total = baseConDescuento + envio;
    let igv = total - total / (1 + TASA_IGV);

    return {
        subtotal: subtotal,
        descuento: descuento,
        envio: envio,
        total: total,
        igv: igv,
        baseConDescuento: baseConDescuento
    };
}

// Tema: Arreglo bidimensional, for anidado e IF – ELSE IF – ELSE | Funcionalidad: dibujar el resumen de compra
function dibujarResumen(lista) {
    let m = calcularMontos(lista);

    let textoEnvio;
    if (lista.length === 0) {
        textoEnvio = "—";
    } else if (m.envio === 0) {
        textoEnvio = "Gratis";
    } else {
        textoEnvio = dinero(m.envio);
    }

    let etiquetaDescuento = "Descuento:";
    if (hayCuponAplicado) {
        etiquetaDescuento = "Descuento (" + cuponActual + "):";
    }

    let filas = [
        ["Subtotal:", dinero(m.subtotal)],
        [etiquetaDescuento, "- " + dinero(m.descuento)],
        ["Envío:", textoEnvio],
        ["Incluye IGV (18 %):", dinero(m.igv)]
    ];

    let html = "";
    for (let i = 0; i < filas.length; i++) {
        html += '<div class="summary-row">';
        for (let j = 0; j < filas[i].length; j++) {
            html += '<span>' + filas[i][j] + '</span>';
        }
        html += '</div>';
    }
    document.getElementById("filasResumenCarrito").innerHTML = html;
    document.getElementById("totalCarrito").innerHTML = dinero(m.total);

    let nota = document.getElementById("notaEnvio");
    if (lista.length === 0) {
        nota.innerHTML = "";
    } else if (m.envio === 0) {
        nota.innerHTML = "Tu pedido tiene envío gratis.";
    } else {
        let falta = ENVIO_GRATIS_DESDE - m.baseConDescuento;
        nota.innerHTML = "Te faltan " + dinero(falta) + " para el envío gratis.";
    }
}

// Tema: while, IF – ELSE y DOM (innerHTML, style.display) | Funcionalidad: dibujar la tabla del carrito
function dibujarCarrito() {
    let lista = leerCarrito();
    let zonaTabla = document.getElementById("zonaTablaCarrito");
    let zonaVacia = document.getElementById("zonaVaciaCarrito");
    let botonVaciar = document.getElementById("btnVaciarCarrito");

    if (lista.length === 0) {
        zonaTabla.style.display = "none";
        zonaVacia.style.display = "block";
        botonVaciar.style.display = "none";
    } else {
        zonaTabla.style.display = "block";
        zonaVacia.style.display = "none";
        botonVaciar.style.display = "inline-block";

        let html = "";
        let i = 0;
        while (i < lista.length) {
            let item = lista[i];
            html += '<tr>';
            html += '<td class="product-cell"><div class="product-flex">';
            html += '<img class="book-cover" src="' + item.imagen + '" alt="Portada de ' + item.titulo + '">';
            html += '<div class="book-info"><a class="book-title" href="' + item.enlace + '">' + item.titulo + '</a></div>';
            html += '</div></td>';
            html += '<td class="price">' + dinero(item.precio) + '</td>';
            html += '<td class="quantity"><input type="number" min="1" max="' + CANTIDAD_MAXIMA + '" value="' + item.cantidad + '" data-id="' + item.id + '"></td>';
            html += '<td class="subtotal">' + dinero(item.subtotal()) + '</td>';
            html += '<td><button type="button" class="btn-quitar-item" data-id="' + item.id + '">Quitar</button></td>';
            html += '</tr>';
            i++;
        }
        document.getElementById("cuerpoCarrito").innerHTML = html;

        conectarFilasCarrito();
    }

    dibujarResumen(lista);
    actualizarGloboCarrito();
}

// Tema: DOM (getElementsByTagName, getAttribute, onchange, onclick) | Funcionalidad: conectar cantidades y botones Quitar
function conectarFilasCarrito() {
    let campos = document.getElementById("cuerpoCarrito").getElementsByTagName("input");
    for (let i = 0; i < campos.length; i++) {
        campos[i].onchange = function () {
            cambiarCantidad(this.getAttribute("data-id"), this.value);
        };
    }

    let quitar = document.getElementsByClassName("btn-quitar-item");
    for (let k = 0; k < quitar.length; k++) {
        quitar[k].onclick = function () {
            quitarDelCarrito(this.getAttribute("data-id"));
        };
    }
}

// Tema: parseInt, isNaN, operador || e IF – ELSE IF – ELSE | Funcionalidad: validar y guardar una nueva cantidad
function cambiarCantidad(id, valorEscrito) {
    let nueva = parseInt(valorEscrito);

    if (isNaN(nueva) || nueva < 1) {
        nueva = 1;
    } else if (nueva > CANTIDAD_MAXIMA) {
        alert("El máximo es " + CANTIDAD_MAXIMA + " copias por libro.");
        nueva = CANTIDAD_MAXIMA;
    }

    let lista = leerCarrito();
    let posicion = posicionEnCarrito(lista, id);
    if (posicion !== -1) {
        lista[posicion].cantidad = nueva;
        guardarCarrito(lista);
    }
    dibujarCarrito();
}

// Tema: Arreglos (splice) | Funcionalidad: quitar un libro del carrito
function quitarDelCarrito(id) {
    let lista = leerCarrito();
    let posicion = posicionEnCarrito(lista, id);
    if (posicion !== -1) {
        lista.splice(posicion, 1);
        guardarCarrito(lista);
    }
    dibujarCarrito();
}

// Tema: prompt, SWITCH – CASE, IF anidado y cadenas (trim, toUpperCase) | Funcionalidad: aplicar un cupón de descuento
function aplicarCupon() {
    let lista = leerCarrito();
    if (lista.length === 0) {
        alert("Primero agrega libros a tu carrito.");
        return;
    }

    let entrada = prompt("Escribe tu cupón de descuento:");
    if (entrada === null) {
        return;
    }
    let codigo = entrada.trim().toUpperCase();
    let subtotal = calcularMontos(lista).subtotal;

    switch (codigo) {
        case CUPON_DIEZ:
            cuponActual = CUPON_DIEZ;
            porcentajeDescuento = 10;
            hayCuponAplicado = true;
            alert("¡Cupón aplicado! Tienes 10 % de descuento.");
            break;
        case CUPON_VEINTE:
            if (subtotal >= COMPRA_MINIMA_VEINTE) {
                cuponActual = CUPON_VEINTE;
                porcentajeDescuento = 20;
                hayCuponAplicado = true;
                alert("¡Cupón aplicado! Tienes 20 % de descuento.");
            } else {
                alert("El cupón " + CUPON_VEINTE + " es válido desde compras de " + dinero(COMPRA_MINIMA_VEINTE) + ".");
            }
            break;
        case "":
            alert("No escribiste ningún cupón.");
            break;
        default:
            alert("El cupón \"" + codigo + "\" no es válido.");
            break;
    }
    dibujarCarrito();
}

// Tema: confirm | Funcionalidad: vaciar el carrito
function vaciarCarrito() {
    let unidades = unidadesEnCarrito(leerCarrito());
    let acepto = confirm("¿Seguro que quieres quitar los " + unidades + " libros de tu carrito?");
    if (acepto) {
        guardarCarrito([]);
        cuponActual = "";
        porcentajeDescuento = 0;
        hayCuponAplicado = false;
        dibujarCarrito();
    }
}

// Tema: prompt, confirm, alert, while y operador && | Funcionalidad: finalizar la compra
function finalizarCompra() {
    let lista = leerCarrito();
    if (lista.length === 0) {
        alert("Tu carrito está vacío. Agrega libros antes de finalizar la compra.");
        return;
    }

    let nombre = prompt("¿A nombre de quién registramos el pedido?");

    while (nombre !== null && nombre.trim() === "") {
        nombre = prompt("El nombre no puede estar vacío. ¿A nombre de quién registramos el pedido?");
    }
    if (nombre === null) {
        return;
    }

    let m = calcularMontos(lista);
    let unidades = unidadesEnCarrito(lista);
    let acepto = confirm("Pedido de " + unidades + " libro(s) por " + dinero(m.total) + " a nombre de " + nombre.trim() + ".\n¿Confirmas la compra?");

    if (acepto) {
        alert("¡Gracias, " + nombre.trim() + "! Tu pedido por " + dinero(m.total) + " fue registrado.");
        guardarCarrito([]);
        cuponActual = "";
        porcentajeDescuento = 0;
        hayCuponAplicado = false;
        dibujarCarrito();
    }
}

// Tema: DOM (getElementById, onclick) | Funcionalidad: conectar los botones de Mi carrito
function iniciarPaginaCarrito() {
    if (document.getElementById("cuerpoCarrito") === null) {
        return;
    }

    document.getElementById("btnCupon").onclick = aplicarCupon;
    document.getElementById("btnVaciarCarrito").onclick = vaciarCarrito;
    document.getElementById("btnFinalizar").onclick = finalizarCompra;

    dibujarCarrito();
}


/* ===== 10. INICIO ===== */

// Tema: Funciones (llamado de funciones) | Funcionalidad: arrancar el módulo al cargar la página
function iniciarCarrito() {
    actualizarGloboCarrito();
    iniciarBotonDetalleCarrito();
    iniciarTarjetasCarrito();
    iniciarPaginaCarrito();
}

iniciarCarrito();

// Tema: Objeto window (pageshow) | Funcionalidad: actualizar al volver con el botón Atrás
window.addEventListener("pageshow", function () {
    sincronizarCarrito();
    if (document.getElementById("cuerpoCarrito") !== null) {
        dibujarCarrito();
    }
});
