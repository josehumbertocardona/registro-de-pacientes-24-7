// Creamos un arreglo vacío para ir almacenando todos los nombres de los pacientes
let listaPacientes = [];

function registrarPacienteActual() {
    let resultado = document.getElementById("resultado");
    
    // 1. Obtener la hora actual del sistema para saber cuándo ingresó
    let ahora = new Date();
    let horaActual = ahora.getHours();
    let minutosActuales = ahora.getMinutes();
    
    // Formatear los minutos para que siempre muestren dos dígitos (ej: 05 en vez de 5)
    let minutosFormateados = minutosActuales < 10 ? "0" + minutosActuales : minutosActuales;
    let sufijo = horaActual < 12 ? "AM" : "PM";
    let horaVisual = horaActual === 0 ? 12 : (horaActual <= 12 ? horaActual : horaActual - 12);
    let horaExacta = `${horaVisual}:${minutosFormateados} ${sufijo}`;

    // 2. Solicitar el nombre del paciente mediante un prompt
    let nombrePaciente = prompt("Ingrese el nombre completo del paciente:");

    // Validar que el usuario no haya dejado el espacio en blanco o cancelado
    if (nombrePaciente === null || nombrePaciente.trim() === "") {
        alert("Registro cancelado. Debe ingresar un nombre válido.");
        return; // Detiene la función si no hay nombre
    }

    // 3. Guardar el nombre y su hora de entrada en nuestra lista global
    listaPacientes.push({ nombre: nombrePaciente, hora: horaExacta });

    // 4. CICLO PARA (FOR): Recorrer la lista para dibujar todos los pacientes en pantalla
    resultado.innerHTML = "<h3>📋 Registro de Pacientes Ingresados</h3>";
    
    for (let i = 0; i < listaPacientes.length; i++) {
        resultado.innerHTML += `<p>
            <span>👤 ${listaPacientes[i].nombre}</span> 
            <strong>[Ingreso: ${listaPacientes[i].hora}]</strong>
        </p>`;
    }

    // Mostrar el total de personas registradas en el turno
    resultado.innerHTML += `<h4>Total de ingresos: ${listaPacientes.length} pacientes</h4>`;
}