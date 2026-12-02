/* favoritos.js - Módulo de Favoritos (ícono de corazón) - LibroVive */


/* ===== 0. CONSTANTES Y VARIABLES ===== */

// Tema: JS externo | Funcionalidad: archivo enlazado con <script src="favoritos/favoritos.js">

// Tema: Constantes (const) y Cadenas de texto | Funcionalidad: claves, separadores, rutas e íconos
const CLAVE_ALMACEN = "librovive_favoritos";
const SEPARADOR_CAMPO = "||";
const SEPARADOR_FILA = "##";
const MONEDA = "S/ ";
const PAGINA_INICIO = "Pagina1encabezado.html";
const ICONO_VACIO = "Cuerpo_detalle/favorito.png";
const ICONO_LLENO = "imagen/corazon.png";

// Tema: Tipo Carácter | Funcionalidad: corazón lleno y vacío de las tarjetas
const CORAZON_LLENO = "♥";
const CORAZON_VACIO = "♡";

// Tema: Tipo Numérico (Integer) | Funcionalidad: límite de favoritos y tope del globo
const LIMITE_FAVORITOS = 20;
const MAXIMO_EN_CONTADOR = 9;

// Tema: Variables (let), Booleano y Numérico (Double) | Funcionalidad: filtro por precio
let hayFiltroActivo = false;
let precioMaximo = 0;


/* ===== 1. CLASE Favorito ===== */

// Tema: Orientación a objetos (class) | Funcionalidad: libro guardado como favorito
class Favorito {
    constructor(id, titulo, precio, imagen, enlace) {
        this.id = id;
        this.titulo = titulo;
        this.precio = precio;
        this.imagen = imagen;
        this.enlace = enlace;
    }

    // Tema: Cadenas de texto (concatenación) | Funcionalidad: precio con formato "S/ 35.00"
    precioTexto() {
        return MONEDA + this.precio.toFixed(2);
    }
}


/* ===== 2. ALMACENAMIENTO ===== */

// Tema: try/catch, arreglos unidimensionales, split y forEach | Funcionalidad: leer la lista guardada
// (localStorage permite recordar la lista al cambiar de página)
function leerFavoritos() {
    let lista = [];
    try {
        let texto = localStorage.getItem(CLAVE_ALMACEN);

        if (texto !== null && texto !== "") {
            let filas = texto.split(SEPARADOR_FILA);

            filas.forEach(function (fila) {
                let c = fila.split(SEPARADOR_CAMPO);
                lista.push(new Favorito(c[0], c[1], parseFloat(c[2]), c[3], c[4]));
            });
        }
    } catch (error) {
        console.log("No se pudo leer la lista de favoritos: " + error);
    }
    return lista;
}

// Tema: try/catch, forEach y join | Funcionalidad: guardar la lista (devuelve true o false)
function guardarFavoritos(lista) {
    let filas = [];
    lista.forEach(function (libro) {
        let campos = [libro.id, libro.titulo, libro.precio, libro.imagen, libro.enlace];
        filas.push(campos.join(SEPARADOR_CAMPO));
    });

    try {
        localStorage.setItem(CLAVE_ALMACEN, filas.join(SEPARADOR_FILA));
        return true;
    } catch (error) {
        console.log("No se pudo guardar: " + error);
        return false;
    }
}


/* ===== 3. FUNCIONES DE APOYO ===== */

// Tema: for e IF | Funcionalidad: buscar un libro por id en la lista
function buscarIndice(lista, id) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].id === id) {
            return i;
        }
    }
    return -1;
}

// Tema: Funciones y Booleano | Funcionalidad: saber si un libro ya es favorito
function esFavorito(id) {
    return buscarIndice(leerFavoritos(), id) !== -1;
}

// Tema: Cadenas de texto (replace, trim) y conversión a Numérico | Funcionalidad: "S/. 45,00" pasa a 45
function textoAPrecio(texto) {
    let limpio = texto.replace("S/.", "").replace("S/", "").trim().replace(",", ".");
    let numero = parseFloat(limpio);

    if (isNaN(numero)) {
        return 0;
    } else {
        return numero;
    }
}

