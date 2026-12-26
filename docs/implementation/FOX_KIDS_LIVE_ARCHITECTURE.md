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
Etapa 3 - Motor temporal implementado y validado.

Proxima etapa: configurar los tres canales virtuales.

La validacion audiovisual de las fuentes candidatas permanece
pendiente para Goosebumps, Power Rangers y Marvel HQ.

## 14. Implementacion efectiva del motor temporal

Archivo implementado: `js/live/schedule-engine.js`.

El motor utiliza JavaScript nativo, esta encapsulado mediante
IIFE y expone `FoxKidsScheduleEngine` en el navegador.
Tambien permite su importacion mediante CommonJS. No utiliza
dependencias adicionales, DOM, red, almacenamiento, reproductores,
temporizadores ni consultas implicitas al reloj del sistema.

### API y contrato

`validateSchedule(schedule)` recibe un arreglo de bloques.
Devuelve `true` cuando toda la programacion es valida y lanza
una excepcion cuando encuentra datos invalidos.

`getScheduleState(schedule, channelId, at)` recibe el arreglo
completo, un identificador de canal no vacio y una instancia
valida de `Date`. Devuelve:

```js
{
    channelId,
    at, // fecha de consulta en formato ISO 8601 UTC
    current, // copia del bloque activo o null
    next, // copia del primer bloque futuro del canal o null
    elapsedMs,
    remainingMs,
    progressPercent
}
```

Los tiempos transcurrido, restante y el progreso son `null`
durante intervalos sin programacion. El motor no modifica
el arreglo ni los bloques recibidos.

Cada bloque requiere `id`, `channelId`, `title`, `start` y
`end`. `description`, `mediaId` e `image` son opcionales y,
si se proporcionan, deben ser cadenas o `null`.
Los horarios requieren fecha y hora ISO 8601 con desplazamiento
explicito o `Z`; se convierten a timestamps en milisegundos.

### Reglas y validaciones implementadas

- Inicio inclusivo y fin exclusivo.
- Calculo del bloque actual, del siguiente bloque futuro,
  del tiempo transcurrido, del restante y del progreso sin
  redondeo, limitado entre 0 y 100.
- Bloques desordenados, consecutivos, cambios de dia e
  intervalos sin programacion.
- Sin repeticion automatica al terminar la grilla.
- Arreglos vacios y canales sin bloques.
- IDs de bloque unicos y campos requeridos no vacios.
- Rechazo de tipos incorrectos, fechas ambiguas, fechas de
  calendario invalidas y desplazamientos horarios invalidos.
- Rechazo de intervalos con inicio igual o posterior al fin,
  y de superposiciones dentro del mismo canal.
- Simultaneidad permitida entre canales diferentes.
- `TypeError` para tipos o campos invalidos y `RangeError`
  para intervalos invalidos o superposiciones.

### Pruebas ejecutadas

Archivo: `tests/live-schedule.test.js`.

Comando: `node --test tests\live-schedule.test.js tests\shorts-access.test.js`.

Resultado: 51 pruebas del motor y 5 pruebas de regresion de
Shorts aprobadas; 56 pruebas aprobadas en total, sin fallos.

La validacion audiovisual de Goosebumps, Power Rangers y
Marvel HQ continua pendiente. La siguiente etapa es configurar
los tres canales virtuales; esta implementacion no incorpora
canales ni recursos audiovisuales.

## 15. Etapa 4.1 - Contrato de datos

Los catalogos de Fox Kids Live se almacenaran como arreglos JSON
en:

- `data/live-channels.json`
- `data/live-schedule.json`
- `data/live-media.json`

Cada archivo tendra un arreglo como valor JSON de nivel superior.
Los identificadores son cadenas estables, no vacias y unicas dentro
de su catalogo, salvo la unicidad compuesta de recursos indicada
en la seccion de medios. Los catalogos pueden estar vacios mientras
no haya datos verificados; no se agregaran filas de ejemplo ni
referencias ficticias.

### Canales: `live-channels.json`

Cada elemento representa un canal virtual y contiene:

