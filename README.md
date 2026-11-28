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
