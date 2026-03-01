const classroomProfile = {
  board: "Arduino Uno",
  portHint: "COM3",
  sessionMinutes: 120,
  students: 40,
  internet: true,
  os: "Windows 11",
  confirmedComponents: ["uno_onboard_led", "usb_cable"],
  confirmedNoComponents: ["buzzer"],
  robotWork: true,
  pinMapKnown: false
};

const exercises = [
  {
    id: "N0-01",
    level: 0,
    objective: "Abrir IDE, seleccionar placa y compilar sketch mínimo.",
    prerequisites: [],
    componentsRequired: ["uno_onboard_led"],
    estimatedMin: 10,
    instructions: [
      "Abrí Arduino IDE 1.",
      "Tools > Board > Arduino Uno.",
      "Tools > Port > COM3 o el COM visible.",
      "Compilá este sketch base."
    ],
    starterCode: "void setup(){}\nvoid loop(){}",
    challenge: "Mostrale al profe el mensaje 'Done compiling'.",
    solution: "Si compila, objetivo cumplido.",
    commonErrors: ["Board incorrecta", "Puerto vacío", "Cable solo carga sin datos"],
    successCriteria: ["Compila sin error", "Board y Port configurados"]
  },
  {
    id: "N0-02",
    level: 0,
    objective: "Subir Blink en LED integrado.",
    prerequisites: ["N0-01"],
    componentsRequired: ["uno_onboard_led"],
    estimatedMin: 10,
    instructions: ["Pegá código", "Subí", "Observá LED integrado parpadear"],
    starterCode: "void setup(){pinMode(LED_BUILTIN, OUTPUT);}\nvoid loop(){digitalWrite(LED_BUILTIN,HIGH);delay(500);digitalWrite(LED_BUILTIN,LOW);delay(500);}",
    challenge: "Cambiá el ritmo a 200 ms.",
    solution: "Reemplazar 500 por 200.",
    commonErrors: ["No sube: revisar Port", "Sin parpadeo: subir de nuevo"],
    successCriteria: ["LED parpadea"]
  },
  {
    id: "N0-03", level: 0, objective: "Usar Serial Monitor.", prerequisites: ["N0-01"], componentsRequired: ["usb_cable"], estimatedMin: 10,
    instructions: ["Inicializá Serial", "Imprimí texto", "Abrí Serial Monitor a 9600"],
    starterCode: "void setup(){Serial.begin(9600);}\nvoid loop(){Serial.println(\"Hola 9no\");delay(1000);}",
    challenge: "Imprimí tu nombre.", solution: "Cambiar texto en println.", commonErrors: ["Baudios mal: poner 9600"], successCriteria: ["Texto visible cada segundo"]
  },
  {
    id: "N0-04", level: 0, objective: "Variables y conteo simple.", prerequisites: ["N0-03"], componentsRequired: ["usb_cable"], estimatedMin: 10,
    instructions: ["Creá variable contador", "Aumentala", "Mostrala por Serial"],
    starterCode: "int c=0;\nvoid setup(){Serial.begin(9600);}\nvoid loop(){c++;Serial.println(c);delay(1000);}",
    challenge: "Que cuente de 2 en 2.", solution: "c = c + 2;", commonErrors: ["Olvidar declarar variable"], successCriteria: ["Cuenta creciente"]
  },
  {
    id: "N0-05", level: 0, objective: "if básico con LED integrado.", prerequisites: ["N0-02"], componentsRequired: ["uno_onboard_led"], estimatedMin: 10,
    instructions: ["Usá una variable estado", "Con if prendé/apagá LED"],
    starterCode: "int estado=1;\nvoid setup(){pinMode(LED_BUILTIN,OUTPUT);}\nvoid loop(){if(estado==1){digitalWrite(LED_BUILTIN,HIGH);}else{digitalWrite(LED_BUILTIN,LOW);}delay(500);estado=1-estado;}",
    challenge: "Invertí la lógica.", solution: "Cambiar HIGH/LOW.", commonErrors: ["Falta punto y coma"], successCriteria: ["LED alterna usando if"]
  },
  {
    id: "N1-01", level: 1, objective: "Botón controla LED externo.", prerequisites: ["N0-05"], componentsRequired: ["push_button", "external_led", "resistor_220"], estimatedMin: 12,
    instructions: ["Armar circuito botón+LED", "Leer botón", "Prender LED"],
    starterCode: "// Requiere pines confirmados por docente\nconst int PIN_BTN = 2;\nconst int PIN_LED = 9;\nvoid setup(){pinMode(PIN_BTN, INPUT_PULLUP);pinMode(PIN_LED, OUTPUT);}\nvoid loop(){int b=digitalRead(PIN_BTN);digitalWrite(PIN_LED, b==LOW ? HIGH : LOW);}",
    challenge: "Que el LED quede prendido al soltar.", solution: "Agregar memoria de estado.", commonErrors: ["Pin no coincide", "Cableado invertido"], successCriteria: ["Botón afecta LED"]
  },
  {
    id: "N1-02", level: 1, objective: "Debounce simple por software.", prerequisites: ["N1-01"], componentsRequired: ["push_button", "external_led"], estimatedMin: 12,
    instructions: ["Detectar cambio", "Esperar 30ms", "Confirmar"],
    starterCode: "// Requiere botón externo\nconst int BTN=2; const int LED=9; bool estadoLed=false;\nvoid setup(){pinMode(BTN,INPUT_PULLUP); pinMode(LED,OUTPUT);}\nvoid loop(){if(digitalRead(BTN)==LOW){delay(30);if(digitalRead(BTN)==LOW){estadoLed=!estadoLed;digitalWrite(LED,estadoLed);while(digitalRead(BTN)==LOW){}}}",
    challenge: "Cambiar a doble clic.", solution: "Medir dos pulsaciones cercanas.", commonErrors: ["Repite muchas veces: falta while"], successCriteria: ["1 toque = 1 cambio"]
  },
  {
    id: "N1-03", level: 1, objective: "Entrada analógica con potenciómetro.", prerequisites: ["N0-03"], componentsRequired: ["potentiometer"], estimatedMin: 12,
    instructions: ["Leer A0", "Mostrar valor en Serial"],
    starterCode: "void setup(){Serial.begin(9600);}\nvoid loop(){int v=analogRead(A0);Serial.println(v);delay(200);}",
    challenge: "Mostrar rango Bajo/Medio/Alto.", solution: "if por rangos.", commonErrors: ["A0 sin cable"], successCriteria: ["Valores cambian al girar"]
  },
  {
    id: "N1-04", level: 1, objective: "Semáforo simple 3 LEDs.", prerequisites: ["N0-02"], componentsRequired: ["external_led", "resistor_220"], estimatedMin: 15,
    instructions: ["Armar 3 LEDs", "Secuencia rojo-amarillo-verde"],
    starterCode: "// Requiere 3 LEDs externos con pines confirmados",
    challenge: "Agregar parpadeo peatonal.", solution: "Loop extra con LED verde.", commonErrors: ["Polaridad LED"], successCriteria: ["Secuencia completa"]
  },
  {
    id: "N1-05", level: 1, objective: "Contador de pulsos.", prerequisites: ["N1-01"], componentsRequired: ["push_button"], estimatedMin: 12,
    instructions: ["Contar pulsaciones", "Mostrar por Serial"],
    starterCode: "// Requiere botón externo",
    challenge: "Reiniciar contador con pulsación larga.", solution: "if tiempo > 1000ms", commonErrors: ["Rebotes"], successCriteria: ["Cuenta estable"]
  },
  {
    id: "N2-01", level: 2, objective: "PWM con LED externo (fade).", prerequisites: ["N1-01"], componentsRequired: ["external_led", "pwm_pin"], estimatedMin: 12,
    instructions: ["Usar analogWrite en pin PWM"],
    starterCode: "// Requiere LED externo y pin PWM confirmado\nconst int LED=9;\nvoid setup(){pinMode(LED,OUTPUT);}\nvoid loop(){for(int i=0;i<=255;i++){analogWrite(LED,i);delay(5);}for(int i=255;i>=0;i--){analogWrite(LED,i);delay(5);}}",
    challenge: "Hacer fade más rápido.", solution: "delay(2)", commonErrors: ["Pin no PWM"], successCriteria: ["Brillo gradual"]
  },
  {
    id: "N2-02", level: 2, objective: "Parpadeo sin delay usando millis.", prerequisites: ["N0-02"], componentsRequired: ["uno_onboard_led"], estimatedMin: 15,
    instructions: ["Guardar tiempo actual", "Cambiar LED cada intervalo"],
    starterCode: "unsigned long previo=0; const long intervalo=500; bool on=false;\nvoid setup(){pinMode(LED_BUILTIN,OUTPUT);}\nvoid loop(){unsigned long ahora=millis(); if(ahora-previo>=intervalo){previo=ahora; on=!on; digitalWrite(LED_BUILTIN,on);}}",
    challenge: "Agregar contador serial paralelo.", solution: "Segundo temporizador con millis.", commonErrors: ["Usar int en vez de unsigned long"], successCriteria: ["LED parpadea sin delay"]
  },
  {
    id: "N2-03", level: 2, objective: "Dos tareas a la vez con millis.", prerequisites: ["N2-02"], componentsRequired: ["uno_onboard_led", "usb_cable"], estimatedMin: 15,
    instructions: ["LED cada 300ms", "Serial cada 1000ms"],
    starterCode: "// Basado en N2-02",
    challenge: "Cambiar tiempos sin romper concurrencia.", solution: "Dos variables de tiempo.", commonErrors: ["Reusar mismo temporizador"], successCriteria: ["Dos ritmos estables"]
  },
  {
    id: "N2-04", level: 2, objective: "Lectura analógica + PWM proporcional.", prerequisites: ["N1-03","N2-01"], componentsRequired: ["potentiometer", "external_led"], estimatedMin: 15,
    instructions: ["Mapear analogRead a 0-255", "Aplicar analogWrite"],
    starterCode: "// Requiere potenciómetro + LED",
    challenge: "Agregar zona muerta central.", solution: "if por rango", commonErrors: ["No map()"], successCriteria: ["Brillo sigue perilla"]
  },
  {
    id: "N2-05", level: 2, objective: "Tono alternativo (si hay buzzer).", prerequisites: ["N0-03"], componentsRequired: ["buzzer"], estimatedMin: 10,
    instructions: ["Ejercicio bloqueado por kit: no hay buzzer confirmado"],
    starterCode: "// no aplica",
    challenge: "N/A", solution: "N/A", commonErrors: ["Kit sin buzzer"], successCriteria: ["N/A"]
  },
  {
    id: "N3-01", level: 3, objective: "Mini proyecto: robot avanza y frena por tiempos.", prerequisites: ["N2-02"], componentsRequired: ["robot_chassis", "motor_driver"], estimatedMin: 20,
    instructions: ["Usar secuencia temporal", "Evitar delay largo"],
    starterCode: "// Requiere mapeo exacto de pines de driver de motor",
    challenge: "Agregar modo pausa segura.", solution: "Estado STOP", commonErrors: ["Pines de motor desconocidos"], successCriteria: ["Ejecuta secuencia segura"]
  },
  {
    id: "N3-02", level: 3, objective: "Mini proyecto: robot con botón de inicio/parada.", prerequisites: ["N1-02","N3-01"], componentsRequired: ["robot_chassis", "motor_driver", "push_button"], estimatedMin: 20,
    instructions: ["Botón cambia estado RUN/STOP"], starterCode: "// Requiere botón + driver", challenge: "LED de estado", solution: "agregar indicador", commonErrors: ["rebote botón"], successCriteria: ["Control estable"]
  },
  {
    id: "N3-03", level: 3, objective: "Mini proyecto: robot con patrón de movimiento.", prerequisites: ["N3-01"], componentsRequired: ["robot_chassis", "motor_driver"], estimatedMin: 20,
    instructions: ["Programar patrón: adelante-giro-atrás"], starterCode: "// Requiere driver", challenge: "Optimizar tiempos", solution: "tabla de estados", commonErrors: ["sin mapeo pines"], successCriteria: ["Patrón repetible"]
  },
  {
    id: "N3-04", level: 3, objective: "Mini proyecto: checkpoint serial del robot.", prerequisites: ["N3-01","N0-03"], componentsRequired: ["robot_chassis", "motor_driver", "usb_cable"], estimatedMin: 20,
    instructions: ["Reportar estado por Serial cada fase"], starterCode: "// Requiere robot mapeado", challenge: "Agregar contador de vueltas", solution: "incrementar por ciclo", commonErrors: ["sin monitor serial"], successCriteria: ["Estados visibles"]
  },
  {
    id: "N3-05", level: 3, objective: "Mini proyecto integrador adaptable.", prerequisites: ["N2-03"], componentsRequired: ["uno_onboard_led", "robot_chassis"], estimatedMin: 20,
    instructions: ["Combinar LED heartbeat + rutina robot"], starterCode: "// LED_BUILTIN + robot mapping", challenge: "modo rescate automático", solution: "si falla motor => solo LED", commonErrors: ["falta fallback"], successCriteria: ["Se mantiene funcionando aunque falle motor"]
  }
];

