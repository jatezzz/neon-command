/*
    Daily challenge, sharing and anonymous measurement for Neon Command.

    - Every calendar day has one challenge, the same for everyone: the same map (crystal positions) and the same
      opponent (the bot's army mix and timing), generated from the date.
    - Best score of the day, attempts and the streak of days played are kept in this browser only
      (localStorage). There are no accounts and no cookies.
    - The game-over screen shares the result as plain text. Every shared link points to the portal,
      whichever copy of the game it was shared from.
    - Events are anonymous counters sent to the portal (no identifier, no cookie). They are skipped
      when the browser sends "Do Not Track" and on local development hosts. See docs/DAILY.md.
*/
(function () {
    'use strict';

    var CONFIG = {
        game: 'neon-command',              // sent with every counter, so the portal can tell the games apart
        portal: 'https://games.johnandrestrujillo.com',
        portalHost: 'games.johnandrestrujillo.com',
        playPath: '/play/neon-command',
        eventsPath: '/e',
        maker: 'https://johnandrestrujillo.com/',   // who builds the game: the Neon Command case on his portfolio (JOHN-427)
        ver: '20261130guide1',               // sent with each match summary (JOHN-427)
        firstDay: '2026-11-22',          // challenge #1 (launch day)
        buttonsDelayMs: 700,             // game-over buttons ignore taps at first (players are still tapping)
        //  Games recommended on the game-over screen; one per day, in turn.
        recommend: [            // the other Neon games: one universe
            { id: 'neon-raiders', title: 'Neon Raiders', emoji: '👾' },
            { id: 'neon-bricks', title: 'Neon Bricks', emoji: '🧱' },
            { id: 'neon-stack', title: 'Neon Stack', emoji: '🟦' }
        ]
    };

    var I = window.NeonI18n;
    var embedded = false;
    try { embedded = window.self !== window.top; } catch (err) { embedded = true; }
    var onPortal = window.location.hostname === CONFIG.portalHost;
    var debug = /[?&]debug=true\b/.test(window.location.search);

    // ---------------------------------------------------------------- dates and random numbers

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function dayKey(date) {
        var d = date || new Date();
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    }

    function toUtcDays(key) {
        var p = key.split('-');
        return Math.round(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])) / 86400000);
    }

    //  ?day=YYYY-MM-DD together with ?debug=true plays another day's challenge (for tests).
    var forcedDay = debug ? (window.location.search.match(/[?&]day=(\d{4}-\d{2}-\d{2})\b/) || [])[1] : null;

    //  A shared result carries its challenge day (?d=YYYY-MM-DD). Whoever opens the link plays THAT challenge,
    //  whatever their own date or time zone, so the two scores can be compared. Inside a portal the parameter is
    //  on the page around the game.
    function readSharedDay() {
        var search = window.location.search;
        try { if (embedded && window.top.location.search) { search = window.top.location.search; } } catch (err) { /* other origin */ }
        var day = (search.match(/[?&]d=(\d{4}-\d{2}-\d{2})(?:&|$)/) || [])[1];
        if (!day) { return null; }
        try { if (window.sessionStorage.getItem('nc.today') === '1') { return null; } } catch (err) { /* no storage */ }
        var p = day.split('-'), probe = new Date(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])));
        if (isNaN(probe.getTime()) || dayKeyUtc(probe) !== day) { return null; }                 // not a real date
        var ahead = toUtcDays(day) - toUtcDays(dayKey());
        if (toUtcDays(day) < toUtcDays(CONFIG.firstDay) || ahead > 1) { return null; }          // before #1, or in the future
        return day === dayKey() ? null : day;
    }
    function dayKeyUtc(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
    var sharedDay = forcedDay ? null : readSharedDay();

    //  The challenge being played: today's, unless a shared link (or a test) asks for another day.
    function today() { return forcedDay || sharedDay || dayKey(); }
    function otherDay() { return !!(forcedDay || sharedDay); }

    //  A link can also carry a score to beat (?vs=915, and &by=bot when the score is the auto-player's).
    //  A score that arrives in a link is only DECLARED: anybody can type a number in a link. It counts as VERIFIED
    //  only when it matches a run on record below (a recorded run that can be played back or repeated).
    var VERIFIED = [
        //  In Neon Command the bot is the opponent, so scores to beat come from players.
    ];
    function readTarget() {
        var search = window.location.search;
        try { if (embedded && window.top.location.search) { search = window.top.location.search; } } catch (err) { /* other origin */ }
        var score = Number((search.match(/[?&]vs=(\d{1,6})(?:&|$)/) || [])[1]);
        if (!score) { return null; }
        var by = (search.match(/[?&]by=(bot)(?:&|$)/) || [])[1] || 'player';
        var verified = VERIFIED.some(function (v) { return v.day === today() && v.score === score && v.by === by; });
        return { score: score, by: by, verified: verified };
    }
    var target = readTarget();

    //  'win', 'tie' or 'lose' against the score to beat; null when the link carried none.
    function outcome(score) {
        if (!target) { return null; }
        return score > target.score ? 'win' : (score === target.score ? 'tie' : 'lose');
    }

    //  Leave a shared challenge and play today's.
    function playToday() {
        try { window.sessionStorage.setItem('nc.today', '1'); } catch (err) { /* no storage */ }
        window.location.reload();
    }
    function challengeNumber(key) { return toUtcDays(key || today()) - toUtcDays(CONFIG.firstDay) + 1; }

    function hash(str) {                       // FNV-1a, 32 bits
        var h = 2166136261;
        for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
        return h >>> 0;
    }

    function mulberry32(seed) {
        var a = seed >>> 0;
        return function () {
            a = (a + 0x6D2B79F5) >>> 0;
            var t = a;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    //  A random generator for today's challenge. The same tag gives the same sequence to everyone.
    function rng(tag) { return mulberry32(hash(today() + '|' + tag)); }

    // ---------------------------------------------------------------- local progress

    function read(key, fallback) {
        try { var v = JSON.parse(window.localStorage.getItem(key)); return v === null || v === undefined ? fallback : v; }
        catch (err) { return fallback; }
    }
    function write(key, value) {
        try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* private mode: play without progress */ }
    }

    //  Progress of the challenge being played. A shared challenge of another day has its own record, so it never
    //  replaces today's best score.
    function progressKey() { return otherDay() ? 'nc.shared' : 'nc.day'; }

    function todayProgress() {
        var p = read(progressKey(), null);
        if (!p || p.day !== today()) { p = { day: today(), best: 0, bestWall: 0, attempts: 0 }; }
        return p;
    }

    //  Days in a row with at least one finished game, counting today if already played.
    function currentStreak() {
        var s = read('nc.streak', null);
        if (!s || typeof s.count !== 'number') { return 0; }
        var gap = toUtcDays(today()) - toUtcDays(s.last);
        return gap === 0 || gap === 1 ? s.count : 0;
    }

    function recordRun(result) {
        var p = todayProgress();
        p.attempts += 1;
        var isBest = result.score > p.best;
        if (isBest) { p.best = result.score; p.bestWall = result.wall; }
        var streak = currentStreak();
        if (!otherDay()) {                      // only today's challenge keeps the streak going
            var s = read('nc.streak', null);
            if (!s || s.last !== today()) { streak += 1; write('nc.streak', { last: today(), count: streak }); }
        }
        if (!forcedDay) { write(progressKey(), p); }
        return { best: p.best, bestWall: p.bestWall, attempts: p.attempts, isBest: isBest, streak: Math.max(streak, 1) };
    }

    // ---------------------------------------------------------------- links, sharing

    function withUtm(url, source, medium) {
        var from = onPortal ? 'portal' : (window.location.hostname.indexOf('github.io') >= 0 ? 'ghpages' : 'other');
        return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'utm_source=' + source + '&utm_medium=' + medium +
            '&utm_campaign=d' + today().replace(/-/g, '') + '&utm_content=' + from;
    }

    //  The link of a shared result names its challenge day, so the other person plays the same map and bot.
    //  It also dares the next person to beat this score (declared, as any score in a link).
    function shareUrl(score) {
        return withUtm(CONFIG.portal + CONFIG.playPath + '?d=' + today() + (score ? '&vs=' + score : ''), 'share', 'score');
    }

    //  A trophy for a win, an explosion for a loss (wall = 1 when the player won).
    function wallRow(won) {
        return won ? '🏆' : '💥';
    }
    function shareText(result, summary) {
        var lines = [
            I.t('share.head', { n: challengeNumber(), date: I.shortDate(today()) }),
            '⚔️ ' + I.t(result.wall ? 'share.line.win' : 'share.line.lose', { s: I.number(result.score), w: result.time, d: result.levelName }) +
                (summary.streak > 1 ? ' · 🔥 ' + I.t('share.streak', { n: summary.streak }) : ''),
            wallRow(result.wall)
        ];
        var o = outcome(result.score);
        if (o) {
            lines.push(I.t('share.' + o + '.' + target.by, { t: I.number(target.score), n: I.number(Math.abs(result.score - target.score)) }));
        }
        lines.push(result.score > 0 ? I.t('share.dare.score', { s: I.number(result.score) }) : I.t('share.dare'));
        return lines.join('\n');
    }

    // ---------------------------------------------------------------- anonymous events

    function trackingAllowed() {
        if (navigator.doNotTrack === '1' || window.doNotTrack === '1') { return false; }
        var h = window.location.hostname;
        return window.location.protocol === 'https:' && h !== 'localhost' && h !== '127.0.0.1';
    }

    var sent = [];      // kept for tests and debugging

    function track(name, props) {
        var q = 'ev=' + encodeURIComponent(name) + '&g=' + CONFIG.game + '&d=' + today() + '&h=' + encodeURIComponent(window.location.hostname) +
            '&m=' + (embedded ? 'embed' : 'page') + '&l=' + I.lang;
        Object.keys(props || {}).forEach(function (k) { if (props[k] !== '') { q += '&' + k + '=' + encodeURIComponent(props[k]); } });
        sent.push(q);
        if (!trackingAllowed()) { return; }
        var url = CONFIG.portal + CONFIG.eventsPath + '?' + q;
        try {
            if (navigator.sendBeacon) { navigator.sendBeacon(url); } else { (new Image()).src = url; }
        } catch (err) { /* measurement must never break the game */ }
    }

    //  One anonymous summary per finished game (JOHN-427): numbers about the match, no id, no cookie.
    //  The portal stores it (openarcade-telemetry) to see how people play each level and how the server answers.
    var matches = [];
    //  Our own browsers (?oa_me=1 on the portal, same flag as the traffic report) and test runs are marked, not counted.
    function isOwn() {
        try { return /[?&]oa_me=1/.test(window.location.search) || window.localStorage.getItem('oa_me') === '1'; } catch (err) { return false; }
    }
    function hostKind() {
        var h = window.location.hostname;
        if (h === CONFIG.portalHost) { return 'portal'; }
        if (/itch\.(io|zone)$/.test(h)) { return 'itch'; }
        if (/gamejolt/.test(h)) { return 'gamejolt'; }
        if (/github\.io$/.test(h)) { return 'ghpages'; }
        return 'other';
    }
    //  Experiments (JOHN-427). guide1: half of the browsers that never played get a guided first battle (b), the other
    //  half the game as it was (a). The variant is a coin flip kept in this browser, not an id: it is the same for
    //  everybody who got it. ?exp=a or ?exp=b forces one (tests). newbie = this browser had never played before this page.
    var EXP_ID = 'guide1';
    var exp = (function () {
        var forced = (window.location.search.match(/[?&]exp=([ab])\b/) || [])[1];
        var e = read('nc.exp', null);
        if (forced) { e = { id: EXP_ID, v: forced }; write('nc.exp', e); }
        if (!e || e.id !== EXP_ID || (e.v !== 'a' && e.v !== 'b')) { e = { id: EXP_ID, v: Math.random() < 0.5 ? 'a' : 'b' }; write('nc.exp', e); }
        return e;
    })();
    var newbie = !read('nc.days', null);
    var runsHere = 0;           // battles started on this page
    function guideOn(level) { return exp.v === 'b' && newbie && runsHere === 1 && level !== 'hard'; }

    //  Leaving in the middle of a battle (or on the title screen) also sends a summary, marked quit, so the first
    //  minute can be measured: where people stop. rid is a random number per battle, only to tell a quit summary from
    //  the finished one of the same battle (a tab hidden and then played to the end sends both).
    var rid = '', quitSent = {};
    function newRid() { rid = Math.random().toString(36).slice(2, 10); }
    function onHide() {
        var g = window.game;
        if (!g || !g.matchSummary) { return; }
        var stage = g.state === 'title' ? 'title' : (g.state === 'play' || g.state === 'ending' ? 'play' : null);
        if (!stage || (stage === 'title' && runsHere > 0)) { return; }
        var key = stage === 'title' ? 'title' : rid;
        if (quitSent[key]) { return; }
        quitSent[key] = true;
        sendMatch(g, { attempts: todayProgress().attempts, streak: currentStreak() }, { quit: true, stage: stage });
    }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { onHide(); } });
    window.addEventListener('pagehide', onHide);

    function sendMatch(game, summary, extra) {
        if (!game || !game.matchSummary) { return; }
        var m = game.matchSummary();
        m.game = CONFIG.game; m.day = today(); m.host = hostKind(); m.embed = embedded; m.lang = I.lang;
        m.attempts = summary.attempts; m.streak = summary.streak; m.ver = CONFIG.ver || '';
        m.syn = isOwn();
        m.exp = EXP_ID + ':' + exp.v; m.newbie = newbie; m.rid = rid; m.quit = !!(extra && extra.quit);
        m.stage = (extra && extra.stage) || 'over';
        matches.push(m);
        if (!trackingAllowed()) { return; }
        try {
            var body = JSON.stringify(m);
            //  text/plain keeps it a simple request (no CORS preflight) from itch.io and Game Jolt too.
            if (navigator.sendBeacon) { navigator.sendBeacon(CONFIG.portal + '/t/match', new Blob([body], { type: 'text/plain' })); }
            else { var x = new XMLHttpRequest(); x.open('POST', CONFIG.portal + '/t/match'); x.setRequestHeader('Content-Type', 'text/plain'); x.send(body); }
        } catch (err) { /* measurement must never break the game */ }
    }

    //  Count arrivals that came from a tagged link (shared result, article, another copy of the game).
    function trackArrival() {
        var search = window.location.search;
        try { if (embedded && window.top.location.search) { search = window.top.location.search; } } catch (err) { /* other origin */ }
        var src = (search.match(/[?&]utm_source=([\w-]+)/) || [])[1];
        if (src) { track('arrive', { src: src, med: (search.match(/[?&]utm_medium=([\w-]+)/) || [])[1] || '' }); }
    }

    // ---------------------------------------------------------------- game-over screen

    var overlay = null, lastShare = null, shownAt = 0;

    function el(id) { return document.getElementById(id); }

    function recommended() {
        return CONFIG.recommend[Math.abs(challengeNumber()) % CONFIG.recommend.length];
    }

    function showFallback(text) {
        var box = el('goFallback');
        box.hidden = false;
        el('goText').value = text;
        el('goWhatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(text);
    }

    function share() {
        if (!lastShare || Date.now() - shownAt < CONFIG.buttonsDelayMs) { return; }
        var text = lastShare.text + '\n' + lastShare.url;
        track('share_tap', {});
        if (navigator.share) {
            navigator.share({ text: text }).then(function () { track('share', { how: 'native' }); })
                .catch(function (err) { if (!err || err.name !== 'AbortError') { showFallback(text); } });
        } else {
            showFallback(text);
        }
    }

    function copy() {
        var text = el('goText').value;
        function done() { el('goCopy').textContent = I.t('over.copied'); track('share', { how: 'copy' }); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(function () { el('goText').select(); });
        } else {
            el('goText').select();
            try { if (document.execCommand('copy')) { done(); } } catch (err) { /* the text stays selected to copy by hand */ }
        }
    }

    //  "Built by John Trujillo · How I built it": one link to the game's case on the portfolio (JOHN-427).
    //  medium = where the link was (gameover = the card after a battle, ingame = the line under the help).
    function makerUrl(medium) {
        return CONFIG.maker + '?utm_source=openarcade&utm_medium=' + medium + '&utm_campaign=' + CONFIG.game +
            '&utm_content=' + hostKind() + '#' + CONFIG.game;
    }
    function bindMaker(id, medium) {
        var a = el(id);
        if (!a) { return; }
        a.href = makerUrl(medium);
        //  pf = a click from the game to the portfolio: the jump we want to measure, with the variant and the battle.
        a.addEventListener('click', function () { track('pf', { med: medium, x: EXP_ID + ':' + exp.v, n: runsHere, nb: newbie ? 1 : '' }); });
    }

    function bind() {
        bindMaker('makerLink', 'ingame');
        bindMaker('goMaker', 'gameover');
        //  Inside the portal the page above the game already names who builds it.
        if (el('makerLine')) { el('makerLine').hidden = embedded && onPortal; }
        overlay = el('gameover');
        if (!overlay) { return; }
        el('goShare').addEventListener('click', share);
        el('goCopy').addEventListener('click', copy);
        el('goWhatsapp').addEventListener('click', function () { track('share', { how: 'whatsapp' }); });
        el('goAgain').addEventListener('click', function () {
            if (Date.now() - shownAt < CONFIG.buttonsDelayMs) { return; }
            window.game.restart();
        });
        el('goRec').addEventListener('click', function () { track('rec', { to: recommended().id }); });
        el('goMore').addEventListener('click', function () { track('more', {}); });
    }

    //  Called by the game when a run ends.
    function onGameOver(game) {
        //  wall = 1 for a win, bricks = enemy units destroyed, maxCombo = crystals held at the end, powers = units built.
        var result = { score: game.score, wall: game.won ? 1 : 0, bricks: game.stats.kills, maxCombo: game.stats.crystals,
                       powers: game.stats.built, time: game.clock(), level: game.level, levelName: I.t('level.' + game.level) };
        var summary = recordRun(result);
        var o = outcome(result.score);
        //  One of three lines per outcome, picked by the score so the same result always reads the same.
        var joke = o ? I.t('joke.' + o + '.' + target.by + '.' + (result.score % 3)) : '';
        var headline = o ? I.t('over.' + o, { t: I.number(target.score), n: I.number(Math.abs(result.score - target.score)) }) : '';
        lastShare = { text: shareText(result, summary), url: shareUrl(result.score), outcome: o, headline: headline, joke: joke };
        track('over', { s: result.score, w: result.wall, k: result.bricks, c: result.maxCombo, p: result.powers, df: result.level, n: summary.attempts,
                        o: o || '', vs: target ? target.score : '' });
        sendMatch(game, summary);
        if (window.NeonBoard) { window.NeonBoard.send(game); }        // verified ranking (js/board.js)
        //  A portal that embeds the game with its SDK shows its own game-over screen over this one.
        //  The shared celebration (js/neon-fx.js, one for every Neon game): a win or a tie against a score to beat,
        //  a new best of the day, or a loss against a score to beat. On the card, or over the game inside a portal.
        var fx = o === 'win' || o === 'tie' ? 'win' : (summary.isBest && result.score > 0 ? 'best' : (o === 'lose' ? 'lose' : null));
        var fxOnCard = !!overlay && !(embedded && window.PortalSDK);
        if (fx && window.NeonFx && !fxOnCard) { window.NeonFx.celebrate(fx, false); }
        if (!overlay || (embedded && window.PortalSDK)) { return summary; }

        el('goTitle').textContent = I.t('over.title', { n: challengeNumber(), date: I.shortDate(today()) });
        //  Different card for a win, a loss and a tie against the score to beat.
        overlay.className = o ? 'outcome-' + o : '';
        el('goOutcome').hidden = !o; el('goJoke').hidden = !o;
        el('goOutcome').textContent = headline; el('goJoke').textContent = joke;
        el('goScore').textContent = I.number(result.score);
        el('goMeta').textContent = I.t(result.wall ? 'over.meta' : 'over.meta.plain', { w: result.time, k: result.bricks, c: result.powers });
        el('goRow').textContent = wallRow(result.wall);
        el('goBest').textContent = (summary.isBest ? I.t('over.newbest') : I.t('over.best', { best: I.number(summary.best) })) +
            ' · 🔥 ' + I.t(summary.streak === 1 ? 'over.streak.one' : 'over.streak.many', { n: summary.streak });
        el('goFallback').hidden = true;
        el('goCopy').textContent = I.t('over.copy');

        //  Inside the portal the page around the game already lists the other games.
        var rec = recommended(), links = el('goLinks');
        links.hidden = embedded && onPortal;
        el('goRec').href = withUtm(CONFIG.portal + '/play/' + rec.id, 'game', 'gameover');
        el('goRecEmoji').textContent = rec.emoji;
        el('goRecTitle').textContent = rec.title;
        el('goRecHook').textContent = I.t('rec.' + rec.id);
        el('goMore').href = withUtm(CONFIG.portal + '/play', 'game', 'gameover-more');
        el('goMore').textContent = I.t('over.more', { host: CONFIG.portalHost });

        shownAt = Date.now();
        overlay.hidden = false;
        if (el('goFx')) { el('goFx').hidden = true; }
        if (fx && window.NeonFx) { window.NeonFx.celebrate(fx, true); }
        document.body.classList.add('over');
        return summary;
    }

    //  The full text of the last result, link included (for portals that show their own share button).
    function shareMessage() { return lastShare ? lastShare.text + '\n' + lastShare.url : null; }
    //  For portals: the headline and the line of the last result ('win', 'tie', 'lose' or null).
    function lastResult() { return lastShare ? { outcome: lastShare.outcome, headline: lastShare.headline, joke: lastShare.joke } : null; }

    function hideOverlay() {
        if (overlay) { overlay.hidden = true; }
        document.body.classList.remove('over');
    }

    //  True while the game-over buttons and the restart key are still locked.
    function locked() { return Date.now() - shownAt < CONFIG.buttonsDelayMs; }

    function onRunStart() {
        hideOverlay();
        runsHere += 1; newRid();
        if (window.NeonFx) { window.NeonFx.preload(); }
        //  "Did this player come back?" without knowing who they are: the run reports how many different days this
        //  browser has played (dp) and the current streak (st). They are counts, not identifiers.
        var days = read('nc.days', null);
        if (!days || typeof days.count !== 'number') { days = { last: '', count: 0 }; }
        if (!otherDay() && days.last !== today()) { days = { last: today(), count: days.count + 1 }; write('nc.days', days); }
        track('run', { n: todayProgress().attempts + 1, sh: sharedDay ? 1 : '', dp: Math.max(days.count, 1), st: currentStreak(),
                       vs: target ? target.score : '', x: EXP_ID + ':' + exp.v, nb: newbie ? 1 : '' });
    }

    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', bind); } else { bind(); }

    window.NeonDaily = {
        CONFIG: CONFIG, today: today, challengeNumber: challengeNumber, rng: rng,
        sharedDay: sharedDay, otherDay: otherDay, playToday: playToday, target: target, outcome: outcome, lastResult: lastResult,
        todayProgress: todayProgress, currentStreak: currentStreak, recordRun: recordRun,
        shareText: shareText, shareUrl: shareUrl, shareMessage: shareMessage, withUtm: withUtm, makerUrl: makerUrl, wallRow: wallRow,
        track: track, trackArrival: trackArrival, sent: sent, matches: matches, sendMatch: sendMatch,
        trackingAllowed: trackingAllowed, isOwn: isOwn,
        onRunStart: onRunStart, guideOn: guideOn, exp: function () { return exp; }, onGameOver: onGameOver, hideOverlay: hideOverlay, locked: locked,
        embedded: embedded, onPortal: onPortal
    };
})();
