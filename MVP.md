# Fox Kids App 2.0 - MVP

## Objetivo

Consolidar una experiencia funcional de televisión simulada
y un prototipo de streaming bajo demanda.

## Alcance del MVP

### Fase 1 - Fox Kids Live

- [x] Inventario general del proyecto.
- [x] Auditoría de programación existente.
- [x] Auditoría de reproductores.
- [x] Auditoría de catálogos y recursos audiovisuales.
- [x] Auditoría de componentes reutilizables y dependencias.
- [x] Consolidar conclusiones y documentación técnica.
- [x] Validar la documentación de auditoría.
- [x] Diseñar la arquitectura de Fox Kids Live.

Documento técnico: [Auditoría de Fox Kids Live](docs/implementation/FOX_KIDS_LIVE_AUDIT.md).

Documento técnico: [Arquitectura de Fox Kids Live](docs/implementation/FOX_KIDS_LIVE_ARCHITECTURE.md).

Propuesta provisoria de Live TV:

- Goosebumps.
- Power Rangers Official.
- Marvel HQ (identidad provisoria).

Evaluar la integración de videos, transmisiones y listas de
reproducción autorizadas de YouTube, siguiendo el mockup
conceptual y preservando el objetivo del motor dinámico.

- [x] Implementar un motor de programación dinámica.
- [x] Configurar tres canales virtuales (configuración técnica inicial; validación audiovisual pendiente).
- [x] Mostrar el programa actual y el próximo (validado mediante datos simulados).
- [x] Mostrar una barra de progreso según el horario (validada mediante pruebas automatizadas).
- [x] Permitir cambiar de canal.
- [ ] Validar funcionamiento en móvil y escritorio.

### Fase 1 - Etapa 3: Motor temporal (completada)

- Archivos implementados: `js/live/schedule-engine.js` y `tests/live-schedule.test.js`.
- Validación: 51 pruebas del motor y 5 pruebas de regresión de Shorts aprobadas.
- Próxima etapa: configuración de los tres canales virtuales.

### Fase 1 - Etapa 4: Configuración y validación de canales (completada)

- [x] Definir el contrato de datos de Fox Kids Live.
- [x] Configurar los tres canales virtuales candidatos.
- [x] Crear los catálogos de canales, programación y medios.
- [x] Implementar el validador de configuración.
- [x] Validar la integridad referencial y la aptitud audiovisual.
- [x] Completar las pruebas automatizadas de integración.
- [x] Realizar la validación integral.

Archivos implementados:

- `data/live-channels.json`.
- `data/live-schedule.json`.
- `data/live-media.json`.
- `js/live/config-validator.js`.
- `tests/live-config.test.js`.

Validación automatizada:

- 51 pruebas del motor temporal.
- 41 pruebas del validador de configuración.
- 5 pruebas de regresión de Shorts.
- Total: 97 pruebas aprobadas, sin fallos.

Los tres canales conservan el estado `pending_validation`.
Los catálogos de programación y medios permanecen vacíos
hasta disponer de recursos audiovisuales verificados.
No se incorporaron referencias ficticias a los catálogos reales.

Pendiente: confirmar las fuentes audiovisuales, su autorización,
disponibilidad e inserción, y validar la reproducción efectiva.

Próxima etapa: implementación del controlador de Fox Kids Live.

### Fase 1 - Etapa 5: Controlador Live (implementación técnica completada)

- [x] Implementar la carga y validación de catálogos.
- [x] Administrar la selección de canales.
- [x] Resolver el programa actual y el próximo.
- [x] Calcular el progreso mediante el motor temporal.
- [x] Administrar actualizaciones periódicas.
- [x] Cancelar temporizadores y descartar resultados obsoletos.
- [x] Gestionar errores de configuración y carga.
- [x] Completar las pruebas automatizadas del controlador.

Archivos implementados:

- `js/live/live-controller.js`.
- `tests/live-controller.test.js`.

