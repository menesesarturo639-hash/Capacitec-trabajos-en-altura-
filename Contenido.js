// --- VARIABLES GLOBALES ---
let alumno = { nombre: "", ciudad: "", estado: "" };

// --- 1. LOGIN ---
function verificarLogin() {
    const usr = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("login-error");

    if (usr === "Alumno_Educem1" && pass === "Capacitec03") {
        document.getElementById("login-section").classList.remove("active");
        document.getElementById("login-section").classList.add("hidden");
        document.getElementById("onboarding-section").classList.remove("hidden");
        document.getElementById("onboarding-section").classList.add("active");
    } else {
        errorMsg.innerText = "Credenciales incorrectas. Verifica tu acceso.";
    }
}

// --- 2. ONBOARDING ---
function guardarDatosUsuario() {
    alumno.nombre = document.getElementById("fullname").value.trim();
    alumno.ciudad = document.getElementById("city").value.trim();
    alumno.estado = document.getElementById("state").value.trim();

    if (!alumno.nombre || !alumno.ciudad || !alumno.estado) {
        alert("Por favor, llena todos los campos para tu diploma.");
        return;
    }

    document.getElementById("display-name").innerText = alumno.nombre;
    document.getElementById("onboarding-section").classList.remove("active");
    document.getElementById("onboarding-section").classList.add("hidden");
    document.getElementById("main-menu").classList.remove("hidden");
    document.getElementById("main-menu").classList.add("active");
}

// --- NAVEGACIÓN ---
function volverAlMenu() {
    document.getElementById("module-section").classList.add("hidden");
    document.getElementById("final-exam-section").classList.add("hidden");
    document.getElementById("main-menu").classList.remove("hidden");
}