// Tema: Objeto window y pila (pop) | Funcionalidad: nombre del archivo de la página actual
function paginaActual() {
    let partes = window.location.pathname.split("/");
    let archivo = partes.pop();
    if (archivo === "") {
        archivo = PAGINA_INICIO;
    }
    return archivo;
}

// Tema: Cadenas de texto | Funcionalidad: id del libro = título en minúsculas
function crearId(titulo) {
    return titulo.trim().toLowerCase();
}

// Tema: Arreglos y for | Funcionalidad: reunir las tarjetas de libros de la página
function obtenerTarjetas() {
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
function precioDeTarjeta(tarjeta) {
    let nuevo = tarjeta.getElementsByClassName("precio-nuevo");
    if (nuevo.length > 0) {
        return textoAPrecio(nuevo[0].innerHTML);
    }
    return textoAPrecio(tarjeta.getElementsByClassName("precio-libro")[0].innerHTML);
}

// Tema: DOM (parentElement, getAttribute) e IF | Funcionalidad: enlace al detalle del libro de una tarjeta
function enlaceDeTarjeta(tarjeta) {
    let enlace = tarjeta.parentElement.getAttribute("href");

    if (enlace === null) {
        let ver = tarjeta.getElementsByClassName("btn-ver-libro");
        if (ver.length > 0) {
            enlace = ver[0].getAttribute("href");
        }
    }
    if (enlace === null) {
        enlace = paginaActual();
    }
    return enlace;
}


/* ===== 4. AGREGAR / QUITAR ===== */

// Tema: IF – ELSE anidado y alert | Funcionalidad: agregar o quitar un favorito
function alternarFavorito(libro) {
    let lista = leerFavoritos();
    let posicion = buscarIndice(lista, libro.id);
    let quedoFavorito;

    if (posicion === -1) {
        if (lista.length >= LIMITE_FAVORITOS) {
            alert("Tu lista de favoritos está llena (máximo " + LIMITE_FAVORITOS + " libros). Quita alguno para agregar otro.");
            quedoFavorito = false;
        } else {
            lista.push(libro);
            quedoFavorito = true;
        }
    } else {
        lista.splice(posicion, 1);
        quedoFavorito = false;
    }

    guardarFavoritos(lista);
    actualizarContador();
    return quedoFavorito;
}


/* ===== 5. CONTADOR DEL ENCABEZADO ===== */

// Tema: DOM (getElementById, innerHTML, style, setAttribute) e IF – ELSE IF – ELSE | Funcionalidad: globo con la cantidad de favoritos
function actualizarContador() {
    let globo = document.getElementById("contadorFavoritos");
    if (globo === null) {
        return;
    }

    let cantidad = leerFavoritos().length;
    let texto;

    if (cantidad === 0) {
        texto = "";
        globo.style.display = "none";
    } else if (cantidad > MAXIMO_EN_CONTADOR) {
        texto = MAXIMO_EN_CONTADOR + "+";
        globo.style.display = "flex";
    } else {
        texto = cantidad;
        globo.style.display = "flex";
    }
    globo.innerHTML = texto;

    let enlace = globo.parentElement;
    enlace.setAttribute("title", "Mis favoritos (" + cantidad + ")");
}


/* ===== 6. BOTÓN "FAVORITO" DE LAS PÁGINAS DE DETALLE ===== */

// Tema: Navegación (firstElementChild, nextElementSibling), setAttribute/removeAttribute e IF – ELSE | Funcionalidad: pintar el botón según el estado
function pintarBotonDetalle(boton, activo) {
    let icono = boton.firstElementChild;
    let texto = icono.nextElementSibling;

    if (activo) {
        icono.setAttribute("src", ICONO_LLENO);
        texto.innerHTML = "En favoritos";
        boton.setAttribute("data-favorito", "si");
    } else {
        icono.setAttribute("src", ICONO_VACIO);
        texto.innerHTML = "Favorito";
        boton.removeAttribute("data-favorito");
    }
}

// Tema: DOM (getElementsByClassName, getAttribute) y evento onclick | Funcionalidad: botón Favorito del detalle
function iniciarBotonDetalle() {
    let boton = document.getElementById("btnFavorito");
    if (boton === null) {
        return;
    }

    let titulo = document.getElementsByClassName("titulo")[0].innerHTML;
    let precio = textoAPrecio(document.getElementsByClassName("precio")[0].innerHTML);
    let imagen = document.getElementsByClassName("imagen-portada")[0].getAttribute("src");

    let libro = new Favorito(crearId(titulo), titulo, precio, imagen, paginaActual());

    pintarBotonDetalle(boton, esFavorito(libro.id));

    boton.onclick = function () {
        let activo = alternarFavorito(libro);
        pintarBotonDetalle(boton, activo);
    };
}


/* ===== 7. CORAZÓN EN LAS TARJETAS DE LIBROS ===== */

// Tema: IF – ELSE y atributos | Funcionalidad: pintar el corazón de una tarjeta
function pintarCorazonTarjeta(boton, activo) {
    if (activo) {
        boton.innerHTML = CORAZON_LLENO;
        boton.setAttribute("data-favorito", "si");
        boton.setAttribute("title", "Quitar de favoritos");
    } else {
        boton.innerHTML = CORAZON_VACIO;
        boton.removeAttribute("data-favorito");
        boton.setAttribute("title", "Agregar a favoritos");
    }
}

// Tema: for, DOM (createElement, appendChild), hasAttribute/setAttribute y onclick | Funcionalidad: agregar el corazón a cada tarjeta
function iniciarTarjetas() {
    let tarjetas = obtenerTarjetas();

    for (let i = 0; i < tarjetas.length; i++) {
        let tarjeta = tarjetas[i];

        if (tarjeta.hasAttribute("data-fav-listo")) {
            continue;
        }
        tarjeta.setAttribute("data-fav-listo", "si");

        let titulo = tarjeta.getElementsByClassName("titulo-libro")[0].innerHTML;
        let precio = precioDeTarjeta(tarjeta);
        let imagen = tarjeta.getElementsByTagName("img")[0].getAttribute("src");
        let enlace = enlaceDeTarjeta(tarjeta);

        let libro = new Favorito(crearId(titulo), titulo, precio, imagen, enlace);

        let boton = document.createElement("button");
        boton.setAttribute("type", "button");
        boton.setAttribute("class", "btn-fav-tarjeta");
        boton.setAttribute("data-id", libro.id);
        tarjeta.appendChild(boton);
        pintarCorazonTarjeta(boton, esFavorito(libro.id));

        boton.onclick = function (evento) {
            evento.preventDefault();
            evento.stopPropagation();
            let activo = alternarFavorito(libro);
            pintarCorazonTarjeta(boton, activo);
        };
    }
}


/* ===== 8. SINCRONIZAR (botón "Atrás" del navegador) ===== */

// Tema: for y getAttribute | Funcionalidad: volver a pintar los corazones con la lista guardada
function sincronizarCorazones() {
    actualizarContador();

    let detalle = document.getElementById("btnFavorito");
    if (detalle !== null) {
        let titulo = document.getElementsByClassName("titulo")[0].innerHTML;
        pintarBotonDetalle(detalle, esFavorito(crearId(titulo)));
    }

    let botones = document.getElementsByClassName("btn-fav-tarjeta");
    for (let i = 0; i < botones.length; i++) {
        pintarCorazonTarjeta(botones[i], esFavorito(botones[i].getAttribute("data-id")));
    }
}


/* ===== 9. PÁGINA "MIS FAVORITOS" ===== */

// Tema: for anidado, IF, typeof y operadores de comparación | Funcionalidad: ordenar la lista por método burbuja
function ordenarBurbuja(arreglo, campo, ascendente) {
    let n = arreglo.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            let a = arreglo[j][campo];
            let b = arreglo[j + 1][campo];

            if (typeof a === "string") {
                a = a.toLowerCase();
                b = b.toLowerCase();
            }

            let intercambiar;
            if (ascendente) {
                intercambiar = a > b;
            } else {
                intercambiar = a < b;
            }

            if (intercambiar) {
                let auxiliar = arreglo[j];
                arreglo[j] = arreglo[j + 1];
                arreglo[j + 1] = auxiliar;
            }
        }
    }
}