Validación automatizada:

- 51 pruebas del motor temporal.
- 41 pruebas del validador de configuración.
- 34 pruebas del controlador Live.
- 5 pruebas de regresión de Shorts.
- Total: 131 pruebas aprobadas, sin fallos.

El controlador permanece independiente de la interfaz.
Los canales pendientes de validación pueden seleccionarse
sin habilitar la reproducción audiovisual.

Pendiente: integración visual, adaptador audiovisual,
validación de fuentes y pruebas en navegadores reales.

Próxima etapa: construcción de la interfaz de Fox Kids Live.

### Fase 1 - Etapa 6: Construcción visual (implementada)

- [x] Construir la estructura HTML de Fox Kids Live.
- [x] Incorporar los tres canales virtuales candidatos.
- [x] Diseñar el reproductor principal en formato 16:9.
- [x] Incorporar los paneles Ahora y A continuación.
- [x] Incorporar la representación visual del progreso temporal.
- [x] Construir la estructura inicial de la EPG.
- [x] Mantener la identidad gráfica y tipografía Audiowide.
- [x] Adaptar la distribución a escritorio y móvil.
- [x] Preservar las transmisiones anteriores y la navegación.
- [x] Realizar la revisión visual general.
- [x] Ejecutar las 131 pruebas automatizadas de regresión.
- [x] Actualizar la documentación técnica.
- [x] Completar la comprobación del desplazamiento de la EPG móvil (Etapa 7).

Archivos implementados:

- `index.html`: estructura visual de Fox Kids Live.
- `css/live.css`: estilos exclusivos y adaptación responsive.

Resultados de regresión:

- Motor temporal: 51 pruebas aprobadas.
- Validador de configuración: 41 pruebas aprobadas.
- Controlador Live: 34 pruebas aprobadas.
- Shorts: 5 pruebas aprobadas.
- Total: 131 pruebas aprobadas, sin fallos.

La interfaz es una estructura visual estática.
Los selectores permanecen deshabilitados y el reproductor
no incorpora todavía fuentes audiovisuales.

Los tres canales continúan pendientes de validación.
No se incorporaron horarios, medios ni emisiones ficticias.

La comprobación específica de la EPG móvil se completó durante la Etapa 7.

Próxima etapa: integración funcional de Fox Kids Live.

### Fase 1 - Etapa 7: Integración funcional (implementación técnica completada)

- [x] Ampliar el controlador con la consulta del estado de la EPG.
- [x] Implementar el módulo live-ui.js.
- [x] Conectar el selector de canales.
- [x] Actualizar los paneles Ahora y A continuación.
- [x] Vincular el progreso temporal y la EPG.
- [x] Gestionar estados de carga, error y ausencia de programación.
- [x] Integrar los módulos Live en index.html.
- [x] Completar las pruebas automatizadas de regresión.
- [x] Verificar los nueve recursos HTTP locales.
- [x] Comprobar la selección de canales en escritorio y móvil.
- [x] Comprobar el desplazamiento horizontal de la EPG móvil.

Archivos implementados o actualizados:

- `index.html`.
- `js/live/live-controller.js`.
- `js/live/live-ui.js`.
- `tests/live-controller.test.js`.
- `tests/live-ui.test.js`.

Validación automatizada:

- Motor temporal: 51 pruebas aprobadas.
- Validador de configuración: 41 pruebas aprobadas.
- Controlador Live: 42 pruebas aprobadas.
- Interfaz Live: 20 pruebas aprobadas.
- Regresión de Shorts: 5 pruebas aprobadas.
- Total: 159 pruebas aprobadas, sin fallos ni omisiones.

Los tres canales conservan el estado pending_validation.
Los catálogos de programación y medios permanecen vacíos.

Los escenarios con programas activos, cambios temporales y progreso
fueron comprobados mediante pruebas con datos simulados.

La revisión en navegador confirmó la selección de canales y el
funcionamiento del selector y la EPG en móvil.