// --- 3. BASE DE DATOS DE CONTENIDOS (CON MULTIMEDIA REAL INTEGRADA) ---
const modulosData = {
    1: {
        titulo: "Módulo 1: Marco Legal y Normativo Aplicable",
        html: `
            <h3>Introducción y Normativa (STPS)</h3>
            <p>La seguridad no es un trámite, es ingeniería aplicada. En México, los trabajos en altura se rigen estrictamente por la <strong>NOM-009-STPS-2011</strong>.</p>
            <table>
                <tr><th>Norma</th><th>Aplicación en Campo</th></tr>
                <tr><td>NOM-009-STPS-2011</td><td>Condiciones de seguridad en altura (obligatorio a partir de 1.80m).</td></tr>
                <tr><td>NOM-017-STPS-2008</td><td>Selección, uso y manejo de EPP.</td></tr>
                <tr><td>OSHA / ANSI (Intl)</td><td>Estándares de certificación de los equipos (ej. conectores de 3,600 lb).</td></tr>
            </table>
            <div style="background:#fff3cd; padding:15px; border-left:5px solid #ff5f1f; margin: 15px 0;">
                <strong>⚠️ Vicio Común de Campo:</strong> "Es responsabilidad del patrón cuidarme". <br>
                <strong>Realidad Legal:</strong> El trabajador tiene la obligación (NOM-009) de revisar su equipo antes de cada uso y negarse a operar si el equipo está dañado.
            </div>
            <div style="text-align:center; margin:20px 0;">
                <img src="[attachment_1](attachment)" alt="NOM-009 STPS Trabajos en Altura" style="max-width:100%; height:auto; border-radius:8px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
                <p style="font-size: 0.8em; color: #666;">Representación gráfica de normatividad en trabajos en altura.</p>
            </div>
        `,
        preguntas: [
            { q: "Según la NOM-009-STPS, ¿a partir de qué altura se considera trabajo en altura?", options: ["1.50 metros", "1.80 metros", "2.00 metros", "3.00 metros"], ans: 1 },
            { q: "¿Qué norma rige la selección y uso del Equipo de Protección Personal (EPP)?", options: ["NOM-009", "NOM-030", "NOM-017", "NOM-001"], ans: 2 },
            { q: "Si sufres un accidente por no usar el arnés que la empresa te proporcionó, la responsabilidad es:", options: ["Del supervisor", "Del trabajador por omisión a la norma", "De la empresa", "Del fabricante"], ans: 1 },
            { q: "¿Qué normativa internacional certifica la resistencia de los conectores del EPP?", options: ["ISO 9001", "ANSI / OSHA", "STPS", "SEMARNAT"], ans: 1 },
            { q: "La NOM-030 trata sobre:", options: ["Servicios preventivos de seguridad", "Andamios", "Excavaciones", "Incendios"], ans: 0 }
        ]
    },
    2: {
        titulo: "Módulo 2: Identificación y Evaluación de Riesgos",
        html: `
            <h3>Análisis de Seguridad en el Trabajo (AST)</h3>
            <p>El peor error en altura es el exceso de confianza. La identificación de riesgos debe ser sistemática mediante un AST antes de iniciar cualquier labor.</p>
            <ul>
                <li><strong>Efecto Péndulo:</strong> Ocurre cuando te anclas lejos de tu vertical. Si caes, oscilarás golpeando estructuras laterales.</li>
                <li><strong>Clima:</strong> Ráfagas de viento mayores a 40km/h exigen detener labores inmediatamente.</li>
            </ul>
            <div style="text-align:center; margin:20px 0;">
                <h4>Demostración del Efecto Péndulo en Caídas</h4>
                <iframe width="100%" height="400" src="https://www.youtube.com/embed/ltHg9g6osiQ" title="Caídas en Altura: El efecto Péndulo" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius:8px; box-shadow:0 4px 8px rgba(0,0,0,0.1);"></iframe>
            </div>
        `,
        preguntas: [
            { q: "¿Qué es el 'Efecto Péndulo' en una caída?", options: ["Un nudo", "Oscilación por anclaje fuera de la vertical", "El balanceo del andamio", "Caída libre recta"], ans: 1 },
            { q: "¿Cuál es el propósito principal de un AST?", options: ["Cobrar horas", "Identificar peligros y establecer controles previos", "Sustituir el permiso", "Asistencia"], ans: 1 },
            { q: "Si el viento supera los 40km/h en la obra, se debe:", options: ["Ponerse doble eslinga", "Trabajar más rápido", "Suspender de inmediato los trabajos", "Anclarse a un compañero"], ans: 2 },
            { q: "En la evaluación de riesgos, ¿qué factor suele subestimarse?", options: ["El clima", "El peso de la herramienta", "La distancia de caída libre (Clearance)", "El sol"], ans: 2 },
            { q: "Al inspeccionar una ruta de acceso, lo primordial es verificar:", options: ["La sombra", "Estabilidad, limpieza y puntos de anclaje", "Que sea rápida", "Señalización vial"], ans: 1 }
        ]
    },
    3: {
        titulo: "Módulo 3: Equipos de Protección Personal (EPP)",
        html: `
            <h3>El Arnés y su Uso Correcto</h3>
            <p>Un arnés mal puesto es una trampa mortal. La inspección física diaria es obligatoria. Busca quemaduras, hilos rotos o desgaste por químicos.</p>
            <div style="background:#fff3cd; padding:15px; border-left:5px solid #ff5f1f; margin: 15px 0;">
                <strong>⚠️ Vicio Común de Campo:</strong> "El arnés me aprieta, me lo aflojo de las piernas". <br>
                <strong>Consecuencia:</strong> Al caer, la fuerza de impacto desgarrará el área inguinal causando daños irreversibles.
            </div>
            <div style="text-align:center; margin:20px 0;">
                <img src="[attachment_2](attachment)" alt="Consecuencias del arnés mal ajustado" style="max-width:100%; height:auto; border-radius:8px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
                <p style="font-size: 0.8em; color: #666;">El ajuste correcto de las correas salva vidas.</p>
            </div>
        `,
        preguntas: [
            { q: "¿Qué consecuencia grave tiene usar las correas de las piernas muy flojas?", options: ["Incomodidad", "Daños inguinales severos en caso de caída", "Desgaste del equipo", "Multa"], ans: 1 },
            { q: "Si encuentras una costura rota en tu arnés, debes:", options: ["Coserla", "Ponerle cinta", "Inutilizar el equipo y reportarlo", "Usarlo para trabajos rápidos"], ans: 2 },
            { q: "Parte del arnés diseñada para detener la caída (anclaje principal):", options: ["Argolla 'D' Dorsal (espalda)", "Argollas laterales", "Argolla esternal", "Hebillas"], ans: 0 },
            { q: "¿Qué elemento absorbe la fuerza de impacto de una caída?", options: ["La cuerda", "El absorbedor de impacto en la eslinga", "El casco", "El mosquetón"], ans: 1 },
            { q: "La vida útil de un arnés sintético depende principalmente de:", options: ["Fecha de caducidad impresa", "Condiciones de uso e inspección diaria", "La marca", "El peso del usuario"], ans: 1 }
        ]
    },
    4: {
        titulo: "Módulo 4: Sistemas de Protección y Prevención",
        html: `
            <h3>Líneas de Vida y Cálculo de Clearance</h3>
            <p>Estar "amarrado" no sirve si la cuerda es más larga que la distancia al suelo. Todo sistema anticaídas requiere calcular la <strong>Distancia de Caída Libre (Clearance)</strong>.</p>
            <table>
                <tr><th>Componente del Sistema</th><th>Distancia Estimada</th></tr>
                <tr><td>Longitud de la eslinga</td><td>1.80 m</td></tr>
                <tr><td>Apertura máxima del absorbedor</td><td>1.10 m</td></tr>
                <tr><td>Estatura del trabajador</td><td>1.80 m</td></tr>
                <tr><td>Margen de seguridad</td><td>0.90 m</td></tr>
                <tr style="background:#ffcccb;"><td><strong>Distancia Total Mínima Requerida</strong></td><td><strong>5.60 m</strong></td></tr>
            </table>
            <div style="text-align:center; margin:20px 0;">
                <img src="[attachment_3](attachment)" alt="Cálculo de Distancia de Caída Libre (Clearance)" style="max-width:100%; height:auto; border-radius:8px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
                <p style="font-size: 0.8em; color: #666;">Diagrama de los componentes que integran el Clearance.</p>
            </div>
        `,
        preguntas: [
            { q: "¿Qué dispositivo se bloquea por inercia en caso de caída (tipo cinturón de seguridad)?", options: ["Eslinga simple", "Dispositivo anticaídas retráctil (SRD)", "Línea de vida", "Cuerda estática"], ans: 1 },
            { q: "Si te anclas a 3 metros del suelo con eslinga de 1.8m + absorbedor, al caer:", options: ["Quedas colgando a salvo", "Golpearás el suelo antes de que el sistema te detenga", "No se abre el absorbedor", "Rompes la cuerda"], ans: 1 },
            { q: "Un sistema de restricción sirve para:", options: ["Detener caída", "Evitar que el trabajador llegue al borde de riesgo", "Subir materiales", "Bajar heridos"], ans: 1 },
            { q: "¿Resistencia mínima que debe tener un punto de anclaje certificado por persona?", options: ["1,000 lbs", "2,500 lbs", "5,000 lbs (2,268 kg)", "10,000 lbs"], ans: 2 },
            { q: "Las redes de seguridad deben instalarse lo más cerca posible, sin exceder de:", options: ["2 metros", "5 metros", "9 metros máximo", "15 metros"], ans: 2 }
        ]
    },
    5: {
        titulo: "Módulo 5: Procedimientos Seguros de Trabajo",
        html: `
            <h3>Andamios y Escaleras (NOM-009)</h3>
            <p>Las escaleras portátiles son para tránsito, no plataformas de trabajo prolongado. Todo andamio debe estar nivelado y contar con barandales y rodapiés.</p>
            <div style="background:#fff3cd; padding:15px; border-left:5px solid #ff5f1f; margin: 15px 0;">
                <strong>⚠️ Regla de Oro en Andamios Móviles:</strong><br>
                Queda estrictamente prohibido desplazar o mover un andamio rodante si hay personal, herramientas o materiales sueltos sobre él.
            </div>
            <div style="text-align:center; margin:20px 0;">
                <img src="[attachment_0](attachment)" alt="Andamio con Etiqueta Verde de Seguridad" style="max-width:100%; height:auto; border-radius:8px; box-shadow:0 4px 8px rgba(0,0,0,0.1);">
                <p style="font-size: 0.8em; color: #666;">Identificación de andamios liberados y seguros para operar.</p>
            </div>
        `,
        preguntas: [
            { q: "¿Qué proporción de inclinación debe tener una escalera de extensión apoyada?", options: ["1:1", "1:4 (1 metro separada por cada 4 de altura)", "Totalmente vertical", "45 grados"], ans: 1 },
            { q: "Para acceder a un techo, los rieles de la escalera deben sobrepasar el borde por:", options: ["30 cm", "50 cm", "90 cm (3 pies)", "No es necesario"], ans: 2 },
            { q: "¿Qué indica una etiqueta VERDE en un andamio?", options: ["En construcción", "Desarmado", "100% operativo y seguro para uso", "Solo carga"], ans: 2 },
            { q: "Práctica estrictamente prohibida en andamios móviles:", options: ["Usar frenos", "Poner rodapiés", "Desplazarlo con trabajadores sobre él", "Armarlo a plomo"], ans: 2 },
            { q: "El rodapié en una plataforma sirve para:", options: ["No resbalar", "Evitar caída de herramientas a niveles inferiores", "Sujetar la red", "Estética"], ans: 1 }
        ]
    },
    6: {
        titulo: "Módulo 6: Plan de Rescate y Atención a Emergencias",
        html: `
            <h3>Trauma por Suspensión (Síndrome del Arnés)</h3>
            <p>Si un trabajador cae y queda colgando inconsciente, las correas actuarán como torniquetes. La sangre se estanca en las piernas. <strong>La muerte puede ocurrir en menos de 15 minutos.</strong></p>
            <ul>
                <li><strong>Auto-rescate:</strong> Uso de cintas anti-trauma para pararse y aliviar la presión en las ingles.</li>
                <li><strong>Rescate asistido:</strong> Ejecutar el plan de rescate en sitio. NUNCA esperar pasivamente a los bomberos.</li>
            </ul>
            <div style="text-align:center; margin:20px 0;">
                <h4>Uso de Dispositivos Anti-Trauma en Suspensión</h4>
                <iframe width="100%" height="400" src="https://www.youtube.com/embed/0rv1nO1mqwc" title="Instrucciones de dispositivo de Seguridad Relief Step" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius:8px; box-shadow:0 4px 8px rgba(0,0,0,0.1);"></iframe>
            </div>
        `,
        preguntas: [
            { q: "¿Qué es el Trauma por Suspensión?", options: ["Susto post-caída", "Acumulación letal de sangre en piernas al estar suspendido inerte", "Raspones", "Vértigo"], ans: 1 },
            { q: "Tiempo aproximado en que el Trauma por Suspensión puede ser fatal:", options: ["1 a 2 horas", "10 a 15 minutos", "3 a 4 horas", "Medio día"], ans: 1 },
            { q: "¿Para qué sirven las cintas anti-trauma (relief steps)?", options: ["Subir herramientas", "Anclarse", "Pararse sobre ellas para aliviar la presión en las ingles", "Ajustar el casco"], ans: 2 },
            { q: "En un rescate por caída, el objetivo del equipo en sitio es:", options: ["Tomar fotos", "Esperar a bomberos", "Bajar a la víctima lo más rápido y seguro posible", "Gritarle"], ans: 2 },
            { q: "Posición correcta para un trabajador rescatado tras suspensión prolongada:", options: ["Sentado en 'W' (piernas al pecho) para evitar retorno brusco de sangre", "Acostado estirado", "De pie", "Boca abajo"], ans: 0 }
        ]
    }
};

