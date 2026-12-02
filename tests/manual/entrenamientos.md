# Verificación de entrenamientos

## Planificador de plantilla

En una prueba local de Brave a 800 × 720 y 1280 × 720, la recomendación eligió Defensa para un delantero con Ataque y Regate al 99, omitió al jugador con todas las estadísticas al 99 y conservó la prioridad de Ataque para otro delantero con margen de mejora. En ambos tamaños, el detector también registró un disparo con una diana dimensionada por CSS y un botón cuyo elemento interno recibe la pulsación.

En Brave a 800 × 720 y 1280 × 720, una prueba local completó dos rondas consecutivas de Atrapa balones con Entreno oculto durante cada ronda, un tablero sin contador de turnos y un botón de resultado presente pero oculto hasta el acierto. Ambas pulsaciones se registraron y el plan mostró dos rondas completadas.

En una prueba local de Brave, «Realizar entreno recomendado» asignó Tiros libres y Slalom a dos delanteros del mismo nombre con valores distintos de Ataque y Regate. Asignó Paradas al portero y dejó deshabilitado al jugador ya entrenado. Tras cambiar al portero a «Omitir» y pulsar «Comenzar entrenamiento», el plan completó las dos asignaciones de los delanteros en orden.

En una partida de invitado de PokeSoccer 1.1.259 se inspeccionó la pantalla Entreno con once jugadores. Dos Dugtrio tenían identificadores distintos. Al seleccionar un jugador aparecieron las seis modalidades. En una ronda manual de Paradas sin pulsaciones, el juego mostró 0/10 y «Volver al entrenamiento». Tras volver, el jugador figuraba deshabilitado al final de la lista.

En Brave con Playwright se reprodujeron esos controles en local a 800 × 720 y 1280 × 720. En ambos tamaños el plan mostró cuatro filas, bloqueó la de un jugador indisponible y completó dos rondas consecutivas con jugadores del mismo nombre, uno en Paradas y otro en Muro. El jugador omitido quedó sin entrenar. La prueba reutilizó la misma casilla en dos turnos consecutivos. También se comprobó que pausar desde el popup (orden simulada), salir de Entreno antes de abrir la ronda y cerrar el minijuego durante la ronda detienen el plan.

Queda pendiente ejecutar un plan completo con la extensión cargada en una partida real y comprobar las mejoras que registra el juego.

## Prueba local en Brave

En un tablero local de tiros con botón que escucha `click` y sin contador de turno, se comprobó la entrada de la mira por ambos extremos de la zona. A 800 × 720 y 1280 × 720 registró un disparo por entrada y ninguno fuera de la zona ni tras pausar.

Se probaron también las tres mecánicas con un tablero oculto anterior al activo en el DOM y los controles inicialmente por debajo de la ventana. A 800 × 720 y 1280 × 720 se registraron dos pulsaciones en cada mecánica: la misma casilla en turnos consecutivos, un balón reutilizado en una posición nueva y dos pasos de la mira por la diana en sentidos opuestos. Esta comprobación utiliza una página local.

Se ejecutaron los tres controladores de entrenamiento del cliente web 1.1.256 en páginas locales con Playwright. La prueba usó el script de contenido de la extensión, estilos simplificados, mensajes simulados del popup y un marcador local.

| Modalidades que comparten controlador | 800 × 720 | 1280 × 720 |
| --- | --- | --- |
| Paradas y Muros | 10 de 10 | 10 de 10 |
| Atrapa balones y Slalom | 32 balones | 32 balones |
| Tiros libres y Pases precisos | 8 de 8 | 8 de 8 |

En Paradas se iluminó la misma casilla en los diez turnos. El controlador de balones utiliza 20 como referencia para la puntuación máxima. También se comprobó que la extensión pasa a estado detenido al terminar, al enviar la orden de parada y al retirar el tablero.

## Comprobación pendiente en PokeSoccer

En la prueba de regresión de Tiros libres se ejecutó el controlador `gKick` del juego en Brave con Playwright, alternando la diana a izquierda y derecha. Tanto a 800 × 720 como a 1280 × 720, el controlador registró 8/8 aciertos con exactamente una pulsación por turno, incluida la primera sin intervención manual. En otra ronda se comprobó que pausar antes del primer tiro impedía las pulsaciones, reanudar permitía chutar y retirar el tablero detenía las pulsaciones. Estas pruebas se realizaron en una página local.

1. Carga la raíz del proyecto como extensión descomprimida, recarga la pestaña de PokeSoccer y abre un entrenamiento.
2. Comprueba que empieza automáticamente con el popup cerrado. Anota el marcador final y el tamaño de ventana para cada una de las seis modalidades. En tiros y pases observa aciertos en ambos sentidos.
3. Repite con otro tamaño de ventana. Detén una ronda desde el popup y cierra otra desde el juego. Comprueba que cesan las pulsaciones al salir. Con la extensión en pausa, abre otra ronda y comprueba que espera a «Reanudar». Con la extensión activa, comprueba que inicia la siguiente ronda automáticamente.
