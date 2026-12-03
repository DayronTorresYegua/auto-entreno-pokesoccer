# Autoentreno para PokeSoccer

Extensión para Chrome y Brave que completa los minijuegos de PokeSoccer, planifica entrenamientos, equipa a la plantilla y añade compras por lote en Tienda.

## Instalación rápida

Descarga y extrae el ZIP del proyecto, o usa tu copia local del repositorio. Abre `chrome://extensions` o `brave://extensions`, activa **Modo de desarrollador** y pulsa **Cargar descomprimida**. Elige la carpeta que contiene `manifest.json` y abre o recarga PokeSoccer.

Cuando apliques una actualización, pulsa **Recargar** en la ficha de la extensión y vuelve a cargar la pestaña del juego. Consulta los pasos completos en la [guía de instalación y actualización](INSTALATION.md).

## Cómo funciona

### Entrenamiento individual

Desde **Entreno**, abre un minijuego. Con la extensión activa y la pestaña visible, las pulsaciones empiezan en cuanto aparece el tablero. Puedes consultar en el popup si la extensión está esperando o si hay una ronda en curso.

### Entrenamiento de plantilla

Pulsa **Planificar entreno** para elegir una modalidad por línea. Puedes omitir una línea o rellenar el plan con **Realizar entreno recomendado**. Las líneas que ya entrenaron esa jornada aparecen deshabilitadas. La extensión también reconoce la pantalla de entrenamiento individual de versiones anteriores.

Pulsa **Comenzar entrenamiento** y mantén visible la pestaña. La extensión completa las rondas en orden y muestra el progreso en el popup. Desde ahí puedes **Pausar** para detener las pulsaciones y cancelar las rondas pendientes. **Reanudar** vuelve a activar la detección de minijuegos.

Consulta los pasos completos y los controles en la [guía de uso](GUIA.md).

### Formación

**Equipar objetos recomendados** reparte los objetos disponibles entre titulares y reservas según su puesto y estadísticas. Pulsa **+** en una carta o **Añadir objeto** en la ficha para elegir el objeto de ese jugador.

### Tienda

**Comprar x10** adquiere hasta diez unidades del objeto elegido. **Comprar toda la tienda** recorre el catálogo en orden y compra una unidad de cada artículo que puedas pagar. Esta segunda opción omite sobres y megapiedras e incluye el fósil y el cepillo sin activar **Descubrir fósil**.

En cada tarjeta de **Objetos equipables**, elige **Equipar a un jugador** o **Equipar a todos**. La asignación general usa las unidades libres para los Pokémon que todavía no llevan un objeto.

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

Consulta los registros de verificación de [entrenamiento](tests/manual/entrenamientos.md), [Formación](tests/manual/formacion.md) y [Tienda](tests/manual/tienda.md).

Si quieres informar de un fallo, indica el navegador, la versión de la extensión y el botón de compra, la modalidad o el paso del plan en que ocurrió. Consulta la [guía de contribución](CONTRIBUTING.md).