// --- EXAMEN FINAL (20 PREGUNTAS) ---
const examenFinalData = [
    { q: "1. Según la NOM-009, ¿a partir de qué altura es obligatorio el sistema de protección?", options: ["1.50m", "1.80m", "2.00m"], ans: 1 },
    { q: "2. La argolla diseñada para detener caídas libres es la:", options: ["Esternal", "Lateral", "Dorsal"], ans: 2 },
    { q: "3. ¿Qué fuerza mínima debe soportar un punto de anclaje por persona?", options: ["2,500 lbs", "5,000 lbs", "1,000 lbs"], ans: 1 },
    { q: "4. ¿Cuál es el principal riesgo de anclarse fuera de la vertical?", options: ["Efecto Péndulo", "Ruptura del arnés", "Se atora la cuerda"], ans: 0 },
    { q: "5. ¿Qué componente absorbe la energía en una caída?", options: ["El casco", "El absorbedor de impacto", "El mosquetón"], ans: 1 },
    { q: "6. El trauma por suspensión es mortal si se supera un tiempo de:", options: ["1 a 2 horas", "10 a 15 minutos", "45 minutos"], ans: 1 },
    { q: "7. Si el viento supera 40km/h se debe:", options: ["Trabajar amarrado doble", "Suspender trabajos", "Trabajar rápido"], ans: 1 },
    { q: "8. ¿Qué norma rige el uso y selección de EPP en México?", options: ["NOM-009", "NOM-017", "NOM-030"], ans: 1 },
    { q: "9. La función del rodapié en un andamio es:", options: ["Estética", "Evitar caída de objetos", "Sujetar cables"], ans: 1 },
    { q: "10. ¿Se puede mover un andamio con personal arriba?", options: ["Sí, si es lento", "Solo a nivel de piso", "Nunca, está prohibido"], ans: 2 },
    { q: "11. Las cintas anti-trauma sirven para:", options: ["Aliviar presión en ingles", "Subir escaleras", "Cargar herramienta"], ans: 0 },
    { q: "12. Separación requerida de una escalera por cada 4m de altura:", options: ["2m", "1m", "50cm"], ans: 1 },
    { q: "13. Las correas de las piernas muy flojas causan:", options: ["Comodidad", "Daño inguinal grave al caer", "Cansancio"], ans: 1 },
    { q: "14. La etiqueta verde en andamios significa:", options: ["En construcción", "Desarmado", "Seguro y operativo"], ans: 2 },
    { q: "15. ¿Quién es responsable de inspeccionar el arnés antes de usarlo?", options: ["El supervisor", "El trabajador que lo usa", "El de almacén"], ans: 1 },
    { q: "16. La longitud mínima que debe sobresalir una escalera en un techo es:", options: ["30cm", "90cm (3 pies)", "50cm"], ans: 1 },
    { q: "17. Si tu arnés tiene hilos rotos debes:", options: ["Coserlo", "Inutilizarlo y reportar", "Usarlo con cuidado"], ans: 1 },
    { q: "18. Un sistema de restricción sirve para:", options: ["Detener caída", "Evitar llegar al borde de riesgo", "Rescatar"], ans: 1 },
    { q: "19. Clearance se refiere a:", options: ["Limpieza del área", "Distancia de caída libre requerida", "Permiso de trabajo"], ans: 1 },
    { q: "20. En un rescate, la velocidad de respuesta es crítica por:", options: ["Cobro de seguros", "El riesgo de trauma por suspensión", "Terminar el turno"], ans: 1 }
];