| Campo | Tipo y regla |
|---|---|
| `id` | Cadena no vacia y unica. Identificadores candidatos: `goosebumps`, `power-rangers` y `marvel-hq`. |
| `name` | Cadena no vacia. Marvel HQ conserva identidad provisoria y requiere confirmacion. |
| `logo` | Ruta relativa a un recurso local aprobado o `null` mientras no haya un logo validado. No se inventaran rutas ni logos. |
| `status` | Uno de `pending_validation`, `available` o `unavailable`. |

`pending_validation` indica que la identidad o disponibilidad
del canal aun no se valido; `available` indica que puede ofrecerse
como canal configurado; `unavailable` indica que no debe ofrecerse.
El estado del canal no sustituye los estados de validacion de cada
recurso audiovisual.

### Programacion: `live-schedule.json`

El archivo contiene directamente un arreglo de bloques compatible
con `validateSchedule(schedule)`. Se conserva exactamente el modelo
validado por el motor:

| Campo | Tipo y regla |
|---|---|
| `id` | Obligatorio, cadena no vacia y unica en toda la programacion. |
| `channelId` | Obligatorio, cadena no vacia; referencia a un `id` existente en `live-channels.json`. |
| `title` | Obligatorio, cadena no vacia. |
| `start` | Obligatorio; fecha y hora ISO 8601 valida con segundos y desplazamiento explicito o `Z`. |
| `end` | Obligatorio; mismo formato que `start` y posterior al inicio. |
| `description` | Opcional; cadena o `null`. |
| `mediaId` | Opcional; cadena o `null`. Preferir `null` cuando no exista un recurso audiovisual validado. |
| `image` | Opcional; cadena o `null`. |

La zona horaria de referencia para interpretar y generar los horarios
es `America/Argentina/Catamarca`. Los valores almacenados deben
representar instantes con desplazamiento explicito o UTC mediante
`Z`; no se admiten fechas locales ambiguas.

Se mantienen las reglas de `validateSchedule`: identificadores de
bloque unicos, fechas validas, inicio anterior al fin y ausencia de
superposiciones dentro del mismo canal. Se permiten bloques
consecutivos y horarios simultaneos en canales distintos.

`schedule-engine.js` no comprueba que `channelId` exista en el
catalogo de canales ni que `mediaId` exista en el catalogo audiovisual.
Estas referencias se validaran fuera del motor temporal.

### Medios: `live-media.json`

Cada elemento identifica un recurso audiovisual concreto:

| Campo | Tipo y regla |
|---|---|
| `id` | Cadena no vacia y unica en `live-media.json`. |
| `provider` | Valor controlado. Durante esta fase, el unico admitido es `youtube`. |
| `externalId` | Identificador estable y no vacio del recurso en el proveedor; no es una URL de canal ni una URL de reproduccion. |
| `type` | Uno de `vod` o `live`. |
| `effectiveDurationMs` | Opcional; entero positivo cuando se conoce y corresponde. No usar cero como sustituto de un valor desconocido. |
| `availabilityStatus` | Uno de `pending_validation`, `available` o `unavailable`. |
| `embedStatus` | Uno de `unverified`, `allowed` o `denied`. |
| `authorizationStatus` | Uno de `unverified`, `authorized` o `not_authorized`. |

La pareja `(provider, externalId)` debe ser unica. Los registros
deben referirse a recursos especificos, no a canales de YouTube
presentados como si fueran elementos reproducibles. No se inventaran
identificadores externos, duraciones ni fuentes autorizadas.

Un recurso solo es apto para asociarse a un bloque cuando se cumplen
simultaneamente estas condiciones:

- `availabilityStatus` es `available`.
- `embedStatus` es `allowed`.
- `authorizationStatus` es `authorized`.

No asociar a bloques recursos pendientes, no disponibles, cuya
insercion este denegada o cuya autorizacion no este confirmada.
La combinacion de estados permite seleccionarlo para emision, pero
no garantiza que la reproduccion efectiva funcione en todas las
regiones, navegadores o condiciones del proveedor.