// Tema: Arreglo bidimensional, operadores matemáticos (+=, /, ++) y for con IF | Funcionalidad: calcular el resumen de la lista
function calcularResumen(lista) {
    let cantidad = 0;
    let total = 0;
    let masBarato = null;
    let masCaro = null;

    for (let i = 0; i < lista.length; i++) {
        cantidad++;
        total += lista[i].precio;

        if (masBarato === null || lista[i].precio < masBarato.precio) {
            masBarato = lista[i];
        }
        if (masCaro === null || lista[i].precio > masCaro.precio) {
            masCaro = lista[i];
        }
    }

    let promedio;
    if (cantidad > 0) {
        promedio = total / cantidad;
    } else {
        promedio = 0;
    }

    let nombreBarato = "—";
    let nombreCaro = "—";
    if (masBarato !== null) {
        nombreBarato = masBarato.titulo;
        nombreCaro = masCaro.titulo;
    }

    let resumen = [
        ["Libros guardados", cantidad],
        ["Valor total", MONEDA + total.toFixed(2)],
        ["Precio promedio", MONEDA + promedio.toFixed(2)],
        ["Más económico", nombreBarato],
        ["Más caro", nombreCaro]
    ];
    return resumen;
}

// Tema: Arreglo bidimensional (filas y columnas) | Funcionalidad: dibujar el resumen
function mostrarResumen(lista) {
    let resumen = calcularResumen(lista);
    let html = "";

    for (let i = 0; i < resumen.length; i++) {
        html += '<div class="fav-dato">';
        for (let j = 0; j < resumen[i].length; j++) {
            if (j === 0) {
                html += '<span class="fav-dato-nombre">' + resumen[i][j] + '</span>';
            } else {
                html += '<span class="fav-dato-valor">' + resumen[i][j] + '</span>';
            }
        }
        html += '</div>';
    }
    document.getElementById("datosResumen").innerHTML = html;
}

