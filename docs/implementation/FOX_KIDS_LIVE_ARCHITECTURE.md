# Fox Kids Live - Arquitectura tecnica

Fecha: 18 de diciembre de 2026.
Version objetivo: MVP 2.0.
Fase 1 - Etapa 2.
Commit de referencia: 3914d14.

## 1. Objetivo

Disenar una arquitectura modular de television simulada,
compatible con GitHub Pages y reutilizable posteriormente
en Time Machine.

Referencias:

- AGENTS.md.
- MVP.md.
- FOX_KIDS_LIVE_AUDIT.md.
- Mockup conceptual de Live TV.

No ampliar el alcance aprobado del MVP.

## 2. Tecnologias

- HTML, CSS y JavaScript nativos.
- Configuracion mediante JSON.
- Modulos encapsulados mediante IIFE.
- YouTube IFrame Player API.
- Node.js y node:test para pruebas.
- Sin dependencias adicionales ni backend.

## 3. Estructura propuesta

- data/live-channels.json
- data/live-schedule.json
- data/live-media.json
- js/live/schedule-engine.js
- js/live/media-adapter.js
- js/live/live-controller.js
- js/live/live-ui.js
- tests/live-schedule.test.js

La estructura se incorporara incrementalmente durante
la implementacion. Este documento no crea esos modulos.

## 4. Modelo de datos

### Canales

- Identificador unico.
- Nombre.
- Logo.
- Estado de disponibilidad.

### Programacion

- Identificador del bloque.
- Identificador del canal.
- Titulo y descripcion.
- Inicio y fin.
- Referencia audiovisual.
- Imagen cuando corresponda.

### Recursos audiovisuales

- Identificador unico.
- Proveedor.
- Identificador externo.
- Tipo de recurso: VOD o transmision en vivo.
- Duracion efectiva cuando corresponda.
- Estado de disponibilidad e insercion.

Separar la duracion del bloque de la duracion del video.

Los identificadores deben ser estables y las referencias
entre entidades deben validarse.

## 5. Motor temporal

El motor sera independiente del DOM, del reproductor,
de los temporizadores y de las solicitudes de red.

Recibira la programacion, el canal y una fecha de consulta.

Devolvera:

- Programa actual.
- Proximo programa.
- Tiempo transcurrido.
- Tiempo restante.
- Porcentaje de progreso.

Reglas:

- Zona horaria: America/Argentina/Catamarca.
- Calculos internos mediante timestamps en milisegundos.
- Inicio inclusivo y fin exclusivo.
- Actualizacion visual cada segundo.
- Recalculo a partir de la hora real.
- Sin aleatoriedad dependiente de cada usuario.
- Gestion de cambios de dia.
- Gestion de intervalos sin programacion.
- Rechazo de bloques invalidos o superpuestos.
- Progreso limitado al intervalo de 0 a 100.

El controlador administrara los temporizadores.
El motor no mantendra temporizadores propios.

Time Machine podra proporcionar posteriormente una fecha
alternativa sin modificar el nucleo del motor.

## 6. Adaptador audiovisual

Utilizar YouTube IFrame Player API para los recursos
cuya insercion este permitida.

Distinguir:

- VOD: intentar sincronizar la posicion del video
  con el tiempo transcurrido del bloque.
- Live externo: reproducir la transmision disponible
  sin garantizar control de su programacion.

No confundir el progreso horario con el progreso
efectivo del reproductor.

Si el recurso finaliza antes del bloque, mantener
la referencia temporal y mostrar un estado informativo.

Si el recurso supera la duracion del bloque, realizar
la transicion cuando corresponda segun la grilla.

Contemplar:

- Restricciones de insercion y regionales.
- Videos privados o eliminados.
- Bloqueos de autoplay.
- Errores de carga.
- Cambios rapidos de canal.
- Eventos asincronos obsoletos.
- Destruccion del reproductor al abandonar la vista.

No descargar episodios completos ni eludir restricciones.

## 7. Fuentes audiovisuales iniciales

### Goosebumps

ID interno: goosebumps.

https://www.youtube.com/@Goosebumps-Classic

Video de referencia existente: eK77jSvufRk.

### Power Rangers

ID interno: power-rangers.

https://www.youtube.com/@PowerRangersOfficial

Video de referencia existente: eSP5L0z7JPI.

### Marvel HQ

ID interno: marvel-hq.

https://www.youtube.com/channel/UCxwitsUVNzwS5XBSC5UQV8Q

Identidad del canal: Marvel HQ, sujeta a confirmacion
directa durante la validacion audiovisual.

Las tres fuentes son candidatas provisorias.

Pendiente: seleccionar recursos concretos y comprobar
su disponibilidad, autorizacion e insercion efectiva
desde el navegador y GitHub Pages.

No considerar una URL de canal como un video reproducible.

## 8. Controlador Live

Responsabilidades:

- Cargar y validar la configuracion.
- Administrar el canal seleccionado.
- Consultar periodicamente el motor.
- Actualizar la interfaz.
- Coordinar las transiciones audiovisuales.
- Evitar recrear el reproductor en cada actualizacion.
- Cancelar temporizadores y eventos obsoletos.
- Liberar recursos al abandonar la vista.

## 9. Interfaz

Reutilizar la identidad visual existente y tomar
el mockup conceptual como referencia.

Escritorio:

- Selector superior de tres canales.
- Reproductor principal.
- Panel de programa actual.
- Panel de proximo programa.
- Barra de progreso horario.
- Guia electronica de programacion.

Movil:

- Selector horizontal.
- Reproductor responsive.
- Paneles apilados.
- Guia con desplazamiento horizontal.
- Navegacion inferior existente.

Preservar proporciones audiovisuales y controles
propios del reproductor de YouTube.

No realizar un rediseno integral.

## 10. Pruebas previstas

- Identificadores y referencias validos.
- Inicio y fin exactos de los bloques.
- Calculo del programa actual y siguiente.
- Tiempo transcurrido y restante.
- Porcentaje de progreso.
- Cambios de canal.
- Cambios de dia.
- Intervalos sin programacion.
- Fechas de consulta alternativas.
- Independencia del motor respecto del reproductor.
- Gestion de errores audiovisuales.
- Cancelacion de temporizadores.
- Validacion en escritorio y movil.

Preservar las cinco pruebas de Shorts existentes.

## 11. Secuencia de implementacion

1. Implementar el motor temporal y sus pruebas.
2. Configurar los tres canales virtuales.
3. Incorporar programacion y recursos audiovisuales.
4. Integrar el controlador y el adaptador audiovisual.
5. Integrar la interfaz responsive.
6. Validar funcionamiento y regresiones.

Cada intervencion debe ser incremental y especifica.

## 12. Restricciones

- No modificar Shorts ni minijuegos.
- No modificar la programacion historica.
- No iniciar Time Machine ni Fox Play+.
- No incorporar funcionalidades del backlog.
- No utilizar git add .
- No ejecutar push sin autorizacion.

## 13. Estado

Diseno de arquitectura documentado.

Etapa 2 - Diseno de arquitectura completada.
La implementacion del motor aun no ha comenzado.

La validacion audiovisual permanece pendiente y no
impide desarrollar el motor temporal independiente.
