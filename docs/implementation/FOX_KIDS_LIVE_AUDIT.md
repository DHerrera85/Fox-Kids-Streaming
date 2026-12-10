# Fox Kids Live - Auditoría técnica

Fecha: 10 de diciembre de 2026.

## 1. Objetivo

Relevar los recursos, componentes y funcionalidades existentes
antes de diseñar la arquitectura de Fox Kids Live.

La auditoría no implica la implementación del motor de programación
ni modificaciones en las funcionalidades existentes.

## 2. Entorno técnico

- Repositorio: DHerrera85/Fox-Kids-Streaming.
- Rama: gh-pages.
- Commit de referencia: 1585c22.
- Publicación: GitHub Pages.
- Arquitectura: aplicación web estática.
- Tecnologías: HTML, CSS y JavaScript.
- Entorno de desarrollo: Visual Studio Code y PowerShell.
- Node.js disponible para pruebas automatizadas.
- FFmpeg y FFprobe disponibles para análisis audiovisual.

## 3. Inventario general

- 429 archivos registrados en Git.
- 13 archivos HTML.
- 8 archivos JavaScript.
- 3 archivos CSS.
- 3 archivos JSON.
- 289 imágenes.
- 71 archivos MP4 registrados en Git.
- 72 archivos MP4 disponibles localmente.

## 4. Programación existente

### index.html

- Sección Ahora en Vivo.
- Tarjetas de programación con información estática.
- Paneles de información de programas.
- Referencias a transmisiones externas de YouTube.
- Sistema de vistas y navegación responsive.

### programacion-historia.html

- Programaciones históricas incorporadas al HTML.
- Horarios, títulos e imágenes.
- Potencial reutilización futura en Time Machine.
- No modificar durante la implementación inicial de Live.

### js/shorts-rotation.js

- Rotación semanal de contenidos.
- Cálculos temporales mediante fechas.
- Antecedente de lógica modular.
- No reutilizar directamente su aleatoriedad para emisiones
  que requieran consistencia temporal.

## 5. Reproductores existentes

- player.html: reproductor HTML5 independiente.
- index.html: reproductor integrado de Shorts.
- serie.html: reproducción y administración de colas.
- shorts.html: reproducción y transición entre contenidos.
- shorts-video-preview.js: previsualizaciones.

Componentes potencialmente reutilizables:

- Elemento HTML5 video.
- Eventos timeupdate y ended.
- Controles de reproducción.
- Barras de progreso.
- Administración de colas.

No se identificó un motor central de sincronización televisiva.

Observación de mantenimiento:

player.html recibe rutas mediante parámetros de URL y no
presenta una validación de acceso centralizada identificada.

Evaluar esta posible vía alternativa de reproducción sin
interferir con el desarrollo de Fox Kids Live.

Las restricciones de acceso del cliente no constituyen
protección real de archivos publicados en GitHub Pages.

## 6. Recursos audiovisuales

### Inventario técnico

- 72 archivos analizados mediante FFprobe.
- Duración local total: aproximadamente 31 minutos y 34 segundos.
- Material registrado sin previews: 69 videos.
- Duración registrada sin previews: aproximadamente 29 minutos.
- Contenedor: MP4.
- Códec de video: H.264.
- Códec de audio: AAC.
- Resoluciones y proporciones diversas.

Preservar las proporciones originales de los videos.

### Catálogo centralizado

Archivo: js/shorts-catalog.js.

- 69 contenidos.
- 61 gratuitos.
- 8 desbloqueables.
- 69 identificadores únicos.
- 69 rutas únicas.
- Sin referencias audiovisuales inexistentes.
- Sin miniaturas inexistentes.
- Todos los contenidos registrados en Git.

Distribución de contenidos gratuitos:

- 40 promos estadounidenses.
- 17 promos latinoamericanas.
- 4 openings.

Preservar los umbrales y las restricciones de los ocho
contenidos desbloqueables.

### Recursos excluidos

- Dos previews de Cybersix.
- transformers-promo-2002.mp4: archivo local excluido de Git.

