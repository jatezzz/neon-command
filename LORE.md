# La saga de Lumen

*En español. Los juegos están en español, inglés y chino.*

La historia que une los juegos Neon de [games.johnandrestrujillo.com](https://games.johnandrestrujillo.com). Cada juego es un
capítulo; este documento es la referencia de nombres, frases y colores.

## El mundo

**Lumen** es una ciudad que guarda sus recuerdos como luz.
- Cada recuerdo vive en un **cristal**, y los cristales alimentan las luces de la ciudad.
- En el centro está el **Núcleo**, que guarda lo que Lumen es.
- Los **sectores** son los barrios, del 1 al 12; el 12 es el último antes del Núcleo.
- Las **balizas** son torres de luz que protegen un sector.

## Los personajes

**Nul** (magenta). Era el limpiador de Lumen: borraba los recuerdos que dolían, y cada uno se quedaba en él.
- Ahora carga con todo el dolor de la ciudad y quiere ahorrárselo a todos.
- Nunca lastima a nadie: solo apaga lo que recuerdan.
- Habla con calma y cortesía, casi con cariño. Nunca grita ni amenaza.
- Su efecto: lo que toca pierde el color (gris) y se deshace en píxeles.

**Iris** (cian). La última centinela. Defiende el derecho a recordar, también lo que duele.
- Frases cortas y firmes, con humor seco.
- Lleva visor, capa de luz y una espada de luz. Improvisa cuando la leen.

**Los Borrados.** Formas grises que Nul manda a apagar luces. No son malvados: son vacío con forma.

## Reglas de tono (para cualquier texto nuevo)

1. Nul nunca es cruel. Su peligro es que tiene un poco de razón.
2. Nadie muere: se pierde el color, se pierde la memoria, se apaga una luz.
3. Cada juego tiene un **Nul** (de 1 a 3 frases) y un **Iris** (de 1 a 3 frases). Ni monólogos ni muros de texto.
4. Los colores mandan: **magenta = Nul**, **cian = Iris y Lumen**, **dorado = recuerdos a salvo**, **gris = borrado**.
5. Siempre en español, inglés y chino simplificado. El español va primero; los otros se adaptan, no se traducen palabra
   por palabra.

## La línea de tiempo: cada juego es un capítulo

| # | Capítulo | Juego | Qué pasa en la historia | Qué cambia en el juego (solo textos y arte) |
|---|---|---|---|---|
| 1 | **La noche que llegó Nul** | Neon Raiders | Los Borrados bajan del cielo la primera noche. Iris todavía es una vigía novata en su nave. | Las oleadas son Borrados; las naves bonus son «cristales que caen». Nul dice una frase al empezar y otra al perder. |
| 2 | **Los muros del silencio** | Neon Bricks | Nul encierra los recuerdos en muros grises. Romperlos los libera. | El muro del día es «el muro que Nul levantó anoche». Cada ladrillo roto suelta una chispa dorada; los poderes son «recuerdos». |
| 3 | **Las balizas** | Neon Stack | Lumen vuelve a levantar sus torres de luz. Cuanto más alta, más lejos llega la luz. | La torre es una baliza; los bloques dorados son recuerdos. Iris anima; Nul comenta con calma cuando cae. |
| 4 | **La guerra de los cristales** | Neon Command | La red de Nul (su núcleo rosa) disputa los cristales de memoria. | El «bot» pasa a ser «la red de Nul». Chispa, Lanza y Escudo son las unidades de Iris. Ganar es «Lumen conserva sus cristales». |
| 5 | **El asedio del Núcleo** | Neon Bastion | El final: 12 sectores hasta el Núcleo. Nul ofrece descanso; Iris decide. | Ya está: historia, lectura de Nul, dos finales. |

## La mecánica de Nul en cada capítulo

Ninguna mecánica le quita vidas al jugador: Nul no lastima, borra.

| Juego | Mecánica | Cómo se juega | Cómo responde Iris |
|---|---|---|---|
| Raiders | **Fantasmas grises** | Cada cierto tiempo, el mismo para todos ese día, Nul pone grises a algunos invasores. Se ven a medias y sueltan «bombas de olvido»: si una te toca no pierdes vida, pero la nave queda gris y dispara más lento por 3 s. | Derribar un invasor gris rescata un recuerdo: puntos dobles y una chispa dorada. |
| Bricks | **El silencio se extiende** | Algunos ladrillos empiezan grises. Cada 8 s, cada ladrillo gris apaga a un vecino, que pierde su color y el poder que llevaba. | Romper un ladrillo gris le devuelve el color a los que había apagado, y da puntos extra. |
| Stack | **Nul te lee** | Desde el piso 10, Nul mira si sueltas temprano o tarde y ajusta la velocidad en tu contra. Te lo avisa: «Nul te leyó: llegas tarde». | Un piso perfecto lo confunde: se pierde la lectura por 3 pisos. |
| Command | **Cristales borrados** | Si tienes un cristal 45 s seguidos, la red de Nul lo borra: vuelve a ser neutral y nadie lo puede tomar por 6 s. Obliga a moverse. | Retomarlo rápido da energía extra. El ranking verificado repite la mecánica igual que el juego. |

## Cómo entra la historia en cada juego (igual en todos)

- **Tarjetas de historia.** Las primeras veces aparecen de 1 a 3 tarjetas, como en Bastion, con el retrato de Nul o de Iris.
  Se saltan con un toque y no vuelven a salir.
- **Dos o tres frases en momentos clave** (al empezar, a mitad y al terminar), en la misma placa que usa Bastion.
- **La tarjeta final** dice el capítulo y lleva un enlace al **siguiente capítulo**. Sirve como historia y además lleva a
  los jugadores de un juego a otro.
- **La jugabilidad solo cambia por la mecánica de Nul** de la tabla de arriba, y siempre de forma determinista (la misma para todos ese día).
- **Un solo código compartido:** `js/saga.js` (tarjetas, placas de diálogo, «siguiente capítulo»), igual en cada juego.
