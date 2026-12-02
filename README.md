# Autoentreno para PokeSoccer

Extensión para Chrome y Brave que completa los minijuegos de entrenamiento de PokeSoccer. Puedes automatizar una ronda individual o elegir qué estadística quieres mejorar en cada Pokémon de la plantilla y ejecutar el plan con un solo inicio.

## Instalación rápida

Descarga y extrae el ZIP del proyecto, o usa tu copia local del repositorio. Abre `chrome://extensions` o `brave://extensions`, activa **Modo de desarrollador** y pulsa **Cargar descomprimida**. Elige la carpeta que contiene `manifest.json` y abre o recarga PokeSoccer.

Cuando apliques una actualización, pulsa **Recargar** en la ficha de la extensión y vuelve a cargar la pestaña del juego. Consulta los pasos completos en la [guía de instalación y actualización](INSTALATION.md).

## Cómo funciona

### Entrenamiento individual

Desde **Entreno**, elige un Pokémon y abre un minijuego. Con la extensión activa y la pestaña visible, las pulsaciones empiezan en cuanto aparece el tablero. Puedes consultar en el popup si la extensión está esperando o si hay una ronda en curso.

### Entrenamiento de plantilla

Pulsa **Planificar entreno** para ver toda la plantilla. Cada desplegable muestra las modalidades, la estadística que mejora cada una y el valor actual de ese Pokémon. Puedes elegir **Omitir** para saltarte un jugador. Los que ya entrenaron esa jornada aparecen deshabilitados.

Si quieres rellenar el plan de una vez, pulsa **Realizar entreno recomendado**. La extensión busca la estadística más baja entre las prioritarias para cada posición que aún puedan mejorar. Si ninguna prioritaria puede mejorar, busca entre las demás. Si todas están al máximo, selecciona **Omitir**. Por ejemplo, para un delantero centro compara Ataque y Regate. Puedes ajustar las selecciones antes de empezar.

Pulsa **Comenzar entrenamiento** y mantén visible la pestaña. La extensión completa las rondas en orden y muestra el progreso en el popup. Desde ahí puedes **Pausar** para detener las pulsaciones y cancelar las rondas pendientes. **Reanudar** vuelve a activar la detección de minijuegos.

Consulta los pasos completos y los controles en la [guía de uso](GUIA.md).

## Modalidades disponibles

| Modalidad | Estadística que mejora |
| --- | --- |
| Atrapa balones | Velocidad |
| Slalom | Regate |
| Paradas | Paradas |
| Muro | Defensa |
| Tiros libres | Ataque |
| Pases precisos | Pase |

Consulta cómo funciona cada minijuego en la [especificación de entrenamientos](docs/entrenamientos.md).

## Pruebas y contribuciones

Las pruebas locales en Brave cubren las tres mecánicas de los minijuegos y el flujo del planificador. Para ver qué se probó en local, qué se observó en PokeSoccer y qué queda por comprobar, consulta el [registro de pruebas](tests/manual/entrenamientos.md).

Si quieres informar de un fallo, indica el navegador, la versión de la extensión y la modalidad o el paso del plan en que ocurrió. Consulta la [guía de contribución](CONTRIBUTING.md).
