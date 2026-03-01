# Plan operativo + MVP (listo para usar mañana)

## 0) Datos confirmados y límites (sin inventar)
- Colegio: Sagrado Corazón de Jesús.
- Curso: Noveno (15 años), 40 estudiantes.
- IDE: Arduino IDE 1 (clásico).
- Placa: Arduino Uno.
- Puerto típico: COM3.
- Tiempo: 120 min confirmados.
- Entorno: Windows 11, internet disponible.
- Uso en web: sí, despliegue objetivo en Netlify.
- Confirmado: sin buzzer.
- Confirmado parcial: trabajo con robot/motores = sí.

**Dato faltante crítico para desbloquear ejercicios de robot y entradas/salidas externas:**
- Mapeo exacto de pines/driver y lista cerrada de componentes por estudiante.

Mientras no esté ese dato, el generador deja esos ejercicios como "condicionales" y prioriza prácticas 100% seguras con LED integrado + Serial.

## 1) MVP realista (para mañana)
### Funcionalidades mínimas
1. Generar sesión de 120 min en bloques cortos (6–10 bloques).
2. Mostrar bloque actual con:
   - objetivo,
   - pasos numerados,
   - código base,
   - reto corto,
   - solución,
   - errores comunes,
   - checklist de logro.
3. Diagnóstico rápido inicial (board/port/compilación).
4. Checkpoints y porcentaje de progreso.
5. Modo rescate (procedimiento de 5 minutos para recuperar alumnos trabados).
6. Filtro por componentes confirmados (no ofrece ejercicios con buzzer).
7. Reglas anti-frustración: inserta bloque reset cuando detecta huecos de disponibilidad.

### Stack MVP
- Frontend estático: `index.html`, `styles.css`, `app.js`.
- Despliegue: Netlify (sin backend).
- Carga de datos: catálogo en JS (migrable a JSON).

## 2) Estructura de datos de ejercicios (JSON)
```json
{
  "id": "N2-02",
  "level": 2,
  "objective": "Parpadeo sin delay usando millis",
  "prerequisites": ["N0-02"],
  "componentsRequired": ["uno_onboard_led"],
  "estimatedMin": 15,
  "instructions": [
    "Guardar tiempo actual",
    "Comparar intervalo",
    "Alternar LED"
  ],
  "starterCode": "...",
  "challenge": "Agregar contador serial paralelo",
  "solution": "Usar segundo temporizador con millis",
  "commonErrors": [
    "usar int en lugar de unsigned long"
  ],
  "successCriteria": [
    "LED parpadea estable sin delay"
  ],
  "fallback": [
    "si falla, volver a N0-02 Blink"
  ]
}
```

## 3) Algoritmo de generación de sesión
1. Entrada: duración, nivel objetivo, perfil de componentes disponibles.
2. Calcular bloques: `max(6, min(10, duración/12))`.
3. Seleccionar ejercicios por nivel en orden:
   - iniciar en nivel 0,
   - subir nivel cada 2 bloques exitosos,
   - nunca subir si faltan prerequisitos.
4. Filtro de hardware:
   - excluir componentes no confirmados,
   - excluir explícitamente buzzer.
5. Regla anti-frustración:
   - si no hay ejercicio disponible del nivel, bajar 1 nivel,
   - cada 3 bloques, insertar bloque `RESET` (recuperación).
6. Regla anti-pereza:
   - cada bloque termina con evidencia visible (LED o serial o movimiento robot).
7. Variedad:
   - alternar tipo de salida (LED/Serial/robot) cuando haya opciones.

## 4) UX orientada a desmotivación
Pantallas requeridas:
1. **Inicio**: datos rápidos + botón "Generar sesión".
2. **Diagnóstico rápido**: board/port/compilar (2 min).
3. **Bloque actual**: pasos simples + código + reto de 2 min.
4. **Checkpoint**: checklist observable y botón de logro.
5. **Ayuda**: fallas típicas (board, port, cable, baudios).
6. **Modo rescate**: receta exacta para volver a estado estable.
7. **Resumen**: progreso, bloques completados, estado diagnóstico.

## 5) Plantilla completa de práctica de 2 horas (ejemplo)
> Versión segura con hardware confirmado. Robot y externos quedan condicionales hasta tener mapeo.

### Bloque 1 (10 min) — Arranque sin errores
- Objetivo: IDE listo + Board/Port correctos.
- Pasos:
  1) Abrir IDE.
  2) Tools > Board > Arduino Uno.
  3) Tools > Port > COM3.
  4) Compilar sketch vacío.
- Código base:
```cpp
void setup(){}
void loop(){}
```
- Reto: mostrar "Done compiling" al docente.
- Solución: compila sin errores.
- Si te pasa esto: "No port" → cambiar cable USB/puerto.

