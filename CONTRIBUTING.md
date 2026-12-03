# Contribuir a Autoentreno para PokeSoccer

## Informar de un fallo

Indica el navegador y su versión, la versión de la extensión y los pasos para reproducir el fallo. Para entrenamientos, incluye la modalidad, el estado del popup y lo observado en el tablero. Para compras, indica el objeto, el botón usado, el saldo inicial y el número de unidades que muestra la tienda al terminar.

## Preparar un cambio

Haz un fork, clónalo y crea una rama para tu cambio. Carga la raíz del proyecto como extensión descomprimida siguiendo el [README](README.md). El proyecto utiliza JavaScript y Manifest V3 y se carga directamente desde los archivos fuente.

El detector y las pulsaciones están en `src/content/training.js`. Los controles de pausa y reanudación están en `src/popup/`. Consulta las [mecánicas y criterios de aceptación](docs/entrenamientos.md) al modificar un detector.

La tienda se integra en `src/content/shop.js`. El juego reconstruye las tarjetas después de comprar. Al modificar las compras por lote, conserva el identificador de cada artículo y busca su botón actual antes de cada unidad.

## Comprobar y enviar

Desde la raíz, comprueba la sintaxis con Node.js y Python 3.

```sh
node --check src/content/shop.js
node --check src/content/training.js
node --check src/popup/popup.js
python3 -m json.tool manifest.json
```

Recarga la extensión y la pestaña tras cada cambio. Sigue el [protocolo de pruebas](tests/manual/entrenamientos.md) para las modalidades afectadas. Para cambios en las compras, consulta los escenarios del [registro de la tienda](tests/manual/tienda.md). En el pull request indica qué cambiaste, qué probaste en local y qué resultados observaste en el juego.
