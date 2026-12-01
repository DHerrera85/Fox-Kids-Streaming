# Fox Kids App - Plataforma de Televisión y Streaming

![Fox Kids Preview](docs/preview.png)

## Descripción general

Fox Kids App es un proyecto independiente y no oficial que
imagina cómo habría evolucionado Fox Kids Latinoamérica
en la era del streaming.

Combina la estética histórica del canal con una experiencia
digital de televisión simulada, series, programación
histórica, videos promocionales y minijuegos individuales.

Sitio web:
https://dherrera85.github.io/Fox-Kids-Streaming/

## Funcionalidades existentes

### Series y contenido audiovisual

- Catálogo de series clásicas.
- Fichas individuales con información de las producciones.
- Galerías horizontales organizadas por categorías.
- Búsqueda y filtros.
- Shorts y videos promocionales.

### Experiencia televisiva

- Sección Ahora en Vivo.
- Horarios de programación.
- Programaciones históricas.
- Información sobre próximos programas.
- Distribución adaptable de las tarjetas de Ahora en Vivo.
- Retiro de transmisiones que dejaron de estar disponibles.

### Minijuegos

#### Digi-Training Arena

- Tres etapas: velocidad, memoria y reflejos.
- Sistema de puntos por rendimiento.
- Rotación automática de etapas finales.
- Sonido y retroalimentación háptica.
- Puntos: 50 o más según desempeño.

#### Marvel Combat Simulator

- Sistema de combate por turnos.
- Cuatro héroes jugables y seis villanos.
- Ataque, ataque especial y defensa.
- Tres rondas de dificultad progresiva.
- Tres fondos de batalla dinámicos.
- Registro de batalla en tiempo real.
- Sistema de puntos: entre 50 y 80.
- Progresión entre rondas con conservación de la salud del jugador.
- Presentación animada de rondas con estética arcade y sonido.
- Selección de héroes adaptable a dispositivos móviles.
- Arena de combate optimizada para aprovechar el espacio vertical.
- Barras de salud y energía con valores numéricos legibles.
- Registro de combate con desplazamiento interno.
- Interfaz validada en escritorio y celular real.

## Estado de desarrollo

### Estabilización de funcionalidades existentes

Actualización: 30 de noviembre de 2026.

| Funcionalidad | Estado |
| --- | --- |
| Navegación y carruseles | Optimizado |
| Tarjetas de Ahora en Vivo | Optimizado |
| Marvel Combat Simulator | Validado |
| Digi-Training Arena | Implementado, revisión pendiente |
| Capturas de documentación | Actualización pendiente |

Marvel Combat Simulator fue probado en siete resoluciones
de navegador y aprobado visualmente en un celular real.

La progresión hasta la tercera ronda fue comprobada.
El flujo de victoria completa fue validado mediante
pruebas controladas.

Antes de iniciar las nuevas fases del MVP 2.0,
se completará la revisión de las funcionalidades existentes.

## MVP 2.0

El próximo ciclo de desarrollo se concentra en tres fases.

| Fase | Funcionalidad | Estado |
| --- | --- | --- |
| 1 | Fox Kids Live | Pendiente |
| 2 | Time Machine | Pendiente |
| 3 | Fox Play+ | Pendiente |

### Fox Kids Live

Motor de programación dinámica y canales virtuales
que simulen la experiencia de televisión lineal.

### Time Machine

Recreación interactiva de programaciones históricas
mediante el motor de programación.

### Fox Play+

Prototipo funcional de streaming bajo demanda integrado
con las fichas de series y el reproductor existente.

Permitirá explorar temporadas y episodios de demostración,
sin alojar episodios completos. La reproducción se limitará
a avances, openings o fragmentos autorizados.

El alcance detallado se encuentra en MVP.md.
Las propuestas adicionales se registran en BACKLOG.md.

## Identidad visual

- Estética inspirada en Fox Kids Latinoamérica.
- Esquema de colores naranja y rojo.
- Tipografía Audiowide.
- Navegación lateral responsive.
- Galerías y carruseles horizontales.
- Controles de carruseles optimizados para evitar superposiciones con la cabecera.
- Categorías Super Sentai, Invasión Anime,
  Live Action, Comedy y Marvel.

## Arquitectura técnica

- HTML5.
- CSS3 con diseño responsive.
- JavaScript vanilla.
- Flickity para carruseles.
- Web Audio API.
- Vibration API.
- Archivos JSON estáticos.
- GitHub Pages.

## Archivos principales

| Archivo | Función |
| --- | --- |
| index.html | Página principal |
| series.html | Catálogo de series |
| serie.html | Fichas individuales |
| player.html | Reproductor audiovisual |
| shorts.html | Videos cortos |
| programacion-historia.html | Programaciones históricas |
| digi-training-arena.html | Minijuego de entrenamiento |
| marvel-combat-simulator.html | Simulador de combate |
| data/search-index.json | Índice de series y videos |
| img/games/combat-simulator/ | Recursos del simulador |

## Documentación del proyecto

- [PRODUCT_VISION.md](PRODUCT_VISION.md): visión del producto.
- [MVP.md](MVP.md): alcance y seguimiento del desarrollo.
- [BACKLOG.md](BACKLOG.md): propuestas futuras.
- [AGENTS.md](AGENTS.md): instrucciones de desarrollo.
- [Documentación técnica e histórica](docs/).

## Metodología de desarrollo

- MVP de alcance cerrado.
- Desarrollo incremental.
- Una funcionalidad principal a la vez.
- Preservación de funcionalidades existentes.
- Validación en móvil y escritorio.
- Commits específicos e independientes.

## Despliegue

- Plataforma: GitHub Pages.
- Rama de publicación: gh-pages.
- Actualización automática mediante push a gh-pages.

## Aviso

Proyecto independiente de homenaje y experimentación.
No constituye una plataforma oficial de Fox Kids.
