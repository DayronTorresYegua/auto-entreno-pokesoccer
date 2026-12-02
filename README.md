# Autoentreno para PokeSoccer

Extensión para Chrome y Brave que completa el minijuego de entrenamiento que abras en PokeSoccer. Elige el Pokémon y la modalidad en el juego. La extensión espera en la pestaña y empieza al aparecer el tablero.

## Instalación

1. [Descarga la extensión en ZIP](https://github.com/DayronTorresYegua/auto-entreno-pokesoccer/archive/refs/heads/main.zip) y extrae su contenido en una carpeta que puedas conservar.
2. Abre `chrome://extensions` en Chrome o `brave://extensions` en Brave. Activa **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y selecciona la carpeta extraída que contiene `manifest.json`.
4. Abre o recarga [PokeSoccer](https://pokesoccer.com/). Antes de elegir un entrenamiento, abre el popup de la extensión y comprueba que indica **Activo · Esperando entrenamiento**.

## Entrenar

En **Entreno**, pulsa **Planificar entreno** para ver toda la plantilla. Elige una modalidad por Pokémon o deja **Omitir**. Los que ya entrenaron esta jornada aparecen deshabilitados.

Pulsa **Comenzar entrenamiento** una vez y mantén visible la pestaña. La extensión completa las rondas en orden y muestra el progreso en el popup. Al terminar, puedes consultar el total en Entreno. **Pausar** desde el popup detiene las pulsaciones y cancela el resto del plan.

Con la pestaña del juego visible, abre **Atrapa balones**, **Slalom**, **Paradas**, **Muros**, **Tiros libres** o **Pases precisos**. Puedes cerrar el popup. Al terminar la ronda, la extensión queda lista para la siguiente. Usa **Pausar** y **Reanudar** en el popup para controlar la automatización en esa pestaña.

La extensión actúa sobre los controles visibles del juego. Las pruebas locales cubren las tres mecánicas compartidas por las seis modalidades. Los resultados y las comprobaciones pendientes en partidas reales se recogen en el [registro de pruebas](tests/manual/entrenamientos.md).

## Actualizar

Descarga y extrae de nuevo el ZIP, sustituye los archivos en la carpeta que cargaste y pulsa **Recargar** en la ficha de la extensión. Después recarga la pestaña del juego.

Para informar de un fallo o proponer un cambio, consulta la [guía de contribución](CONTRIBUTING.md).