// Tema: while, cadenas de texto y DOM (innerHTML) | Funcionalidad: dibujar la tabla de favoritos
function mostrarTabla(lista) {
    let html = "";
    let i = 0;

    while (i < lista.length) {
        let libro = lista[i];
        html += '<tr>';
        html += '<td class="fav-celda-libro">';
        html += '<img class="fav-portada" src="' + libro.imagen + '" alt="Portada de ' + libro.titulo + '">';
        html += '<a class="fav-nombre" href="' + libro.enlace + '">' + libro.titulo + '</a>';
        html += '</td>';
        html += '<td class="fav-celda-precio">' + libro.precioTexto() + '</td>';
        html += '<td class="fav-celda-accion">';
        html += '<a class="fav-btn fav-btn-ver" href="' + libro.enlace + '">Ver libro</a>';
        html += '<button type="button" class="fav-btn fav-btn-quitar" data-id="' + libro.id + '">Quitar</button>';
        html += '</td>';
        html += '</tr>';
        i++;
    }
    document.getElementById("cuerpoFavoritos").innerHTML = html;

    let botones = document.getElementsByClassName("fav-btn-quitar");
    for (let k = 0; k < botones.length; k++) {
        botones[k].onclick = function () {
            quitarPorId(this.getAttribute("data-id"));
        };
    }
}

// Tema: Arreglos (splice) y funciones | Funcionalidad: quitar un libro de la lista
function quitarPorId(id) {
    let lista = leerFavoritos();
    let posicion = buscarIndice(lista, id);
    if (posicion !== -1) {
        lista.splice(posicion, 1);
        guardarFavoritos(lista);
    }
    actualizarContador();
    mostrarFavoritos();
}