### Integridad y validacion entre catalogos

- Los IDs de canal, bloque y medio son unicos en sus respectivos
  catalogos; `(provider, externalId)` tambien es unico.
- Cada `channelId` de programacion debe coincidir con un ID de
  `live-channels.json`.
- Un `mediaId` omitido o `null` representa un bloque sin recurso
  audiovisual asociado. Si contiene una cadena, debe coincidir con
  un ID de `live-media.json` y el medio debe cumplir los tres estados
  de aptitud para emision.
- Los campos, tipos, estados y valores controlados se validaran al
  cargar los arreglos. `validateSchedule` valida la forma temporal y
  los intervalos de la grilla, pero no la integridad referencial ni
  los estados de canales o medios.
- La validacion referencial y de aptitud audiovisual corresponde a
  una capa de configuracion externa al motor temporal.

## 16. Implementacion efectiva de la Etapa 4

### Catalogos implementados

- `data/live-channels.json`: tres canales configurados.
- `data/live-schedule.json`: arreglo vacio valido.
- `data/live-media.json`: arreglo vacio valido.

Los canales configurados son `goosebumps`, `power-rangers`
y `marvel-hq`. Todos conservan el estado `pending_validation`
y el campo `logo` con valor `null`.

Marvel HQ mantiene su identidad provisoria. No se incorporaron
bloques de programacion, identificadores audiovisuales ni logos
sin validacion previa.

### Validador de configuracion

Archivo: `js/live/config-validator.js`.

API publica:

- `validateConfig(channels, schedule, media)`.

La funcion devuelve `true` cuando la configuracion es valida
y lanza una excepcion descriptiva ante inconsistencias.

Responsabilidades:

- Validar la estructura de los tres catalogos.
- Validar campos obligatorios, tipos y estados controlados.
- Comprobar identificadores unicos.
- Comprobar la unicidad de `(provider, externalId)`.
- Validar sintacticamente las rutas relativas de logos.
- Comprobar referencias entre canales, bloques y medios.
- Impedir asociaciones con medios que no cumplan los tres
  estados de aptitud audiovisual.
- Delegar la validacion temporal en `validateSchedule`.

El componente no modifica las entradas, no consulta el reloj,
no realiza solicitudes de red y no utiliza almacenamiento local.

Es compatible con CommonJS y expone `FoxKidsConfigValidator`
en el navegador. En este ultimo entorno, el motor temporal
debe cargarse antes del validador.

El motor temporal implementado en la Etapa 3 permanece intacto.

### Pruebas automatizadas

Archivo: `tests/live-config.test.js`.

Se incorporaron 41 pruebas del validador, incluyendo estructura,
canales, medios, integridad referencial, aptitud audiovisual,
integracion temporal, inmutabilidad, determinismo, compatibilidad
con un entorno de navegador simulado y catalogos reales.

Resultado de la validacion integral:

| Suite | Aprobadas |
|---|---:|
| Motor temporal | 51 |
| Validador de configuracion | 41 |
| Regresion de Shorts | 5 |
| Total | 97 |

No se registraron fallos, cancelaciones ni pruebas omitidas.

Comando de validacion:

```sh
node --test tests/live-config.test.js tests/live-schedule.test.js tests/shorts-access.test.js
```

Los datos sinteticos utilizados en las pruebas permanecen
exclusivamente dentro del archivo de pruebas.

### Limitaciones y pendientes

- Confirmar la identidad y disponibilidad de los canales candidatos.
- Validar la autorizacion y posibilidad de insercion de cada medio.
- Verificar los recursos graficos antes de incorporarlos.
- Incorporar programacion y medios reales previamente verificados.
- Validar la reproduccion efectiva en un navegador real.
- Implementar el controlador, la interfaz y el adaptador audiovisual.

La validacion de configuracion comprueba los estados registrados,
pero no certifica por si misma la disponibilidad externa ni la
autorizacion efectiva de un recurso.

### Cierre tecnico

La Etapa 4 completa la configuracion inicial de los canales
y la infraestructura de validacion de los catalogos.