Pendientes para la validación integral:

- Comprobación visual con programación efectivamente incorporada.
- Validación de fuentes y reproducción audiovisual.
- Revisión integral de navegación y convivencia de funcionalidades.
- Publicación expresamente autorizada.

Próxima etapa: Etapa 8, validación integral de Fox Kids Live.

### Fase 2 - Time Machine

- [ ] Reutilizar el motor de programación dinámica.
- [ ] Incorporar una programación histórica piloto.
- [ ] Permitir seleccionar la fecha histórica.
- [ ] Simular la programación según la hora.
- [ ] Validar funcionamiento en móvil y escritorio.

### Fase 3 - Fox Play+

- [ ] Desarrollar un prototipo funcional de streaming.
- [ ] Reutilizar las fichas de series existentes.
- [ ] Incorporar una serie piloto de demostración.
- [ ] Mostrar temporadas y episodios de ejemplo.
- [ ] Permitir seleccionar episodios.
- [ ] Identificar los contenidos no disponibles.
- [ ] Integrar el reproductor con avances, openings o fragmentos autorizados.
- [ ] Validar funcionamiento en móvil y escritorio.

No se alojarán episodios completos ni se desarrollará
infraestructura de distribución audiovisual.

## Fuera del alcance

- Nuevos videojuegos.
- Rediseño integral.
- Inteligencia artificial.
- Coleccionables digitales persistentes (excepto el bono temporal por monedas de Marvel Combat Simulator,
  sin inventario ni persistencia).
- Nuevas mecánicas generales en minijuegos (excepto los especiales por energía, el canje de
  usos por puntos durante el combate, la superprotección y el ataque final de ronda 3 en
  Marvel Combat Simulator).
- Cuentas de usuario.
- PWA.
- Nuevas funcionalidades de Shorts.
- Fox Kids Studio.

## Reglas de desarrollo

- Mantener el alcance cerrado.
- Trabajar en una sola fase a la vez.
- No incorporar funcionalidades del backlog.
- Preservar las funcionalidades existentes.
- Realizar commits específicos.
- No utilizar git add .
- No iniciar otra fase sin finalizar la anterior.

## Mantenimiento de funcionalidades existentes

### Digi-Training Arena

- [x] Auditoría técnica del motor de entrenamiento.
- [x] Estabilización del ciclo de vida de las sesiones.
- [x] Control y cancelación de temporizadores.
- [x] Protección contra recompensas duplicadas.
- [x] Protección del Digimon y la dificultad durante una sesión.
- [x] Corrección de los controles de Timing.
- [x] Prueba general de funcionamiento en escritorio y móvil.
- [ ] Validación específica de cancelación y reinicio.
- [ ] Corrección de inconsistencias en las pruebas de entrenamiento.
- [ ] Revisión de las mecánicas y la progresión existentes.
- [ ] Validación de la integración con el sistema de puntos.
- [ ] Validación integral y cierre del mantenimiento.

Commit de estabilización: `2d79a7a`.

Las intervenciones se limitan a corregir errores, estabilizar
y ajustar las funcionalidades existentes, sin ampliar el
alcance del MVP 2.0.

### Shorts existentes

- [x] Centralizar la validación de acceso por ID, ruta y saldo real.
- [x] Restringir reproducción, previews y cola según los umbrales vigentes.
- [x] Preservar la rotación semanal y los Shorts gratuitos existentes.

- [x] Incorporar ocho Shorts desbloqueables permanentes.
- [x] Actualizar estados de bloqueo según el saldo.
- [x] Validar 40 tarjetas sin duplicados.
- [x] Proteger la reproducción y restauración de la cola.
- [x] Validar los umbrales con saldos simulados.
- [x] Completar pruebas de regresión de previews y navegación móvil.
- [x] Validar el acceso antes de reanudar previews.
- [x] Proteger los reintentos diferidos de reproducción.
- [x] Detener previews activos ante la pérdida de acceso.
- [x] Validar las cinco pruebas automatizadas y los cinco escenarios de bloqueo dinámico.