// --- LÓGICA DE RENDERIZADO Y EVALUACIÓN ---
let moduloActual = 0;

function abrirModulo(num) {
    moduloActual = num;
    const mod = modulosData[num];
    document.getElementById("main-menu").classList.add("hidden");
    document.getElementById("module-section").classList.remove("hidden");
    
    let htmlContent = `<h2>${mod.titulo}</h2>${mod.html}`;
    htmlContent += `<div class="quiz-container"><h3>Evaluación de Comprensión (Módulo ${num})</h3>`;
    
    mod.preguntas.forEach((p, idx) => {
        htmlContent += `<div class="question-block"><p><strong>${idx + 1}. ${p.q}</strong></p>`;
        p.options.forEach((opt, oIdx) => {
            htmlContent += `<label><input type="radio" name="q${idx}" value="${oIdx}"> ${opt}</label><br>`;
        });
        htmlContent += `</div>`;
    });
    
    htmlContent += `<button onclick="evaluarModulo(${num})">VALIDAR RESPUESTAS</button>`;
    htmlContent += `<div id="mod-resultado"></div></div>`;
    document.getElementById("module-content").innerHTML = htmlContent;
}

function evaluarModulo(num) {
    const mod = modulosData[num];
    let score = 0;
    mod.preguntas.forEach((p, idx) => {
        const selected = document.querySelector(`input[name="q${idx}"]:checked`);
        if (selected && parseInt(selected.value) === p.ans) score++;
    });
    const resDiv = document.getElementById("mod-resultado");
    if (score === 5) {
        resDiv.innerHTML = "<p style='color:green; font-weight:bold; margin-top:15px;'>¡Módulo aprobado! 5/5 aciertos. Puedes volver al menú.</p>";
    } else {
        resDiv.innerHTML = `<p style='color:red; font-weight:bold; margin-top:15px;'>Obtuviste ${score}/5. Revisa la teoría, los gráficos y videos antes de avanzar.</p>`;
    }
}

