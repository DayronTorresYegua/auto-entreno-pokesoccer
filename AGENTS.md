# Extensión de entrenamiento de PokeSoccer

La extensión usa Manifest V3 y JavaScript sin compilación. Carga la raíz del proyecto como extensión descomprimida en Brave o Chrome. Después de editar el código, recarga la extensión y la pestaña de PokeSoccer.

## Estructura

| Ruta | Responsabilidad |
| --- | --- |
| `manifest.json` | Define los orígenes y carga `planner.js` antes de `training.js`, que inicializa el planificador. |
| `src/content/planner.js` y `planner.css` | Integran «Planificar entreno» en la pantalla Entreno, muestran las estadísticas y gestionan el orden de las rondas. |
| `src/content/training.js` | Detecta el tablero, ejecuta las pulsaciones y responde a las órdenes del popup. |
| `src/content/shop.js` | Añade los dos controles de compra a la tienda y actualiza el contador a partir del saldo o del inventario. |
| [tests/manual/tienda.md](tests/manual/tienda.md) | Recoge las compras verificadas con Playwright y en la partida de invitado. |
| `src/popup/` | Muestra el estado y el progreso y permite pausar o reanudar la automatización en la pestaña activa. |
| [docs/entrenamientos.md](docs/entrenamientos.md) | Describe las seis modalidades y sus criterios de aceptación. |
| [tests/manual/entrenamientos.md](tests/manual/entrenamientos.md) | Recoge resultados observados en local y en el juego, y las verificaciones pendientes. |

## Comportamiento que se debe conservar

- Una ronda abierta manualmente empieza al aparecer el tablero. En un plan, «Comenzar entrenamiento» ejecuta las asignaciones en orden y espera el resultado y la vuelta a Entreno antes de abrir la siguiente ronda.
- Identifica a cada Pokémon por `data-tp`, incluso si varios comparten nombre. Muestra toda la plantilla, respeta «Omitir» y comprueba la disponibilidad otra vez antes de empezar cada ronda.
- En el desplegable, vincula cada modalidad por `data-ts` con la estadística y el valor que muestra el juego para el Pokémon seleccionado. Si el dato falta, muestra «sin dato».
- Reutiliza el detector que corresponda a cada mecánica. Calcula las pulsaciones sobre la geometría actual del tablero y distingue los turnos consecutivos que reutilizan una casilla o un balón.
- Al pausar desde el popup, detén las pulsaciones y cancela el resto del plan. Reanudar vuelve a activar la detección. Cerrar el minijuego durante la ronda o salir de Entreno también detiene el plan.

## Skills

Lee el `SKILL.md` de la skill que corresponda a la tarea.

| Skill instalada | Cuándo usarla en este proyecto |
| --- | --- |
| `webapp-testing` | Para probar en local el planificador, el popup o los detectores con Playwright. Reproduce los estados observados del juego y revisa la consola si falla una prueba. |
| `web-design-guidelines` | Para revisiones de interfaz o accesibilidad. Comprueba el teclado, el foco, el contraste y la claridad del progreso en el popup y el diálogo del planificador. |
| `security-best-practices` | Cuando se pida expresamente una revisión de seguridad o ayuda para implementar una función de forma segura. Revisa los orígenes y permisos del manifiesto, los mensajes del popup y los datos leídos de la página. |
| `git-commit` | Cuando el usuario pida crear un commit o dividir los cambios en varios. Revisa el diff y agrupa los archivos por cambio funcional. Usa Conventional Commits, por ejemplo `feat(entreno): muestra la estadística de cada modalidad`. Si solo se pide un mensaje, responde con la propuesta. |
| `find-skills` | Cuando el usuario pida buscar una skill. Comprueba su nombre, procedencia y adecuación a la tarea antes de recomendarla. |

## Verificación

- Para cambios en detectores, prueba las modalidades afectadas en dos tamaños de ventana. Comprueba los turnos repetidos, las pulsaciones en ambos sentidos de la barra y el cese de las pulsaciones al pausar o cerrar la ronda, según la mecánica.
- Para cambios en el planificador, incluye dos Pokémon del mismo nombre con valores distintos, uno omitido y otro que ya entrenó. Comprueba las seis estadísticas con teclado y ratón y ejecuta dos asignaciones consecutivas con modalidades distintas.
- Para cambios en la tienda, comprueba el lote de diez con saldo suficiente y parcial. En la compra general, verifica una unidad por artículo, la inclusión del fósil y el cepillo y la exclusión de sobres, megapiedras y **Descubrir fósil**. Comprueba los controles después de que el juego regenere las tarjetas.
- Inspecciona los controles del juego con las herramientas del navegador. Registra el entorno, el resultado y el tamaño de ventana en `tests/manual/`. Para confirmar una modalidad o un plan en PokeSoccer, completa la ronda o la secuencia en el juego y anota el resultado que muestra.

## Documentación de funcionalidades

Con cada funcionalidad nueva, actualiza `GUIA.md` con los pasos de uso y actualiza `INSTALATION.md` cuando cambien los pasos o los requisitos de instalación. Mantén en `README.md` un resumen del proyecto y enlaces a ambas guías.
