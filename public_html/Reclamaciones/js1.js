
// Tema: Constantes y DOM (querySelector) | Funcionalidad: tomar los campos del formulario de reclamos
const btnEnviar = document.querySelector("#btnEnviar");
const inputNombre = document.querySelector("#nombre");
const inputDoc = document.querySelector("#numeroDoc");
const inputEmail = document.querySelector("#email");
const inputTelefono = document.querySelector("#telefono");
const inputDireccion = document.querySelector("#direccion");
const inputDistrito = document.querySelector("#distrito");
const selectTipoReclamo = document.querySelector("#tipoReclamo");
const textDetalle = document.querySelector("#detalleReclamo");
const textPedido = document.querySelector("#pedidoConcreto");
const divResultado = document.querySelector("#resultadoEnvio");

// Tema: Eventos (click) | Funcionalidad: registrar el reclamo al presionar Enviar
btnEnviar.addEventListener("click", () => {
    
    // Tema: IF y operadores lógicos (||) | Funcionalidad: validar los campos obligatorios
    // Validar atributos 
    if (inputNombre.value.trim() === "" || inputDoc.value.trim() === "" || inputEmail.value.trim() === "" || textDetalle.value.trim() === "") {
        alert("Por favor, complete todos los campos obligatorios marcados con (*).");
        return;
    }

    // Tema: Operadores matemáticos (Math) y cadenas | Funcionalidad: generar el número de ticket
    // Generar número de ticket automático 
    const ticketZendesk = "TK-" + Math.floor(100000 + Math.random() * 900000);

    // Tema: DOM (style, innerHTML) | Funcionalidad: mostrar el resultado del reclamo
    divResultado.style.display = "block";
    divResultado.style.backgroundColor = "#e6f4ea";
    divResultado.style.border = "1px solid #166534";

    divResultado.innerHTML = `
        <h3 style="color: #166534; margin-top: 0;">¡Reclamo Registrado Correctamente!</h3>
        <p><strong>Ticket Zendesk:</strong> ${ticketZendesk}</p>
        <p><strong>Reclamante:</strong> ${inputNombre.value}</p>
        <p><strong>Tipo de Solicitud:</strong> ${selectTipoReclamo.value}</p>
        <p>Se ha enviado una copia de confirmación al correo: <em>${inputEmail.value}</em>.</p>
        <p style="font-size: 11px; color: #555;">Conserve su código de ticket para realizar seguimiento a su solicitud con el área de Servicio al Cliente (SAC).</p>
    `;

    // Tema: Atributos (setAttribute) | Funcionalidad: bloquear los campos después de enviar
    // (setAttribute) 
    inputNombre.setAttribute("readonly", true);
    inputDoc.setAttribute("readonly", true);
    inputEmail.setAttribute("readonly", true);
    inputTelefono.setAttribute("readonly", true);
    inputDireccion.setAttribute("readonly", true);
    inputDistrito.setAttribute("readonly", true);
    textDetalle.setAttribute("readonly", true);
    textPedido.setAttribute("readonly", true);


    btnEnviar.setAttribute("value", "Enviado con éxito");
    btnEnviar.style.backgroundColor = "#6c757d";
    btnEnviar.style.cursor = "not-allowed";
});

