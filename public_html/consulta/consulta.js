/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */



// Seleccionamos el contenedor del cuadro 
const bloque = document.getElementById('bloque-p10');

// El DIV de los párrafos es el segundo hijo del bloque (el 1ro es el <h3>)
const divParrafos = bloque.firstElementChild.nextElementSibling;

// Pintamos el DIV de ROJO (como en tu captura)
divParrafos.style.backgroundColor = '#fadbd8';

// Su ÚLTIMO hijo (<p>Tercer párrafo</p>) se pinta AMARILLO
const ultimoParrafo = divParrafos.lastElementChild;
ultimoParrafo.style.backgroundColor = '#fcf3cf';

// El hermano siguiente del DIV (<ol>) se pinta AZUL
const listaOrdenada = divParrafos.nextElementSibling;
listaOrdenada.style.backgroundColor = '#d6eaf8';
listaOrdenada.style.color = 'black'; // texto amarillo sobre azul (opcional)

 