function componentAvailable(component) {
  return classroomProfile.confirmedComponents.includes(component) || component === "uno_onboard_led" || component === "usb_cable";
}

function isExerciseAvailable(exercise) {
  if (classroomProfile.confirmedNoComponents.some((c) => exercise.componentsRequired.includes(c))) {
    return false;
  }
  return exercise.componentsRequired.every((c) => componentAvailable(c) || c.startsWith("robot_") || c === "motor_driver" || c === "pwm_pin");
}

function generateSession(duration, targetLevel) {
  const blockSize = 12;
  const maxBlocks = Math.min(10, Math.max(6, Math.floor(duration / blockSize)));
  const session = [];
  const byLevel = (lvl) => exercises.filter((e) => e.level === lvl && isExerciseAvailable(e));
  let successfulBlocks = 0;

  let level = 0;
  while (session.length < maxBlocks) {
    const previousLength = session.length;
    const pool = byLevel(level).filter((e) => !session.find((s) => s.id === e.id));
    if (pool.length > 0) {
      session.push(pool[0]);
      successfulBlocks += 1;
    }
    if (successfulBlocks > 0 && successfulBlocks % 2 === 0 && level < targetLevel) level += 1;
    if (level > 3) break;
    if (pool.length === 0) {
      level = Math.max(0, level - 1);
      if (session.length > 0 && session.length % 3 === 0) {
        session.push({
          id: `RESET-${session.length}`,
          level,
          objective: "Bloque reset anti-frustración",
          estimatedMin: 8,
          instructions: ["Volvé al último ejercicio que sí funcionó.", "Guardá una captura/foto.", "Ayudá a un compañero por 2 minutos."],
          challenge: "Subí de nuevo el sketch estable.",
          solution: "Estado recuperado.",
          commonErrors: ["Perder tiempo en error complejo"],
          successCriteria: ["Volver a estado estable"]
        });
      }
    }
    if (session.length === previousLength && pool.length === 0) break;
    if (session.length > maxBlocks + 2) break;
  }
  return session.slice(0, maxBlocks);
}