// Tema: SWITCH – CASE, IF – ELSE IF – ELSE, forEach y DOM (style.display) | Funcionalidad: ordenar, filtrar y dibujar la lista
function mostrarFavoritos() {
    let todos = leerFavoritos();
    let criterio = document.getElementById("ordenFavoritos").value;

    switch (criterio) {
        case "precio-menor":
            ordenarBurbuja(todos, "precio", true);
            break;
        case "precio-mayor":
            ordenarBurbuja(todos, "precio", false);
            break;
        case "titulo":
            ordenarBurbuja(todos, "titulo", true);
            break;
        default:
            break;
    }

    let visibles = [];
    todos.forEach(function (libro) {
        if (!hayFiltroActivo || libro.precio <= precioMaximo) {
            visibles.push(libro);
        }
    });

    let textoEstado = document.getElementById("textoEstado");
    let zonaTabla = document.getElementById("zonaTabla");
    let zonaVacia = document.getElementById("zonaVacia");
    let barra = document.getElementById("barraFavoritos");

    if (todos.length === 0) {
        zonaTabla.style.display = "none";
        zonaVacia.style.display = "block";
        barra.style.display = "none";
        textoEstado.innerHTML = "Aún no guardaste ningún libro.";
    } else if (visibles.length === 0) {
        zonaTabla.style.display = "none";
        zonaVacia.style.display = "none";
        barra.style.display = "flex";
        textoEstado.innerHTML = "Ningún libro cuesta " + MONEDA + precioMaximo.toFixed(2) + " o menos. Quita el filtro para ver tu lista completa.";
    } else {
        zonaTabla.style.display = "block";
        zonaVacia.style.display = "none";
        barra.style.display = "flex";
        textoEstado.innerHTML = "Mostrando " + visibles.length + " de " + todos.length + " libros guardados.";
        mostrarTabla(visibles);
    }

    mostrarResumen(todos);

    let botonQuitar = document.getElementById("btnQuitarFiltro");
    if (hayFiltroActivo) {
        botonQuitar.style.display = "inline-block";
    } else {
        botonQuitar.style.display = "none";
    }
}

// Tema: prompt, while y operadores lógicos (&&, ||) | Funcionalidad: filtrar favoritos por precio máximo
function filtrarPorPrecio() {
    let entrada = prompt("Mostrar solo libros que cuesten hasta (S/):", "50");

    while (entrada !== null && (isNaN(parseFloat(entrada)) || parseFloat(entrada) <= 0)) {
        entrada = prompt("Dato no válido. Escribe un número mayor que 0 (ejemplo: 45.50):");
    }

    if (entrada === null) {
        return;
    }

    precioMaximo = parseFloat(entrada);
    hayFiltroActivo = true;
    mostrarFavoritos();
}

// Tema: Variables y Booleano | Funcionalidad: quitar el filtro por precio
function quitarFiltro() {
    hayFiltroActivo = false;
    precioMaximo = 0;
    mostrarFavoritos();
}

// Tema: confirm y alert | Funcionalidad: vaciar toda la lista de favoritos
function vaciarFavoritos() {
    let cantidad = leerFavoritos().length;
    if (cantidad === 0) {
        alert("Tu lista ya está vacía.");
        return;
    }

    let acepto = confirm("¿Seguro que quieres quitar los " + cantidad + " libros de tus favoritos?");
    if (acepto) {
        guardarFavoritos([]);
        quitarFiltro();
        actualizarContador();
    }
}

// Tema: DOM (getElementById, onchange, onclick) | Funcionalidad: conectar los controles de Mis favoritos
function iniciarPaginaFavoritos() {
    let selector = document.getElementById("ordenFavoritos");
    if (selector === null) {
        return;
    }

    selector.onchange = mostrarFavoritos;
    document.getElementById("btnFiltrarPrecio").onclick = filtrarPorPrecio;
    document.getElementById("btnQuitarFiltro").onclick = quitarFiltro;
    document.getElementById("btnVaciar").onclick = vaciarFavoritos;

    mostrarFavoritos();
}


/* ===== 10. INICIO ===== */

// Tema: Funciones (llamado de funciones) | Funcionalidad: arrancar el módulo al cargar la página
function iniciarFavoritos() {
    actualizarContador();
    iniciarBotonDetalle();
    iniciarTarjetas();
    iniciarPaginaFavoritos();
}

iniciarFavoritos();

// Tema: Objeto window (pageshow) | Funcionalidad: actualizar al volver con el botón Atrás
window.addEventListener("pageshow", function () {
    sincronizarCorazones();
    if (document.getElementById("ordenFavoritos") !== null) {
        mostrarFavoritos();
    }
});