### Bloque 2 (12 min) — Victoria visible inmediata
- Objetivo: LED integrado parpadea.
- Pasos: pegar Blink, subir, observar LED.
- Código base: `LED_BUILTIN` con 500 ms.
- Reto: pasar a 200 ms.
- Solución: cambiar delays.
- Si te pasa esto: "Upload error" → revisar COM.

### Bloque 3 (10 min) — Serial básico
- Objetivo: ver texto en monitor serial.
- Pasos: `Serial.begin(9600)`, imprimir cada 1 s.
- Reto: imprimir nombre y curso.
- Falla típica: baudios mal.

### Bloque 4 (12 min) — Contador
- Objetivo: contador en serial.
- Pasos: variable `int`, incremento y print.
- Reto: contar de 2 en 2.
- Falla típica: olvidar declarar variable.

### Bloque 5 (8 min) — Reset activo
- Objetivo: bajar frustración.
- Pasos: volver a Blink estable, guardar captura.
- Reto: ayudar 2 minutos a un compañero.
- Falla típica: querer avanzar sin recuperar base.

### Bloque 6 (15 min) — if con LED integrado
- Objetivo: alternar LED con lógica simple.
- Pasos: variable estado + `if/else`.
- Reto: invertir lógica.
- Falla típica: llaves o `;` faltantes.

### Bloque 7 (15 min) — millis básico
- Objetivo: parpadear sin `delay`.
- Pasos: temporizador con `unsigned long`.
- Reto: segundo temporizador para Serial.
- Falla típica: usar `int`.

### Bloque 8 (15 min) — Dos tareas paralelas
- Objetivo: LED cada 300 ms + Serial cada 1000 ms.
- Pasos: dos relojes de `millis`.
- Reto: cambiar ritmos.
- Falla típica: mezclar temporizadores.

### Bloque 9 (12 min) — Checkpoint final
- Objetivo: mostrar 3 evidencias mínimas.
- Evidencia: LED estable, captura serial, sketch guardado.
- Reto: explicar en 30 s qué hace `millis`.

### Bloque 10 (11 min) — Cierre + extensión condicional
- Objetivo: asignar mini-proyecto nivel 3 si hay mapeo robot.
- Si no hay mapeo: extensión con LED heartbeat + serial logs.

## 6) 20 ejercicios iniciales (4 niveles)
> Catálogo inicial incluido en `app.js` (IDs N0-01 a N3-05).

### Nivel 0 (5)
- N0-01 Configuración IDE y compilación.
- N0-02 Blink LED integrado.
- N0-03 Serial monitor.
- N0-04 Contador.
- N0-05 if + LED integrado.

### Nivel 1 (5)
- N1-01 Botón + LED (condicional a tener botón/LED externo).
- N1-02 Debounce simple (condicional).
- N1-03 Entrada analógica (condicional a potenciómetro).
- N1-04 Semáforo 3 LEDs (condicional).
- N1-05 Contador de pulsos (condicional).

### Nivel 2 (5)
- N2-01 PWM fade (condicional LED externo + pin PWM).
- N2-02 millis básico (disponible con UNO).
- N2-03 dos tareas con millis (disponible con UNO + Serial).
- N2-04 analog + PWM (condicional).
- N2-05 tono con buzzer (bloqueado por kit, sin buzzer).

### Nivel 3 (5)
- N3-01 robot por tiempos (condicional mapeo).
- N3-02 robot start/stop con botón (condicional).
- N3-03 patrón robot (condicional).
- N3-04 robot + serial checkpoints (condicional).
- N3-05 integrador con fallback (condicional).

## 7) Reglas de clase operativas (máx 8)
1. Robot sujeto en mesa antes de subir código.
2. No desconectar USB durante carga.
3. Board y Port se revisan antes de pedir ayuda.
4. 1 intento propio + 1 check de compañero + recién ahí docente.
5. Si falla 5 minutos: activar Modo Rescate.
6. No pasar al siguiente bloque sin checkpoint.
7. Evidencia mínima por bloque obligatoria.
8. Código guardado con nombre `apellido_bloqueX.ino`.

## 8) Evaluación rápida por bloque
Checklist observable (sí/no):
- Compila sin error.
- Sube a la placa.
- Resultado visible (LED/serial/robot).
- Completó micro-reto.
- Puede explicar en 1 frase qué cambió.

Evidencia mínima:
- Foto del resultado físico o
- Captura de Serial Monitor o
- Video corto (robot, cuando corresponda).

## Requisito pendiente para versión completa de robot
Para desbloquear ejercicios de nivel 3 en producción:
- Tabla exacta de pines del driver/motores DETEC Pro.
- Lista cerrada de sensores/actuadores por kit.
