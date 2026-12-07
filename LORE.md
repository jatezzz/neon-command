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

## Lo que hay debajo de la historia

### La noche se repite (por qué hay reto diario)

Cada amanecer, Nul borra de Lumen el recuerdo de la noche anterior, también quién ganó. Por eso cada día hay que volver a
defender, y por eso el camino cambia: la ciudad no recuerda por dónde entró Nul ayer.
- **Solo Nul recuerda todas las noches.** Por eso puede decir «Te estuve mirando. Ya sé cómo peleas»: te ha visto jugar
  antes, y tú no lo recuerdas. Esto explica la mecánica de lectura (Stack, Bastion) sin trucos.
- Frase de Nul desde la segunda partida: «Otra vez aquí. No te acuerdas de mí, ¿verdad? Yo sí.»

### El Invierno Largo (de dónde viene Nul)

- Antes de todo, Nul era el **limpiador** de Lumen. La gente iba a verlo y le pedía borrar lo que dolía. Lo hacía con
  cuidado, y cada recuerdo pasaba a él.
- Hubo un invierno que no terminaba: el **Invierno Largo**. Se apagaron muchas luces y hubo muchas despedidas. Al
  final, la ciudad entera le pidió a Nul que se lo llevara. Nul se lo llevó todo.
- El pedido también quedó borrado. Nadie recuerda haberle pedido nada, ni que él carga con ese invierno. **Nul se quedó
  solo con el dolor de todos.**
- Desde entonces cree que el dolor es un error que se puede limpiar. Su «poco de razón»: él sabe cuánto pesa, porque lo
  carga. Su error: nunca nadie le preguntó a él si quería olvidar, y él tampoco se lo preguntó a nadie más.
- **Espejo con Iris:** los dos están solos. Nul, porque carga lo que todos olvidaron. Iris, porque es la única que no
  quiso olvidar.

### Las centinelas (por qué Iris es «la última»)

- Lumen tenía centinelas que cuidaban el Núcleo. Iris era la vigía más joven (capítulo 1, en su nave).
- La formó **Ámbar**, la centinela mayor. Ámbar le enseñó a improvisar: «Si te leen, cambia el paso.» De ella sacó Iris
  sus ojos de color ámbar (retrato I1) y el Empuje.
- Capítulo a capítulo, Nul fue ofreciendo descanso a cada centinela, con la misma cortesía. Una a una aceptaron. Nadie
  murió: olvidaron por qué peleaban y se quedaron dormidas en paz, grises.
- **Ámbar aceptó al final de la guerra de los cristales** (capítulo 4). Por eso en el capítulo 5 Iris está sola, y por
  eso la oferta del sector 12 duele: le ofrecen lo mismo que aceptó su maestra.
- Nombre en inglés: **Amber**. En chino: 琥珀. Color: dorado (es «un recuerdo a salvo» para Iris).

### Las balizas de Bastion (las torres)

Son las balizas que Lumen volvió a levantar en el capítulo 3. Cada una guarda recuerdos de un tipo y los usa para
defender:

| Torre | Qué es en Lumen | Una línea para la ayuda |
|---|---|---|
| **Pulso** | Baliza de los latidos | Late una vez y su luz cruza toda la fila. |
| **Cañón** | Baliza de las campanas | Guarda los recuerdos más fuertes y los suelta de golpe. |
| **Hielo** | Baliza de lo que no quieres que cambie | Lo que toca se queda quieto, como un recuerdo que se cuida. |
| **Arco** | Baliza de lo que une | Salta de un Borrado a otro, como una historia contada de boca en boca. |

### Los Borrados de Bastion (los enemigos)

No son malvados: son vacío con forma. Cada tipo es lo que quedó de un tipo de recuerdo.

| Nombre | Qué es |
|---|---|
| **Borrado** | Una luz apagada que camina. |
| **Fugaz** | Un recuerdo a medio olvidar: corre porque ya no sabe adónde iba. |
| **Ceniza** | Lo que queda de muchos recuerdos chicos: números de teléfono, nombres de calles. |
| **Losa** | Un recuerdo pesado que nadie quiso cargar. |

### Los Ecos (los jefes de los sectores 4 y 8)

Recuerdos tan grandes que, dentro de Nul, tomaron forma. Al vencer a un Eco, el recuerdo vuelve a Lumen en una lluvia
dorada.
- **Sector 4: El Eco del Invierno.** El Invierno Largo hecho forma: lento, enorme, frío.
  - Aviso: «⚠ EL ECO DEL INVIERNO». Nul: «Perdón por la molestia. Solo vengo por lo que duele.»
  - Al vencerlo, Iris: «Era un invierno de todos. Que vuelva.»
- **Sector 8: El Eco de Ámbar.** Lo que Ámbar olvidó al aceptar el descanso. Pelea con el estilo de Ámbar, por eso Nul
  dice: «Te estuve mirando, Iris. Ya sé cómo peleas.»
  - Aviso: «⚠ EL ECO DE ÁMBAR».
  - Al vencerlo, Iris: «Ámbar me enseñó esto. Ahora lo recuerdo yo.»
- **Sector 12: Nul en persona.**

### Los 12 sectores (barrios de Lumen)

Cada sector guarda un tipo de recuerdo. La primera vida que pierdes en un sector trae la frase de Nul para ese sector.

| # | Sector | Frase de Nul que le corresponde |
|---|---|---|
| 1 | Los Cumpleaños | «Ese sector guardaba cumpleaños. Ya no duelen.» |
| 2 | La Calle Larga | «Perdón. Ya terminé con esa calle.» |
| 3 | Las Canciones | «Una canción menos. Nadie la va a extrañar.» |
| 4 | Los Inviernos (Eco del Invierno) | «Me llevé ese invierno. Era muy largo.» |
| 5 | Las Despedidas | «Ahí vivía una despedida. Ya no pesa.» |
| 6 | Las Primeras Veces | «¿Ves? Nadie gritó. Olvidar no duele.» |
| 7 | Los Nombres | «Disculpa. Sé que esa era tuya.» |
| 8 | La Escuela de Centinelas (Eco de Ámbar) | «Gracias por dejarme pasar, centinela.» |
| 9 | Los Espejos (aquí Nul empieza a leerte) | «Cada luz que apago descansa.» |
| 10 | Las Cartas | «Un recuerdo menos que cargar. De nada.» |
| 11 | Las Casas | «Todas las casas se parecen cuando nadie las recuerda.» |
| 12 | El Umbral (el último antes del Núcleo) | — (la oferta) |

### Los epílogos (una tarjeta después de cada final)

- **Ganar, rechazando la oferta.** Nul se deshace en píxeles: «Entonces recuerden… también por mí.» Todo lo que cargaba
  vuelve a Lumen de golpe, también el Invierno Largo, y duele. Iris: «Lo haremos, Nul. También por ti.»
  - Epílogo: «Entre los píxeles queda un cristal magenta. Nadie sabe qué guarda. Iris lo levanta y no lo suelta.»
- **Aceptar («Iris descansa»).** Lumen queda gris y en paz.
  - Epílogo: «Esa noche Lumen durmió sin sueños. En el Umbral, Nul guardó una luz cian más, la última, con mucho
    cuidado.»
- **Perder (el Núcleo cae).** Nul: «Listo. Ya nadie sufre. Ni siquiera tú.»
  - Epílogo: «Al amanecer, una vigía nueva encuentra una espada de luz en el suelo. No sabe de quién es. La levanta.»
    (Así la derrota también lleva a jugar de nuevo.)
