# Compras en la tienda

En PokeSoccer 1.1.265 beta se verificó la extensión descomprimida en Brave con Playwright a 390 × 800 y 1280 × 800, en partidas temporales de invitado con saldo e inventario preparados. **Comprar x10** registró 10 de 10 proteínas con €100M y 4 de 10 con €22M. **Comprar toda la tienda** registró 25 de 25 y añadió una unidad de cada artículo disponible, incluidos el fósil y el pincel. Los sobres se mantuvieron y **Descubrir fósil** siguió como acción independiente. Desde las tarjetas regeneradas, **Equipar a todos** asignó dos cascos y **Equipar a un jugador** asignó un pañuelo.

| Entorno | Ventana | Prueba | Resultado |
| --- | --- | --- | --- |
| Brave con Playwright, tienda local con tarjetas que se reconstruyen tras cada compra | 390 × 800 y 1280 × 800 | Pulsar Comprar x10 y después Comprar toda la tienda | Diez unidades del objeto elegido. Después, una medicina, un fósil y un cepillo. Cero pulsaciones sobre el sobre, la megapiedra o Descubrir fósil. Los botones siguieron disponibles sin duplicarse. |
| Brave con Playwright, PokeSoccer v1.1.260 beta, invitado | 1280 × 720 | Comprar x10 de Proteína con €5,0M de saldo | El inventario pasó de 1 a 2, el saldo quedó en cero y el indicador mostró «Unidades compradas: 1 de 10». |

La partida de invitado estaba en la primera temporada. La compra individual de megapiedras y la compra general con saldo para todo el catálogo quedan pendientes de verificación en el juego.

## Equipar objetos

| Entorno | Ventana | Prueba | Resultado |
| --- | --- | --- | --- |
| PokeSoccer v1.1.263 beta, partida de invitado | 1280 × 720 | Comprar un Pañuelo elección y un Casco dentado. Pulsar Equipar en el casco y elegir a un Dugtrio. | El juego ofreció ambos objetos en un segundo selector. Al elegir el casco, se equipó al Dugtrio seleccionado. Cambiarlo por el pañuelo devolvió el casco al inventario. |
| Brave con Playwright, tienda y selector locales | 390 × 800 y 1280 × 720 | Equipar el casco al segundo de dos Dugtrio, sustituirlo por el pañuelo con el teclado y cancelar una selección. | Se equipó el objeto de la tarjeta al jugador elegido. El casco volvió al inventario al sustituirlo y cerrar el selector no consumió unidades. Si el juego no ofrecía el objeto elegido, la extensión no equipó otro. |
| Brave con Playwright, tienda local | 390 × 800 y 1280 × 720 | Repetir las compras con tarjetas regeneradas. | Comprar x10 adquirió 10 unidades con saldo suficiente y 4 con saldo parcial. La compra general incluyó fósil y cepillo, y omitió sobres, megapiedras y Descubrir fósil. |
| Navegador integrado de Codex, PokeSoccer v1.1.264 beta, invitado | 1280 × 720 | Equipar el casco al Dugtrio que llevaba el pañuelo y revertir el cambio. | La tienda no mostraba los controles de la extensión. El segundo selector nativo permitió elegir el casco y PokeSoccer confirmó el cambio. |
| Brave con Playwright, extensión descomprimida y tienda simulada bajo el origen del manifiesto | 390 × 800 y 1280 × 720 | Repetir la asignación, sustitución y cancelación con la extensión instalada. | El script se cargó desde el manifiesto. La asignación directa y las compras por lote pasaron en ambos tamaños. |
| Brave con Playwright, extensión descomprimida y tienda simulada | 390 × 800 y 1280 × 720 | Pulsar Equipar a todos con una unidad, después con unidades para tres jugadores y finalmente con todos ya equipados. | El primer lote asignó una unidad y deshabilitó su botón. El segundo equipó a los tres jugadores pendientes, mantuvo los objetos anteriores y conservó las unidades sobrantes. El tercer intento mostró cero asignaciones. Los controles siguieron disponibles sin duplicarse tras regenerar las tarjetas. |

En una partida nueva de PokeSoccer v1.1.264 beta (1280 × 720), el tutorial bloqueó Tienda y dirigió a Mercado tras completar Formación. Las dos modalidades de asignación de la extensión se verificaron en Brave con la tienda simulada.
