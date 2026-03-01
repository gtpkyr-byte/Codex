# MVP Generador de Prácticas Arduino (9no)

App web estática para generar sesiones guiadas de robótica/electrónica en bloques cortos para estudiantes principiantes.

## Ejecutar local
Abrir `index.html` en el navegador.

## Despliegue Netlify
- Conectar repo y publicar raíz (`.`).
- `netlify.toml` ya define `publish = "."`.

## Estado del catálogo
- 20 ejercicios cargados (N0-N3).
- Los ejercicios que dependen de hardware no confirmado quedan condicionales.
- Buzzer bloqueado (kit actual sin buzzer).

## Pendiente para versión 1.1
- Mapear pines reales del robot DETEC Pro para desbloquear nivel 3 completo.
