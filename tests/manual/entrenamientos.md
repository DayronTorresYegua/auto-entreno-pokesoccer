# Verificación de entrenamientos

## Prueba local en Brave

Se ejecutaron los tres controladores de entrenamiento del cliente web 1.1.256 en páginas locales con Playwright. La prueba usó el script de contenido de la extensión, estilos simplificados, mensajes simulados del popup y un marcador local.

| Modalidades que comparten controlador | 800 × 720 | 1280 × 720 |
| --- | --- | --- |
| Paradas y Muros | 10 de 10 | 10 de 10 |
| Atrapa balones y Slalom | 32 balones | 32 balones |
| Tiros libres y Pases precisos | 8 de 8 | 8 de 8 |

En Paradas se iluminó la misma casilla en los diez turnos. El controlador de balones utiliza 20 como referencia para la puntuación máxima. También se comprobó que la extensión pasa a estado detenido al terminar, al enviar la orden de parada y al retirar el tablero.

## Comprobación pendiente en PokeSoccer

1. Carga la raíz del proyecto como extensión descomprimida, recarga la pestaña de PokeSoccer y abre un entrenamiento.
2. Comprueba que empieza automáticamente con el popup cerrado. Anota el marcador final y el tamaño de ventana para cada una de las seis modalidades. En tiros y pases observa aciertos en ambos sentidos.
3. Repite con otro tamaño de ventana. Detén una ronda desde el popup y cierra otra desde el juego. Comprueba que cesan las pulsaciones al salir. Con la extensión en pausa, abre otra ronda y comprueba que espera a «Reanudar». Con la extensión activa, comprueba que inicia la siguiente ronda automáticamente.