No se modificaron Shorts, minijuegos, programacion historica
ni la interfaz existente.

La siguiente etapa corresponde a la implementacion del
controlador de Fox Kids Live.

## 17. Implementacion efectiva del controlador Live

### Archivos

- `js/live/live-controller.js`.
- `tests/live-controller.test.js`.

### API publica

El modulo expone `createLiveController(options)` mediante
CommonJS y `FoxKidsLiveController` en el navegador.

Metodos de la instancia:

- `initialize()`: carga y valida los tres catalogos.
- `selectChannel(channelId)`: selecciona un canal permitido.
- `refresh()`: consulta el motor temporal.
- `start()`: inicia las actualizaciones periodicas.
- `stop()`: cancela las actualizaciones periodicas.
- `getState()`: devuelve una copia del estado.
- `dispose()`: cancela el temporizador, invalida cargas
  pendientes y libera los datos internos.

### Dependencias y configuracion

El controlador utiliza `FoxKidsScheduleEngine` y
`FoxKidsConfigValidator`.

Permite inyectar las funciones de carga JSON, reloj,
temporizadores y notificacion de cambios para facilitar
las pruebas y la futura integracion.

El intervalo predeterminado de actualizacion es de 1000 ms.
La inicializacion no inicia automaticamente el temporizador.

La carga predeterminada utiliza `fetch` y las rutas relativas
de los tres catalogos definidos en la seccion 15.

### Estado y ciclo de vida

Estados admitidos:

- `idle`.
- `loading`.
- `ready`.
- `error`.
- `disposed`.

El estado incluye:

- Catalogo de canales.
- Identificador del canal seleccionado.
- Programa actual y proximo.
- Tiempo transcurrido y restante.
- Porcentaje de progreso.
- Medio audiovisual actual, cuando corresponde.
- Informacion de error.

La interfaz recibira las actualizaciones mediante
la funcion `onStateChange`.

### Seleccion y seguridad audiovisual

El controlador selecciona inicialmente el primer canal
que no tenga estado `unavailable`.

Los canales `pending_validation` pueden seleccionarse,
pero no exponen medios para reproduccion.

Los canales desconocidos o no disponibles se rechazan.

La resolucion temporal se delega al motor existente.
La validacion referencial se delega al validador existente.

No se inventa programacion cuando los catalogos estan vacios.

### Temporizadores y concurrencia

- Solo se permite un temporizador activo por instancia.
- Los callbacks obsoletos no actualizan el estado.
- Una nueva inicializacion invalida resultados anteriores.
- Los errores temporales detienen las actualizaciones.
- La liberacion de recursos es idempotente.
- Las copias de estado protegen los datos internos.

Las cargas obsoletas se descartan por generacion.
La implementacion no cancela fisicamente las solicitudes
HTTP pendientes mediante AbortController.

### Pruebas automatizadas

| Suite | Aprobadas |
|---|---:|
| Motor temporal | 51 |
| Validador de configuracion | 41 |
| Controlador Live | 34 |
| Regresion de Shorts | 5 |
| Total | 131 |

Comando de validacion:

```sh
node --test tests/live-controller.test.js tests/live-config.test.js tests/live-schedule.test.js tests/shorts-access.test.js
```

Las pruebas cubren inicializacion, seleccion de canales,
transiciones temporales, progreso, errores, temporizadores,
concurrencia, liberacion de recursos, catalogos reales
y exposicion de la API en un navegador simulado.

### Alcance y pendientes

El controlador no manipula directamente el DOM,
no crea reproductores y no inicia reproduccion audiovisual.

La coordinacion efectiva con la interfaz y el adaptador
audiovisual se incorporara en intervenciones posteriores.

La guia electronica de programacion completa requerira
su correspondiente integracion con el catalogo de horarios.

No se modificaron Shorts, minijuegos, programacion historica,
Time Machine ni Fox Play+.

La siguiente etapa corresponde a la construccion visual
de Fox Kids Live.

## 18. Implementacion efectiva de la interfaz visual

### Archivos

- `index.html`.
- `css/live.css`.