let currentSession = [];
let currentIndex = 0;
let checkpoints = 0;
let diagnosticOk = false;

function renderBlock() {
  const container = document.getElementById("blockContent");
  const checkpointList = document.getElementById("checkpointList");
  if (currentSession.length === 0) {
    container.textContent = "Primero generá una sesión.";
    checkpointList.innerHTML = "";
    return;
  }
  const block = currentSession[currentIndex];
  container.innerHTML = `
    <h3>${block.id} · Nivel ${block.level}</h3>
    <p><strong>Objetivo:</strong> ${block.objective}</p>
    <p><strong>Tiempo:</strong> ${block.estimatedMin || 10} min</p>
    <p><strong>Pasos:</strong></p>
    <ol>${(block.instructions || []).map((i) => `<li>${i}</li>`).join("")}</ol>
    <p><strong>Código base:</strong></p>
    <pre>${block.starterCode || "N/A"}</pre>
    <p><strong>Reto corto:</strong> ${block.challenge || "N/A"}</p>
    <p><strong>Solución esperada:</strong> ${block.solution || "N/A"}</p>
    <p><strong>Errores comunes:</strong> ${(block.commonErrors || []).join(", ")}</p>
  `;

  checkpointList.innerHTML = (block.successCriteria || ["Resultado visible"])
    .map((c) => `<li><input type=\"checkbox\" /> ${c}</li>`)
    .join("");

  document.getElementById("summaryContent").innerHTML = `
    <p>Bloques: ${currentSession.length}</p>
    <p>Bloque actual: ${currentIndex + 1}</p>
    <p>Diagnóstico: ${diagnosticOk ? "OK" : "Pendiente"}</p>
  `;
}

