# PokeSoccer | Extensión para automatizar entrenamientos

## Objetivo

Permitir que el usuario abra un entrenamiento individual o prepare un plan desde la pantalla Entreno. El plan muestra toda la plantilla, permite asignar una modalidad a cada Pokémon disponible y ejecuta las rondas seleccionadas con un solo inicio. Antes de cada ronda se vuelve a comprobar la disponibilidad del jugador mediante su identificador.

## Reglas y comportamiento esperado

- **Atrapa balones y Slalom**\
  Los balones aparecen en distintas posiciones del área de juego. La extensión debe localizar cada balón visible y pulsar en su centro. Si el juego reutiliza el mismo elemento para el siguiente balón, el detector debe reconocer su nueva aparición o posición.

- **Paradas y Muros**\
  Hay seis rectángulos y uno se ilumina. La extensión debe reconocer el rectángulo iluminado y pulsarlo una sola vez en cada turno. Dos turnos seguidos pueden requerir pulsar el mismo rectángulo, así que conviene identificar el inicio de cada turno.

- **Tiros libres y Pases precisos**\
  Una barra vertical se desplaza de lado a lado. Cuando la barra entra en la zona de otro color, la extensión debe pulsar el botón de chutar. El objetivo del clic es el botón. Hay que detectar la posición de la barra y los límites de la zona en cada intento, y comprobar que el juego registra el acierto tanto a la ida como a la vuelta.

## Cómo abordar la implementación

1. Abrir Paradas o Muros e inspeccionar el área de entrenamiento con las herramientas del navegador. Si las casillas son elementos HTML, comprobar qué clase, atributo o estilo identifica la iluminada. Si el juego las dibuja en un canvas, comprobar si se puede leer visualmente el cambio de color.
2. Probar una sola pulsación. Confirmar que el juego la reconoce mediante un cambio visible, como el avance del turno o del marcador. La estructura de la pantalla y la aceptación de clics generados por una extensión están pendientes de verificación.
3. Repetir la inspección para los balones y la barra. Calcular las posiciones a partir del área de juego actual para que el detector siga funcionando al redimensionar la ventana. Para la barra, medir la posición en cada fotograma mientras dure el intento.
4. Añadir controles de inicio y parada. Al salir del entrenamiento, terminar la ronda o perder la referencia del área de juego, cancelar las pulsaciones pendientes. Para el modo de plantilla, comprobar la disponibilidad de cada Pokémon antes de iniciar su turno. La guía del juego indica que cada Pokémon puede entrenar una vez por jornada.

## Criterios de aceptación

- Completar una ronda de cada uno de los seis minijuegos y comprobar el resultado que muestra el juego.
- Verificar que se reconocen balones sucesivos y que cada rectángulo iluminado recibe una sola pulsación por turno.
- Comprobar que los tiros y pases se registran dentro de la zona objetivo en ambos sentidos de movimiento.
- Repetir las pruebas con dos tamaños de ventana y comprobar que, tras detener la extensión o cerrar el minijuego, cesan los clics.

## Referencias

Las mecánicas de los seis minijuegos proceden de la descripción del usuario. La guía oficial explica la frecuencia de entrenamiento y cómo se obtienen los puntos de estadística.

[Guía de entrenamiento de PokeSoccer](https://pokesoccer.com/guias/entrenamiento-y-objetos/)
