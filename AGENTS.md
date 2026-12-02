# PokeSoccer Extension

El proyecto es una extensión de navegador para completar los minijuegos de entrenamiento de PokeSoccer. En la primera versión, el usuario abre el entrenamiento y la extensión comienza automáticamente. La opción «Entrenar plantilla» queda para después de validar las seis modalidades.

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| [docs/entrenamientos.md](docs/entrenamientos.md) | Especificación de las modalidades, plan de implementación y criterios de aceptación. |
| `src/content/` | Detección del minijuego y ejecución de las pulsaciones en la pestaña del juego. |
| `src/popup/` | Interfaz de la extensión con los controles de inicio y parada. |
| `tests/manual/` | Pasos de prueba y observaciones de las rondas verificadas en el navegador. |

La extensión usa Manifest V3 y JavaScript sin compilación. Carga la raíz del proyecto como extensión descomprimida en un navegador Chromium. Recarga PokeSoccer y abre el entrenamiento elegido. La extensión espera desde la carga de la pestaña y vuelve a esperar tras cada ronda. El popup permite pausar y reanudar la automatización en esa pestaña.

## Pautas de trabajo

- Empieza por Paradas o Muros. Comprueba si el tablero usa elementos HTML o canvas e identifica qué cambio visible confirma que el juego registró una pulsación.
- Comparte la detección entre modalidades cuando la estructura observada en el juego coincida. Calcula las posiciones con respecto al área de juego actual y distingue los turnos consecutivos que reutilizan el mismo elemento.
- Haz que la parada, el fin de ronda y la salida del minijuego cancelen cualquier pulsación pendiente.
- Registra en `tests/manual/` el resultado observado para cada modalidad, las comprobaciones con dos tamaños de ventana y el comportamiento al detener la extensión o cerrar el minijuego. Usa los criterios de aceptación de la especificación.

## Uso de skills

Antes de aplicar una skill, localiza y lee su `SKILL.md` en el catálogo de la sesión. Elige la skill según el trabajo que se vaya a hacer.

| Skill | Cuándo y cómo usarla |
| --- | --- |
| `webapp-testing` | Cuando haya código del popup o de los detectores que se pueda ejecutar localmente. Usa Playwright con una página de prueba que reproduzca los estados observados del minijuego. Comprueba el inicio y la parada, los turnos consecutivos, ambos sentidos de la barra y el cambio de tamaño. Revisa la consola si falla una prueba. |
| `web-design-guidelines` | Cuando se solicite una revisión del popup. Revisa el código de la interfaz y comprueba el uso con teclado, la visibilidad del foco, el contraste y que el estado de la automatización sea comprensible. |
| `security-best-practices` | Cuando se solicite expresamente una revisión de seguridad o ayuda para implementar la extensión de forma segura. Revisa el JavaScript o TypeScript, incluidos los permisos y orígenes del manifiesto, los mensajes entre el popup y el script de contenido y el tratamiento de los datos de la página. |

La inspección inicial del juego se realiza con las herramientas del navegador. Registra en `tests/manual/` qué comportamientos se comprobaron en local y cuáles se confirmaron en PokeSoccer. Para validar una modalidad, completa una ronda en el juego y comprueba el resultado que muestra.