La interfaz se incorpora dentro de la seccion Live existente
de la pagina de inicio.

Los estilos utilizan el prefijo `fkl` para limitar su alcance
y evitar interferencias con los componentes existentes.

### Componentes visuales

- Encabezado Fox Kids Live.
- Selector de Goosebumps, Power Rangers y Marvel HQ.
- Reproductor principal con proporcion 16:9.
- Panel del programa actual.
- Panel del programa siguiente.
- Representacion visual del progreso temporal.
- Estructura inicial de la guia electronica de programacion.

La interfaz conserva la tipografia Audiowide y utiliza
una superficie oscura con acentos cromaticos por canal.

### Distribucion responsive

El contenedor Live tiene un ancho maximo de 1100 px.

En escritorio, una consulta de contenedor permite distribuir
el reproductor y los paneles informativos en columnas
cuando el espacio interno alcanza los 760 px.

En espacios reducidos, la distribucion es vertical.

En movil:

- Selector de canales con desplazamiento horizontal.
- Reproductor ajustado al ancho disponible.
- Paneles informativos apilados.
- EPG con contenedor de desplazamiento horizontal.
- Navegacion inferior existente preservada.

Se realizaron ajustes localizados para corregir los
recortes observados durante la primera revision visual.

### Estados visuales iniciales

Los canales se representan mediante nombres y numeros.
No se incorporan logos pendientes de validacion.

Los selectores permanecen deshabilitados durante esta etapa.

El reproductor muestra un estado de senal pendiente
de validacion, sin iniciar reproduccion audiovisual.

Los paneles y la EPG muestran ausencia de programacion
cuando no existen horarios reales incorporados.

No se crean emisiones, horarios ni medios ficticios.

### Compatibilidad y preservacion

Se conservaron las tarjetas Live anteriores y la
navegacion general de la aplicacion.

No se modificaron:

- Motor temporal.
- Validador de configuracion.
- Controlador Live.
- Catalogos de canales, programacion y medios.
- Shorts.
- Minijuegos.
- Programacion historica.
- Time Machine.
- Fox Play+.

No se incorporaron nuevas dependencias.

### Validacion visual

Se revisaron capturas de escritorio y movil.

La distribucion general de escritorio, el reproductor,
los paneles, la EPG de escritorio y el selector movil
presentaron resultados visuales satisfactorios.

Se verifico visualmente la convivencia con las tarjetas
Live anteriores y la navegacion existente.

Queda pendiente comprobar especificamente el
desplazamiento horizontal de la EPG en movil.

La revision visual no certifica la reproduccion,
la disponibilidad externa ni la integracion funcional.

### Pruebas de regresion

| Suite | Aprobadas | Fallidas |
|---|---:|---:|
| Motor temporal | 51 | 0 |
| Validador de configuracion | 41 | 0 |
| Controlador Live | 34 | 0 |
| Regresion de Shorts | 5 | 0 |
| Total | 131 | 0 |

Las pruebas finalizaron sin fallos, cancelaciones
ni omisiones.

Se verifico mediante SHA256 que los archivos visuales
no fueron modificados durante la ejecucion.

Estas pruebas cubren la logica existente, pero no
sustituyen las pruebas de interfaz en navegador.

### Alcance y siguientes etapas

La Etapa 6 implementa la estructura visual estatica
de Fox Kids Live.

La Etapa 7 incorporara la vinculacion de la interfaz
con el controlador, la seleccion de canales, los estados
temporales y la actualizacion de la EPG.

La reproduccion audiovisual dependera de la validacion
de fuentes, autorizaciones y condiciones de insercion.

La Etapa 8 contemplara la validacion integral en
navegadores reales y la publicacion autorizada.

## 19. Integracion funcional de Fox Kids Live

### Controlador y EPG

El metodo getGuideState() permite consultar el programa actual y el
proximo de cada canal sin modificar el canal seleccionado ni exponer
referencias internas.

### Adaptador de interfaz

El modulo js/live/live-ui.js implementa createLiveUI() y mantiene
separadas las responsabilidades del controlador y del DOM.

