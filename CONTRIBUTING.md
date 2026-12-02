# Contribuir a Autoentreno para PokeSoccer

## Informar de un fallo

Abre una incidencia indicando el navegador y su versión, la versión de la extensión, la modalidad y el estado que muestra el popup. Describe los pasos, el resultado esperado y lo que observaste en el tablero o marcador.

## Preparar un cambio

Haz un fork, clónalo y crea una rama para tu cambio. Carga la raíz del proyecto como extensión descomprimida siguiendo el [README](README.md). El proyecto utiliza JavaScript y Manifest V3 y se carga directamente desde los archivos fuente.

El detector y las pulsaciones están en `src/content/training.js`. Los controles de pausa y reanudación están en `src/popup/`. Consulta las [mecánicas y criterios de aceptación](docs/entrenamientos.md) al modificar un detector.

## Comprobar y enviar

Desde la raíz, comprueba la sintaxis con Node.js y Python 3.

```sh
node --check src/content/training.js
node --check src/popup/popup.js
python3 -m json.tool manifest.json
```

Recarga la extensión y la pestaña tras cada cambio. Sigue el [protocolo de pruebas](tests/manual/entrenamientos.md) para las modalidades afectadas. En el pull request indica qué cambiaste, qué probaste en local y qué resultados observaste en el juego.
