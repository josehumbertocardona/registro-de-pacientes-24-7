// Creamos un arreglo con 24 posiciones (una para cada hora del día, de 0 a 23)
// Todas las horas inician con 0 pacientes
let pacientesPorHora = new Array(24).fill(0);

function registrarPacienteActual() {
    let resultado = document.getElementById("resultado");
    
    // 1. Obtener la hora exacta del reloj de la computadora (0 a 23)
    let ahora = new Date();
    let horaActual = ahora.getHours(); 

    // 2. Registrar el paciente directamente en la posición de la hora actual
    pacientesPorHora[horaActual]++;
    
    // Formatear la hora actual para el mensaje de confirmación
    let sufijoActual = horaActual < 12 ? "AM" : "PM";
    let horaVisualActual = horaActual === 0 ? 12 : (horaActual <= 12 ? horaActual : horaActual - 12);
    alert(`¡Paciente registrado con éxito a las ${horaVisualActual}:00 ${sufijoActual}!`);

    // 3. CICLO PARA (FOR): Recorre las 24 horas para redibujar el reporte completo
    let totalPacientes = 0;
    resultado.innerHTML = "<h3>Monitoreo de Urgencias - 24 Horas Continuas</h3>";

    for (let i = 0; i < pacientesPorHora.length; i++) {
        // Convertir el índice militar (0-23) a formato civil de 12 horas (AM/PM)
        let sufijo = i < 12 ? "AM" : "PM";
        let horaVisual = i === 0 ? 12 : (i <= 12 ? i : i - 12);

        totalPacientes += pacientesPorHora[i];
        
        // Renderizar la hora en pantalla
        resultado.innerHTML += `<p>Bloque ${horaVisual}:00 ${sufijo}: <strong>${pacientesPorHora[i]}</strong> pacientes.</p>`;
    }

    // Mostrar el gran total acumulado del día
    resultado.innerHTML += `<h4>Total General del Día: ${totalPacientes} pacientes</h4>`;
}