Commit de implementación: `ada7b28`.

### Marvel Combat Simulator

- [ ] Revisar y estabilizar las mecánicas existentes.

### Sistema de puntos

- [ ] Revisar la consistencia y la integración con las
  funcionalidades existentes.

### Reproductor independiente

- [ ] Evaluar la validación de acceso a contenidos en player.html.

Estos mantenimientos quedan registrados para futuras
intervenciones, sin ampliar el alcance de Fox Kids Live.

## Criterios de finalización

- [ ] Funcionalidades del MVP implementadas.
- [ ] Pruebas en escritorio y móvil.
- [ ] Sin regresiones en funcionalidades existentes.
- [ ] Sin errores críticos de JavaScript.
- [ ] Documentación actualizada.
- [ ] Publicación verificada en GitHub Pages.

## Estado

- Versión objetivo: 2.0
- Etapa actual: Etapas 1 a 7 implementadas. Integración funcional validada con 159 pruebas automatizadas y comprobaciones en navegador.
- Alcance: aprobado y cerrado.
- Desarrollo: Fase 1 en curso. Próxima etapa: Etapa 8, validación integral de Fox Kids Live.


## Etapa 8.6 - Integracion audiovisual Live

Fecha: 2026-12-25.

### Completado

- [x] Adaptador audiovisual independiente.
- [x] Integracion con YouTube IFrame Player API.
- [x] Integracion del reproductor con Live UI.
- [x] Reproduccion VOD desde el tiempo programado.
- [x] Transicion automatica entre episodios.
- [x] Prueba piloto integrada de Goosebumps.
- [x] Visualizacion del programa actual y progreso.

### Pendiente

- [ ] Documentar autorizacion audiovisual.
- [ ] Activar programacion publica de Goosebumps.
- [ ] Validar cambio manual de canal.
- [ ] Validar recuperacion ante errores audiovisuales.
- [ ] Incorporar Power Rangers.
- [ ] Incorporar Marvel HQ.
- [ ] Optimizar interfaz movil y escritorio.
- [ ] Validacion integral y cierre del MVP.

La prueba local no implica autorizacion de los contenidos.
La programacion publica permanece desactivada.

## Etapa 8.7 - Activacion de Goosebumps

Fecha: 2026-12-26.

- Canal Goosebumps activado.
- Dos recursos VOD del canal oficial Goosebumps - Scholastic.
- Reproduccion mediante el reproductor oficial de YouTube.
- Autorizacion limitada a la insercion permitida por YouTube.
- Sin alojamiento, descarga ni retransmision independiente.
- Programacion piloto temporal de siete dias.
- Control de visibilidad del reproductor incorporado.
- Cambio de canal y detencion de audio validados localmente.
- Regresion: 176 pruebas aprobadas, 0 fallos.

Bloques: 297.
Inicio: 2026-12-26T03:20:48Z.
Fin: 2027-01-02T03:36:25Z.

Fuente:
https://www.youtube.com/@Goosebumps-Classic

Pendiente: confirmar despliegue publico, ampliar programacion,
incorporar Power Rangers y Marvel HQ.

## Etapa 9.2 - Activacion de Marvel HQ

Fecha: 2026-12-26.

- Canal Marvel HQ activado.
- Cinco recursos VOD del canal oficial.
- Dos clips de X-Men y tres episodios completos.
- Programacion piloto de siete dias.
- Insercion mediante el reproductor oficial de YouTube.
- Cambio entre Goosebumps y Marvel HQ validado localmente.
- Regresion: 176 pruebas aprobadas, 0 fallos.
- Sin modificaciones del motor temporal ni del adaptador.

Fuente: https://www.youtube.com/@MarvelHQ

Pendiente: Power Rangers, optimizacion responsive,
confirmacion del despliegue y cierre del MVP Live.