function iniciarExamenFinal() {
    document.getElementById("main-menu").classList.add("hidden");
    document.getElementById("final-exam-section").classList.remove("hidden");
    
    let htmlContent = "";
    examenFinalData.forEach((p, idx) => {
        htmlContent += `<div class="question-block"><p><strong>${p.q}</strong></p>`;
        p.options.forEach((opt, oIdx) => {
            htmlContent += `<label><input type="radio" name="finalq${idx}" value="${oIdx}"> ${opt}</label><br>`;
        });
        htmlContent += `</div>`;
    });
    document.getElementById("final-questions-container").innerHTML = htmlContent;
}

function calificarExamenFinal() {
    let score = 0;
    examenFinalData.forEach((p, idx) => {
        const selected = document.querySelector(`input[name="finalq${idx}"]:checked`);
        if (selected && parseInt(selected.value) === p.ans) score++;
    });
    
    const resDiv = document.getElementById("final-results");
    const calificacion = (score / 20) * 10;
    
    if (calificacion >= 8) {
        resDiv.innerHTML = `
            <h2 style='color:green;'>¡APROBADO! Calificación: ${calificacion.toFixed(1)} (${score}/20)</h2>
            <p>Has demostrado competencia técnica y normativa.</p>
            <button onclick="generarDiploma()" style="background-color:#2E7D32; margin-top:15px;">DESCARGAR DIPLOMA (PDF)</button>`;
    } else {
        resDiv.innerHTML = `
            <h2 style='color:red;'>NO APROBADO. Calificación: ${calificacion.toFixed(1)} (${score}/20)</h2>
            <p>Necesitas mínimo 8.0 (16 aciertos). Regresa a los módulos, revisa las tablas y videos, y vuelve a intentarlo.</p>
            <button onclick="volverAlMenu()" style="margin-top:15px;">VOLVER AL MENÚ</button>`;
    }
}