No eliminar ni modificar estos recursos durante esta fase.

### Limitaciones

El material local es insuficiente para sostener una emisión
continua de episodios completos.

Distinguir entre la duración de los bloques de programación
y la duración efectiva de los recursos audiovisuales.

## 7. Propuesta provisoria de Live TV

Utilizar inicialmente tres fuentes temáticas de YouTube:

### Goosebumps

https://www.youtube.com/@Goosebumps-Classic

Referencia existente en index.html:

https://www.youtube.com/watch?v=eK77jSvufRk

### Power Rangers

https://www.youtube.com/@PowerRangersOfficial

Referencia existente en index.html:

https://www.youtube.com/watch?v=eSP5L0z7JPI

### Marvel HQ - identidad provisoria

https://www.youtube.com/channel/UCxwitsUVNzwS5XBSC5UQV8Q

La identidad del tercer canal, su contenido y su disponibilidad
deberán verificarse antes de la implementación.

### Criterios de integración

- Evaluar videos, transmisiones y listas de reproducción.
- Priorizar fuentes oficiales y contenidos autorizados.
- Verificar disponibilidad y permisos de inserción.
- Evaluar YouTube IFrame Player API.
- Contemplar restricciones regionales y de reproducción automática.
- No descargar ni alojar episodios completos.
- No eludir restricciones de las plataformas.
- No incorporar contenidos sin autorización.
- Permitir reemplazar las fuentes audiovisuales posteriormente.
- Evaluar otras listas de reproducción en futuras intervenciones.

Las fuentes iniciales no reemplazan el objetivo de implementar
un motor de programación dinámica.

## 8. Componentes visuales reutilizables

- Sidebar colapsable.
- Navegación inferior móvil.
- Sistema de vistas.
- Tarjetas de canales.
- Tipografía Audiowide.
- Identidad visual retro de Fox Kids.
- Recursos gráficos existentes.
- Componentes responsive.

Tomar como referencia el mockup conceptual de Live TV:

- Selector superior de tres canales.
- Reproductor principal.
- Panel Ahora en pantalla.
- Panel A continuación.
- Barra de progreso.
- Guía electrónica de programación.

La adaptación visual definitiva corresponde a la etapa
de diseño de arquitectura e implementación.

## 9. Pruebas automatizadas

Archivo: tests/shorts-access.test.js.

Resultado: cinco pruebas aprobadas, sin errores.

- Integridad del catálogo.
- Correspondencia de umbrales.
- Validación de saldos simulados.
- Correspondencia entre identificadores y rutas.
- Lectura del saldo sin modificar al usuario.

Preservar estas pruebas durante el desarrollo de Live.

## 10. Mantenimientos pendientes

Registrar sin ampliar el alcance de Fox Kids Live:

- Digi-Training Arena: continuar mantenimiento documentado.
- Marvel Combat Simulator: revisión y estabilización de
  las mecánicas existentes.
- Sistema de puntos: revisión de consistencia e integración.
- player.html: evaluar validación de acceso a contenidos.

No iniciar estas intervenciones como parte de Live TV.

## 11. Conclusiones

La aplicación dispone de componentes reutilizables suficientes
para comenzar el diseño de arquitectura de Fox Kids Live.

No se identificaron impedimentos técnicos para iniciar
dicha etapa.

Quedan pendientes las verificaciones de disponibilidad,
autorización e inserción de los recursos externos.

El motor deberá diseñarse de manera modular y reutilizable,
con independencia entre programación, fuentes audiovisuales
y presentación.

## 12. Estado de la auditoría

- [x] Inventario general.
- [x] Programación existente.
- [x] Reproductores.
- [x] Catálogos y recursos audiovisuales.
- [x] Componentes reutilizables y dependencias.
- [x] Consolidación de conclusiones.
- [x] Validación final de la documentación.

Próxima etapa: diseño de arquitectura de Fox Kids Live.

No iniciar Time Machine ni Fox Play+ hasta completar
la Fase 1.
