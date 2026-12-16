/*  saga.js · La saga de Lumen (JOHN-427). One copy of this file goes into every Neon game; the master copy lives in
    research/plan/saga/saga.js and the story canon in LORE.md. It draws on top of any game (plain DOM, no canvas):

      NeonSaga.init({ chapter: 1 })            which chapter this game is (1 Raiders … 5 Bastion)
      NeonSaga.cards(function () { … })        the chapter's story cards the first time (then calls back at once)
      NeonSaga.say('nul' | 'iris', key, ms)    a short line in a plate at the top (key from the chapter's lines)
      NeonSaga.t(key, vars)                    a chapter line as text
      NeonSaga.gameOver()                      adds "Chapter n of 5 · Next: …" to the game-over card (#gameover)

    It never touches the game's simulation. Portraits: img/saga-nul.webp and img/saga-iris.webp next to index.html. */
(function () {
    'use strict';
    var PORTAL = 'https://games.johnandrestrujillo.com';
    var CHAPTERS = [
        { id: 'neon-raiders', es: 'La noche que llegó Nul', en: 'The night Nul came', zh: 'Nul 降临之夜' },
        { id: 'neon-bricks', es: 'Los muros del silencio', en: 'The walls of silence', zh: '沉默之墙' },
        { id: 'neon-stack', es: 'Las balizas', en: 'The beacons', zh: '信标' },
        { id: 'neon-command', es: 'La guerra de los cristales', en: 'The crystal war', zh: '水晶之战' },
        { id: 'neon-bastion', es: 'El asedio del Núcleo', en: 'The siege of the Core', zh: '核心之围' }
    ];
    //  Story cards and lines per chapter. Tone (LORE.md): Nul calm and kind, never cruel; Iris short and firm.
    var TEXT = {
        1: {
            cards: [
                { who: 'iris', es: 'Lumen guarda sus recuerdos como luz. Esta noche Iris hace su primera guardia como vigía.', en: 'Lumen keeps its memories as light. Tonight Iris stands her first watch.', zh: 'Lumen 把记忆化作光。今晚，Iris 第一次站岗。' },
                { who: 'nul', es: 'Del cielo bajan formas grises, en filas, sin prisa. Son los Borrados de Nul: no destruyen, apagan.', en: 'Grey shapes come down from the sky, in rows, unhurried. Nul\'s Erased: they don\'t destroy, they switch off.', zh: '灰色的形体从天而降，排成行，不慌不忙。它们是 Nul 的“抹除者”：不毁灭，只熄灭。' },
                { who: 'iris', es: 'Cuidado con los grises: sus bombas no te dañan, te hacen olvidar. Derríbalos y rescatas un recuerdo.', en: 'Watch the grey ones: their bombs don\'t hurt, they make you forget. Shoot them down to rescue a memory.', zh: '小心灰色的：它们的炸弹不伤人，只让你遗忘。击落它们就能救回一段记忆。' }
            ],
            lines: {
                start: { who: 'nul', es: 'Nul: «Buenas noches, Lumen. No vengo a hacer daño.»', en: 'Nul: "Good evening, Lumen. I mean no harm."', zh: 'Nul：“晚上好，Lumen。我没有恶意。”' },
                ghost: { who: 'nul', es: 'Nul: «Esto ya no hace falta recordarlo.»', en: 'Nul: "No need to remember this one."', zh: 'Nul：“这个不必再记得了。”' },
                rescue: { who: 'iris', es: 'Iris: «Ese era de alguien. Lo traigo de vuelta.»', en: 'Iris: "That was someone\'s. I\'m bringing it back."', zh: 'Iris：“那是某人的记忆。我把它带回来。”' },
                forget: { who: 'nul', es: 'Nul: «¿Ves? Olvidar no duele.»', en: 'Nul: "See? Forgetting doesn\'t hurt."', zh: 'Nul：“看吧？遗忘并不痛。”' },
                over: { who: 'nul', es: 'Nul: «Volveré mañana. Con calma.»', en: 'Nul: "I\'ll come back tomorrow. Gently."', zh: 'Nul：“我明天再来。慢慢来。”' }
            }
        },
        2: {
            cards: [
                { who: 'nul', es: 'Hay recuerdos que hacen ruido. Nul los encierra en muros, para que ya no duelan.', en: 'Some memories are loud. Nul walls them in, so they stop hurting.', zh: '有些记忆太吵。Nul 把它们封进墙里，让它们不再疼。' },
                { who: 'iris', es: 'Cada ladrillo que rompes suelta un recuerdo. Iris no deja ninguno encerrado.', en: 'Every brick you break sets a memory free. Iris leaves none walled in.', zh: '你打碎的每一块砖都会放出一段记忆。Iris 不让任何记忆被关着。' },
                { who: 'iris', es: 'Cuidado con los grises: el silencio pasa a sus vecinos. Rompe el gris del aro magenta y todo vuelve a su color.', en: 'Watch the grey ones: the silence spreads to their neighbours. Break the grey one with the magenta ring and colour comes back.', zh: '小心灰砖：沉默会传给旁边的砖。打碎带洋红光圈的那块，颜色就会回来。' }
            ],
            lines: {
                start: { who: 'nul', es: 'Nul: «Un muro más. Así será más fácil olvidar.»', en: 'Nul: "One more wall. It makes forgetting easier."', zh: 'Nul：“再多一堵墙。这样遗忘会更容易。”' },
                spread: { who: 'nul', es: 'Nul: «Shh. Así está mejor.»', en: 'Nul: "Shh. Better like this."', zh: 'Nul：“嘘。这样更好。”' },
                restore: { who: 'iris', es: 'Iris: «¡Ahí están! Todos con su color.»', en: 'Iris: "There they are! All their colours back."', zh: 'Iris：“它们回来了！颜色全回来了。”' },
                over: { who: 'nul', es: 'Nul: «Mañana habrá otro muro. Siempre hay otro.»', en: 'Nul: "There will be another wall tomorrow. There always is."', zh: 'Nul：“明天还会有另一堵墙。总会有的。”' }
            }
        },
        3: {
            cards: [
                { who: 'iris', es: 'Lumen vuelve a levantar sus balizas: torres de luz que alumbran los sectores. Cuanto más alta, más lejos llega.', en: 'Lumen raises its beacons again: towers of light over the sectors. The higher, the farther the light reaches.', zh: 'Lumen 重新建起信标：照亮各区的光之塔。越高，光照得越远。' },
                { who: 'nul', es: 'Nul no tumba torres. Mira cómo construyes, y aprende.', en: 'Nul does not knock towers down. It watches how you build, and learns.', zh: 'Nul 不推倒高塔。它看你怎么建，然后学会。' },
                { who: 'iris', es: 'Desde el piso 10 te lee: si sueltas tarde, los bloques corren más; si temprano, menos. Un piso perfecto lo confunde.', en: 'From floor 10 it reads you: drop late and blocks get faster, drop early and they slow down. A perfect floor confuses it.', zh: '从第 10 层开始它会读你：你放晚了，方块就更快；放早了，就更慢。一次完美落下会让它困惑。' }
            ],
            lines: {
                start: { who: 'nul', es: 'Nul: «Construye. Yo solo miro.»', en: 'Nul: "Build. I\'m only watching."', zh: 'Nul：“建吧。我只是看着。”' },
                late: { who: 'nul', es: 'Nul: «Siempre llegas un poco tarde. Lo noté.»', en: 'Nul: "You are always a little late. I noticed."', zh: 'Nul：“你总是晚一点。我注意到了。”' },
                early: { who: 'nul', es: 'Nul: «Te apuras. Como todos los que tienen miedo.»', en: 'Nul: "You rush. Like everyone who is afraid."', zh: 'Nul：“你很急。像所有害怕的人一样。”' },
                confused: { who: 'iris', es: 'Iris: «¿Me leíste? Lee esto.»', en: 'Iris: "Read me? Read this."', zh: 'Iris：“你读懂我了？读读这个。”' },
                over: { who: 'nul', es: 'Nul: «Toda torre cae. Por eso es mejor no subir tanto.»', en: 'Nul: "Every tower falls. That is why it is better not to climb so high."', zh: 'Nul：“所有的塔都会倒。所以最好别爬那么高。”' }
            }
        },
        4: {
            cards: [
                { who: 'iris', es: 'Los cristales guardan la memoria de Lumen y le dan su energía. Quien los tiene, recuerda.', en: 'The crystals keep Lumen\'s memory and give it its energy. Whoever holds them remembers.', zh: '水晶保存着 Lumen 的记忆，也给它能量。谁拥有水晶，谁就记得。' },
                { who: 'nul', es: 'El núcleo rosa es la red de Nul. Sus tropas no odian: solo quieren que todo quede quieto.', en: 'The pink core is Nul\'s network. Its troops don\'t hate: they only want everything to be still.', zh: '粉色核心是 Nul 的网络。它的部队没有恨意：只想让一切静止。' },
                { who: 'iris', es: 'Si tienes un cristal 45 s seguidos, Nul lo borra: queda neutral y nadie lo toma por 6 s. Retómalo rápido y ganas energía.', en: 'Hold a crystal 45 s in a row and Nul erases it: neutral, untouchable for 6 s. Take it back fast for extra energy.', zh: '你连续占领一颗水晶 45 秒，Nul 就会抹除它：变回中立，6 秒内谁都拿不到。迅速夺回能获得额外能量。' }
            ],
            lines: {
                start: { who: 'nul', es: 'Nul: «Los cristales pesan. Déjame cargarlos.»', en: 'Nul: "Crystals are heavy. Let me carry them."', zh: 'Nul：“水晶很重。让我来背吧。”' },
                erased: { who: 'nul', es: 'Nul: «Lo tuviste mucho tiempo. Ya puedes soltarlo.»', en: 'Nul: "You held it a long time. You can let go now."', zh: 'Nul：“你拿了很久。现在可以放手了。”' },
                retaken: { who: 'iris', es: 'Iris: «Lo suelto cuando yo quiera.»', en: 'Iris: "I let go when I choose."', zh: 'Iris：“什么时候放手，我说了算。”' },
                over: { who: 'nul', es: 'Nul: «Ganes o pierdas, mañana pesarán igual.»', en: 'Nul: "Win or lose, tomorrow they will weigh the same."', zh: 'Nul：“无论输赢，明天它们一样沉重。”' }
            }
        },
        5: { cards: [], lines: {
                over: { who: 'iris', es: 'Iris: «Recordar duele. Por eso vale la pena.»', en: 'Iris: "Remembering hurts. That is why it matters."', zh: 'Iris：“记得会痛。所以才有意义。”' } },
            //  An epilogue per ending (LORE.md v0.3). After "rest" Iris has no last word: she gave it away.
            epi: {
                win: { es: 'Entre los píxeles de Nul queda un cristal magenta. Nadie sabe qué guarda. Iris lo levanta y no lo suelta.', en: 'Among Nul\'s pixels lies a magenta crystal. Nobody knows what it keeps. Iris picks it up and does not let go.', zh: 'Nul 散开的像素里留下一颗洋红色的水晶。没人知道里面藏着什么。Iris 把它拾起，再也没有放手。' },
                rest: { es: 'Esa noche Lumen durmió sin sueños. En el Umbral, Nul guardó una luz cian más, la última, con mucho cuidado.', en: 'That night Lumen slept without dreams. At the Threshold, Nul kept one more cyan light, the last one, very carefully.', zh: '那一夜，Lumen 无梦而眠。在门槛处，Nul 小心翼翼地收起了又一道青色的光——最后一道。', silent: true },
                lose: { es: 'Al amanecer, una vigía nueva encuentra una espada de luz en el suelo. No sabe de quién es. La levanta.', en: 'At dawn a new watcher finds a sword of light on the ground. She does not know whose it was. She picks it up.', zh: '黎明时，一名新的守望者在地上发现一把光剑。她不知道它属于谁。她把它拾了起来。' }
            } }
    };
    //  The city lives with you (LORE.md canon v1.0). Every character moves on with the DAYS you play (not the number of
    //  games), counted across all five Neon games, because Lumen is one world. Text and drawing only: never the game.
    //  Stages: 0 = days 1-3, 1 = days 4-10, 2 = days 11-30, 3 = more than 30.
    var LIFE = {
        nul: [
            { es: 'Nul: «Buenas noches, Lumen.»', en: 'Nul: "Good evening, Lumen."', zh: 'Nul：“晚上好，Lumen。”' },
            { es: 'Nul: «Otra vez aquí. No te acuerdas de mí, ¿verdad? Yo sí.»', en: 'Nul: "Here again. You don\'t remember me, do you? I do."', zh: 'Nul：“又来了。你不记得我了，对吧？我记得。”' },
            { es: 'Nul: «Ya llevas {d} noches. Sé cómo juegas mejor que tú.»', en: 'Nul: "{d} nights now. I know how you play better than you do."', zh: 'Nul：“已经 {d} 个夜晚了。我比你更了解你怎么玩。”' },
            { es: 'Nul: «¿Por qué sigues volviendo? {d} noches… Empiezo a entenderte.»', en: 'Nul: "Why do you keep coming back? {d} nights… I begin to understand you."', zh: 'Nul：“你为什么一直回来？{d} 个夜晚……我开始懂你了。”' }
        ],
        iris: [
            { es: 'Iris: «Primera guardia. No mires el Núcleo, mira el cielo.»', en: 'Iris: "First watch. Don\'t look at the Core, look at the sky."', zh: 'Iris：“第一次站岗。别看核心，看天空。”' },
            { es: 'Iris: «Ámbar dice que lo escrito no se lo puede llevar.»', en: 'Iris: "Amber says what is written can\'t be taken."', zh: 'Iris：“琥珀说，写下来的东西他拿不走。”' },
            { es: 'Iris: «Si te leen, cambia el paso.»', en: 'Iris: "If they read you, change your step."', zh: 'Iris：“如果被看穿了，就换个步法。”' },
            { es: 'Iris: «Recordar no es cargar. Ya lo entendí.»', en: 'Iris: "Remembering isn\'t carrying. I get it now."', zh: 'Iris：“记得不等于背负。我明白了。”' }
        ],
        amber: [
            { es: 'Ámbar: «Bienvenida, vigía. Mañana cuéntame todo lo que recuerdes.»', en: 'Amber: "Welcome, watcher. Tomorrow, tell me all you remember."', zh: '琥珀：“欢迎你，守望者。明天把你记得的都告诉我。”' },
            { es: 'Ámbar: «Encuentra el ladrillo que sostiene a los otros.»', en: 'Amber: "Find the brick that holds up the others."', zh: '琥珀：“找到撑住其他砖的那一块。”' },
            { es: 'Ámbar: «Esta noche mandas tú. Yo ya mandé muchas.»', en: 'Amber: "Tonight you lead. I have led many nights."', zh: '琥珀：“今晚你来指挥。我已经指挥过很多夜了。”' },
            { es: 'El puesto de Ámbar está vacío. En la mesa queda su cuaderno.', en: 'Amber\'s post is empty. Her notebook is still on the table.', zh: '琥珀的岗位空了。桌上还留着她的笔记本。' }
        ],
        quartz: [
            { es: 'Cuarzo: «…» (está contando)', en: 'Quartz: "…" (she is counting)', zh: '石英：“……”（她在数）' },
            { es: 'Cuarzo: «Cuarenta y ocho. Cuarenta y ocho.»', en: 'Quartz: "Forty-eight. Forty-eight."', zh: '石英：“四十八。四十八。”' },
            { es: 'Cuarzo: «La noche se repite. La noche se repite.»', en: 'Quartz: "The night repeats. The night repeats."', zh: '石英：“夜晚在重复。夜晚在重复。”' },
            { es: 'Cuarzo se fue al norte. Dejó escrito: «No me estoy rindiendo. Estoy contando.»', en: 'Quartz went north. She left a note: "I\'m not giving up. I\'m counting."', zh: '石英去了北方。她留下一句话：“我不是放弃。我在数。”' }
        ],
        onyx: [
            { es: 'Azogue: «¡Buen trabajo, novata! Todos lo vimos.»', en: 'Quicksilver: "Good job, rookie! Everyone saw it."', zh: '水银：“干得好，新人！大家都看到了。”' },
            { es: 'Azogue: «Te cubrí el flanco esa noche, por si no lo notaste.»', en: 'Quicksilver: "I covered your flank that night, in case you didn\'t notice."', zh: '水银：“那晚我替你守了侧翼，你可能没注意到。”' },
            { es: 'Azogue: «Si hubieras seguido mi plan, no habrías fallado.»', en: 'Quicksilver: "If you\'d followed my plan, you wouldn\'t have failed."', zh: '水银：“要是你照我的计划来，就不会失败。”' },
            { es: 'El sector de Azogue está gris. Aceptó el descanso.', en: 'Quicksilver\'s sector is grey. He accepted the rest.', zh: '水银的街区变灰了。他接受了安息。' }
        ],
        mara: [
            null,
            { es: 'Ascua, la panadera, dejó un pan en tu ventana.', en: 'Ember the baker left a loaf on your windowsill.', zh: '面包师余烬在你的窗台上放了一个面包。' },
            { es: 'Ascua: «{s} noches seguidas. Te guardé pan.»', en: 'Ember: "{s} nights in a row. I saved you some bread."', zh: '余烬：“连续 {s} 个夜晚。我给你留了面包。”' },
            { es: 'Ascua: «Este es pan de invierno. No sé por qué, pero la gente se calla al comerlo.»', en: 'Ember: "This is winter bread. I don\'t know why, but people go quiet when they eat it."', zh: '余烬：“这是冬日面包。不知为什么，大家吃的时候都会安静下来。”' }
        ],
        simon: [
            null,
            { es: 'Un niño, Simón, te mira desde una ventana.', en: 'A boy, Simon, watches you from a window.', zh: '一个叫西蒙的男孩从窗口望着你。' },
            { es: 'Simón anotó en su cuaderno: «La vigía lleva {s} noches seguidas.»', en: 'Simon wrote in his notebook: "The watcher has kept {s} nights in a row."', zh: '西蒙在本子上写着：“守望者已经连续守了 {s} 个夜晚。”' },
            { es: 'Simón: «Cuando sea grande, quiero ser vigía como tú.»', en: 'Simon: "When I grow up, I want to be a watcher like you."', zh: '西蒙：“我长大了，想成为像你一样的守望者。”' }
        ]
    };
    //  Coming back after 3+ days away: warm, never guilt (canon v1.0).
    var BACK = {
        iris: { es: 'Iris: «Volviste. Te extrañé.»', en: 'Iris: "You came back. I missed you."', zh: 'Iris：“你回来了。我想你了。”' },
        nul: { es: 'Nul: «Volviste. Nadie más se acordaba de ti. Yo sí.»', en: 'Nul: "You came back. Nobody else remembered you. I did."', zh: 'Nul：“你回来了。别人都不记得你了。我记得。”' }
    };
    //  If you once accepted Nul's offer in Bastion, Nul remembers it everywhere.
    var RESTED = { es: 'Nul: «Una vez descansaste. ¿Por qué volviste?»', en: 'Nul: "You rested once. Why did you come back?"', zh: 'Nul：“你曾经安息过一次。为什么又回来了？”' };
    var LIFE_ORDER = ['nul', 'iris', 'amber', 'quartz', 'onyx', 'mara', 'simon'];
    var LIFE_COLOR = { nul: '#ff00c8', iris: '#00f0ff', amber: '#ffdc3c', quartz: '#d8d0ff', onyx: '#9aa0b8', mara: '#ffb37a', simon: '#9cd8ff' };

    var UI = {
        tap: { es: 'toca para seguir', en: 'tap to continue', zh: '点击继续' },
        chapter: { es: 'Capítulo {n} de 5 · La saga de Lumen', en: 'Chapter {n} of 5 · The Lumen saga', zh: '第 {n} 章 / 共 5 章 · Lumen 传说' },
        next: { es: 'Siguiente capítulo: {t} →', en: 'Next chapter: {t} →', zh: '下一章：{t} →' },
        last: { es: 'Es el final. Lee la saga completa →', en: 'This is the end. Read the whole saga →', zh: '这是结局。阅读完整传说 →' }
    };
    var chapter = 1, lang = 'es', plate = null, plateTimer = 0, styled = false, anchor = null;

    function pickLang() {
        var l = (window.NeonI18n && window.NeonI18n.lang) || (navigator.language || 'es');
        l = String(l).slice(0, 2).toLowerCase();
        return l === 'en' || l === 'zh' ? l : 'es';
    }
    function L(o) { return o ? (o[lang] || o.es) : ''; }
    function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); }
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (text != null) { e.textContent = text; } return e; }
    function style() {
        if (styled) { return; } styled = true;
        var css = '.saga-veil{position:fixed;inset:0;z-index:9000;background:rgba(6,8,22,.93);display:flex;align-items:center;justify-content:center;' +
            'font-family:"Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#fff;cursor:pointer;animation:sagaIn .4s ease}' +
            '.saga-card{max-width:340px;padding:0 20px;text-align:center}' +
            '.saga-face{width:168px;height:168px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 18px;border:3px solid #00f0ff;box-shadow:0 0 24px #00f0ff}' +
            '.saga-face.nul{border-color:#ff00c8;box-shadow:0 0 24px #ff00c8}' +
            '.saga-name{font-weight:bold;font-size:26px;letter-spacing:2px;margin-bottom:6px;text-shadow:0 0 10px currentColor}' +
            '.saga-sub{font-size:12px;color:#b0b0c0;margin-bottom:14px}.saga-text{font-weight:bold;font-size:15px;line-height:1.45}' +
            '.saga-foot{font-size:12px;color:#b0b0c0;margin-top:26px}' +
            '.saga-plate{position:fixed;left:50%;top:58px;transform:translateX(-50%);z-index:8000;max-width:min(360px,92vw);padding:7px 12px;' +
            'border-radius:9px;background:rgba(6,8,22,.88);border:1px solid #ff00c8;color:#ff00c8;font:bold 13px "Trebuchet MS",system-ui,sans-serif;' +
            'text-align:center;pointer-events:none;transition:opacity .4s}.saga-plate.iris{border-color:#00f0ff;color:#00f0ff}' +
            '.saga-last{font-size:13px;font-weight:bold;margin:8px 0 2px}.saga-next{display:block;margin:10px 0 4px;font-size:13px;color:#ffdc3c;text-decoration:none}.saga-ch{font-size:11px;color:#b0b0c0;margin-top:8px}.saga-epi{font-size:12px;font-style:italic;color:#d8d0ff;line-height:1.4;margin:8px 0 2px}.saga-life{font-size:12px;line-height:1.4;margin:6px 0 2px;opacity:.95}' +
            '@keyframes sagaIn{from{opacity:0}to{opacity:1}}';
        var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    }
    function seenKey() { return 'saga.c' + chapter + '.seen'; }

    //  The shared life record: days played (any Neon game), the last day, whether Iris ever rested. Same origin only:
    //  the portal (all five games under one domain) shares it; a game on its own page keeps its own.
    var LIFE_KEY = 'saga.life';
    function lifeRead() {
        try { var v = JSON.parse(window.localStorage.getItem(LIFE_KEY)); if (v && typeof v.days === 'number') { return v; } } catch (err) { /* none */ }
        return { days: 0, last: '', rested: false, restSaid: false, gap: 0 };
    }
    function lifeWrite(v) { try { window.localStorage.setItem(LIFE_KEY, JSON.stringify(v)); } catch (err) { /* private mode */ } }
    function todayStr() {
        if (window.NeonDaily && window.NeonDaily.today) { try { return String(window.NeonDaily.today()); } catch (err) { /* fall through */ } }
        var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
    function dayNum(s) { var p = String(s).split('-'); return p.length === 3 ? Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000 : NaN; }
    function stageOf(days) { return days <= 3 ? 0 : (days <= 10 ? 1 : (days <= 30 ? 2 : 3)); }
    //  One step per finished game: a new day counts once, and remembers how long you were away.
    function lifeStep(ending) {
        var v = lifeRead(), t = todayStr();
        if (v.last !== t) {
            var gap = v.last ? dayNum(t) - dayNum(v.last) : 0;
            v.gap = isNaN(gap) ? 0 : gap; v.days += 1; v.last = t;
        } else { v.gap = 0; }
        if (ending === 'rest' && !v.rested) { v.rested = true; v.restSaid = false; }
        lifeWrite(v);
        return v;
    }
    //  Which character speaks today: one per day, rotating, so each visit shows someone else.
    function lifeLine(v, streak) {
        var st = stageOf(v.days), vars = { d: v.days, s: Math.max(streak || 0, 1) };
        //  Back after 3+ days: Iris first (warm), Nul only if Iris already welcomed you back once before.
        if (v.gap >= 3) { var nulTurn = !!v.backSeen; v.backSeen = true; lifeWrite(v); return { who: nulTurn ? 'nul' : 'iris', line: L(nulTurn ? BACK.nul : BACK.iris) }; }
        //  Nul remembers that you rested, once: the next day you play after choosing to rest.
        if (v.rested && !v.restSaid && v.gap >= 1) { v.restSaid = true; lifeWrite(v); return { who: 'nul', line: L(RESTED) }; }
        for (var k = 0; k < LIFE_ORDER.length; k++) {
            var who = LIFE_ORDER[(v.days + k) % LIFE_ORDER.length], ln = LIFE[who][st];
            if (ln) { return { who: who, line: fill(L(ln), vars) }; }
        }
        return null;
    }

    var Saga = {
        //  anchor: a selector (e.g. '#gameCanvas'); the dialog plate then sits just under that element instead of at the top.
        init: function (o) { chapter = o.chapter || 1; anchor = o.anchor || null; lang = pickLang(); style(); return Saga; },
        t: function (key, vars) { var ln = TEXT[chapter].lines[key]; return ln ? fill(L(ln), vars) : ''; },
        //  The chapter's cards, once per browser. Calls done() when they are closed (or at once if already seen).
        cards: function (done) {
            var list = TEXT[chapter].cards, seen = false;
            try { seen = window.localStorage.getItem(seenKey()) === '1'; } catch (err) { /* no storage */ }
            if (seen || !list.length) { if (done) { done(); } return false; }
            var page = 0, veil = el('div', 'saga-veil'), card = el('div', 'saga-card');
            veil.setAttribute('role', 'dialog'); veil.appendChild(card);
            function show() {
                var c = list[page]; card.innerHTML = '';
                var img = el('img', 'saga-face ' + c.who); img.alt = c.who === 'nul' ? 'Nul' : 'Iris'; img.src = 'img/saga-' + c.who + '.webp';
                var name = el('div', 'saga-name', c.who === 'nul' ? 'NUL' : 'IRIS'); name.style.color = c.who === 'nul' ? '#ff00c8' : '#00f0ff';
                card.appendChild(img); card.appendChild(name);
                card.appendChild(el('div', 'saga-sub', fill(L(UI.chapter), { n: chapter }) + ' · ' + L(CHAPTERS[chapter - 1])));
                card.appendChild(el('div', 'saga-text', L(c)));
                card.appendChild(el('div', 'saga-foot', (page + 1) + '/' + list.length + ' · ' + L(UI.tap)));
            }
            function next(ev) {
                if (ev) { ev.preventDefault(); ev.stopPropagation(); }
                page += 1;
                if (page < list.length) { show(); return; }
                try { window.localStorage.setItem(seenKey(), '1'); } catch (err) { /* no storage */ }
                veil.remove(); document.removeEventListener('keydown', key, true); if (done) { done(); }
            }
            function key(ev) { if (ev.key === ' ' || ev.key === 'Enter' || ev.key === 'Escape') { next(ev); } }
            veil.addEventListener('pointerdown', next); document.addEventListener('keydown', key, true);
            show(); document.body.appendChild(veil);
            return true;
        },
        say: function (who, key, ms) {
            var ln = TEXT[chapter].lines[key]; if (!ln) { return; }
            if (!plate) { plate = el('div', 'saga-plate'); document.body.appendChild(plate); }
            plate.className = 'saga-plate' + ((ln.who || who) === 'iris' ? ' iris' : ''); plate.textContent = L(ln); plate.style.opacity = '1';
            var an = anchor && document.querySelector(anchor);
            if (an) { var r = an.getBoundingClientRect(); plate.style.top = Math.round(Math.min(window.innerHeight - 60, r.bottom + 8)) + 'px'; }
            clearTimeout(plateTimer); plateTimer = setTimeout(function () { plate.style.opacity = '0'; }, ms || 3200);
        },
        quiet: function () { if (plate) { clearTimeout(plateTimer); plate.style.opacity = '0'; } },
        //  "Chapter n of 5" and a link to the next chapter, on the game-over card.
        gameOver: function (kind) {
            var card = document.querySelector('#gameover .card'); if (!card) { return; }
            var box = card.querySelector('.saga-box'); if (box) { box.remove(); }
            box = el('div', 'saga-box');
            var epi = TEXT[chapter].epi && kind ? TEXT[chapter].epi[kind] : null;          // the ending's epilogue (chapter 5)
            if (epi) { box.appendChild(el('div', 'saga-epi', L(epi))); }
            var life = lifeLine(lifeStep(kind), window.NeonDaily && window.NeonDaily.currentStreak ? window.NeonDaily.currentStreak() : 0);
            if (life) { var lq = el('div', 'saga-life', life.line); lq.style.color = LIFE_COLOR[life.who] || '#fff'; box.appendChild(lq); }
            var last = epi && epi.silent ? null : TEXT[chapter].lines.over;          // the chapter's last word, on the card
            if (last) { var q = el('div', 'saga-last', L(last)); q.style.color = last.who === 'iris' ? '#00f0ff' : '#ff00c8'; box.appendChild(q); }
            box.appendChild(el('div', 'saga-ch', fill(L(UI.chapter), { n: chapter }) + ' · ' + L(CHAPTERS[chapter - 1])));
            var nx = CHAPTERS[chapter], a = el('a', 'saga-next');
            a.target = '_top';
            if (nx) { a.textContent = fill(L(UI.next), { t: L(nx) }); a.href = PORTAL + '/play/' + nx.id + '?utm_source=game&utm_medium=saga&utm_campaign=c' + chapter; }
            else { a.textContent = L(UI.last); a.href = PORTAL + '/saga?utm_source=game&utm_medium=saga&utm_campaign=c' + chapter; }
            box.appendChild(a);
            var links = card.querySelector('#goLinks'); card.insertBefore(box, links || null);
        },
        CHAPTERS: CHAPTERS,
        life: function () { return lifeRead(); }, lifeLine: function (v, s) { return lifeLine(v, s); }, stageOf: stageOf
    };
    window.NeonSaga = Saga;
}());