// --- GENERADOR PDF ---
function generarDiploma() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("landscape");
    
    doc.setFillColor(44, 62, 80); 
    doc.rect(0, 0, 297, 210, "F");
    
    doc.setFillColor(255, 215, 0); 
    doc.rect(10, 10, 277, 190, "F");
    
    doc.setFillColor(255, 255, 255);
    doc.rect(15, 15, 267, 180, "F");
    
    doc.setTextColor(44, 62, 80);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("CERTIFICADO DE COMPETENCIA LABORAL", 148, 40, { align: "center" });
    
    doc.setFontSize(16);
    doc.setFont("helvetica", "normal");
    doc.text("Por haber acreditado satisfactoriamente el curso de:", 148, 60, { align: "center" });
    
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("PREVENCIÓN DE RIESGOS EN TRABAJOS EN ALTURA", 148, 80, { align: "center" });
    
    doc.setFontSize(16);
    doc.setFont("helvetica", "normal");
    doc.text("Otorgado a:", 148, 105, { align: "center" });
    
    doc.setFontSize(28);
    doc.setTextColor(211, 47, 47);
    doc.text(alumno.nombre.toUpperCase(), 148, 125, { align: "center" });
    
    doc.setFontSize(14);
    doc.setTextColor(44, 62, 80);
    const fecha = new Date().toLocaleDateString('es-MX');
    doc.text(`Emitido en: ${alumno.ciudad}, ${alumno.estado} a ${fecha}`, 148, 145, { align: "center" });
    
    doc.setFontSize(12);
    doc.text("Acreditación basada en NOM-009-STPS-2011", 148, 165, { align: "center" });
    
    doc.save(`Diploma_Alturas_${alumno.nombre.replace(/\s+/g, '_')}.pdf`);
}