La interfaz sincroniza:

- Selector de canales y estado aria-pressed.
- Estados de carga, disponibilidad y error.
- Paneles Ahora y A continuacion.
- Barra de progreso y tiempos transcurrido y restante.
- Guia electronica de programacion de los tres canales.

Los titulos se incorporan mediante textContent, sin utilizar innerHTML.

### Ciclo de vida

La interfaz evita inicializaciones duplicadas.
El metodo dispose() elimina los listeners y libera el controlador
y sus temporizadores.

La integracion en index.html respeta el orden de dependencias:

1. Motor temporal.
2. Validador de configuracion.
3. Controlador Live.
4. Modulo Live UI.
5. Inicializacion de la interfaz.

### Validacion automatizada

| Suite | Aprobadas | Fallidas |
|---|---:|---:|
| Motor temporal | 51 | 0 |
| Validador de configuracion | 41 | 0 |
| Controlador Live | 42 | 0 |
| Interfaz Live | 20 | 0 |
| Regresion de Shorts | 5 | 0 |
| Total | 159 | 0 |

Comando de validacion:

`node --test tests/live-schedule.test.js tests/live-config.test.js tests/live-controller.test.js tests/live-ui.test.js tests/shorts-access.test.js`

Las pruebas de interfaz utilizan el controlador real, un DOM simulado
y datos de prueba independientes de los catalogos reales.

### Validacion en navegador

Se verifico la disponibilidad HTTP de nueve recursos.

El usuario confirmo la seleccion de canales en escritorio y movil,
y el funcionamiento de la EPG movil.

### Alcance y pendientes

Los tres canales conservan el estado pending_validation.
Los catalogos de programacion y medios permanecen vacios.

No se incorporaron emisiones ni medios ficticios.

Queda pendiente la comprobacion visual con programacion activa,
la reproduccion audiovisual con fuentes verificadas y la revision
integral de la navegacion.

La siguiente etapa comprende la validacion integral y una futura
publicacion expresamente autorizada.


## Etapa 8.6 - Integracion del reproductor audiovisual

Fecha: 2026-12-25.

### Modulos implementados

- js/live/media-adapter.js
- js/live/youtube-player.js

### Flujo audiovisual

Schedule Engine -> Live Controller -> Live UI
-> Media Adapter -> YouTube IFrame Player API.

El adaptador recibe el estado del controlador y utiliza
elapsedMs para determinar el desplazamiento inicial del VOD.

Las actualizaciones temporales de un mismo programa no
recrean el reproductor. Los cambios de programa generan
una nueva instancia audiovisual.

Se utiliza un identificador de generacion para descartar
solicitudes asincronas obsoletas.

Los recursos live externos no reciben desplazamiento VOD.

### Pruebas automatizadas incorporadas

- tests/live-media-adapter.test.js: 13 pruebas.
- tests/live-youtube-player.test.js: 4 pruebas.
- Total previsto de regresion: 176 pruebas.

### Validacion audiovisual local

Canal piloto: Goosebumps.

Recursos:

- The Haunted Mask.
  YouTube: D6rn8qXBhqg.
  Duracion: 2637000 ms.

- Welcome to Dead House Part 2.
  YouTube: E7E4_UkcOpk.
  Duracion: 1438000 ms.

Se verifico la reproduccion mediante el reproductor oficial,
el inicio desde el tiempo transcurrido y la transicion
automatica entre ambos episodios.

La prueba integrada utilizo configuraciones temporales
en memoria. No se modificaron los estados persistentes
de autorizacion ni la grilla publica.

### Limitaciones pendientes

- Autorizacion audiovisual sin confirmar.
- Programacion publica sin activar.
- Cambio manual de canal pendiente de validacion.
- Recuperacion ante errores pendiente de validacion.
- Ajustes responsive pendientes.
- Las restricciones de autoplay dependen del navegador.
- La sincronizacion continua ante pausas o desplazamientos
  manuales requiere validacion adicional.

No se modificaron Time Machine, Fox Play+, Shorts
ni los minijuegos.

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