document.getElementById("buildSession").addEventListener("click", () => {
  const duration = Number(document.getElementById("duration").value);
  const targetLevel = Number(document.getElementById("targetLevel").value);
  currentSession = generateSession(duration, targetLevel);
  currentIndex = 0;
  checkpoints = 0;
  document.getElementById("progress").textContent = "0%";
  renderBlock();
});

document.getElementById("nextBlock").addEventListener("click", () => {
  if (currentIndex < currentSession.length - 1) {
    currentIndex += 1;
    renderBlock();
  }
});

document.getElementById("prevBlock").addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderBlock();
  }
});

document.getElementById("markCheckpoint").addEventListener("click", () => {
  checkpoints += 1;
  const progress = currentSession.length ? Math.round((checkpoints / currentSession.length) * 100) : 0;
  document.getElementById("progress").textContent = `${Math.min(progress, 100)}%`;
});

document.getElementById("diagOk").addEventListener("click", () => {
  diagnosticOk = true;
  document.getElementById("diagStatus").textContent = "OK";
  renderBlock();
});

document.getElementById("rescueMode").addEventListener("click", () => {
  document.getElementById("rescueOutput").textContent = [
    "MODO RESCATE ACTIVADO",
    "1) Cargar N0-02 Blink LED integrado.",
    "2) Si no sube, revisar COM/USB.",
    "3) Si sube, seguir con N0-03 Serial.",
    "4) Si no sube en 5 min: cambiar cable o PC."
  ].join("\n");
});

renderBlock();
