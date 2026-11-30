/*
    Neon Command — verified daily ranking (JOHN-427).

    At the end of a battle the game sends its recorded actions to the portal (/t/run). The server replays them with
    the same game code (on cairo) and only a score that comes out of those actions enters the ranking (/t/board).
    The 🏆 button shows today's top 10 per level; the player may set 3-letter initials (kept in this browser).
*/
(function () {
    'use strict';
    var D = window.NeonDaily, I = window.NeonI18n;
    if (!D || !I) { return; }
    var KEY = 'nc.initials', level = null, timer = null, waiting = 0;

    function el(id) { return document.getElementById(id); }
    function api(path) { return D.CONFIG.portal + path; }
    function initials() {
        try { return (window.localStorage.getItem(KEY) || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3); } catch (err) { return ''; }
    }
    function setInitials(v) {
        v = (v || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3);
        try { if (v.length === 3) { window.localStorage.setItem(KEY, v); } else { window.localStorage.removeItem(KEY); } } catch (err) { /* no storage */ }
        return v;
    }

    //  Called by js/daily.js when a battle ends.
    function send(game) {
        if (!game || !game.inputs || !game.inputs.length || !D.trackingAllowed()) { return; }
        var body = { game: D.CONFIG.game, day: D.today(), level: game.level, ver: D.CONFIG.ver, name: initials() || null,
                     inputs: game.inputs, score: game.score, won: !!game.won, battle_s: Math.round(game.battle), syn: D.isOwn() };
        level = game.level; waiting = Date.now();
        try {
            //  text/plain: a simple request, so copies on itch.io and Game Jolt can send it too.
            window.fetch(api('/t/run'), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) })
                .then(function () { if (!el('board').hidden) { load(); } })['catch'](function () { waiting = 0; });
        } catch (err) { waiting = 0; }
    }

    function row(r) {
        var li = document.createElement('li');
        var n = document.createElement('span'); n.className = 'bn'; n.textContent = r.name;
        var s = document.createElement('span'); s.className = 'bs'; s.textContent = I.number(r.score) + (r.won ? ' ✔' : '');
        var t = document.createElement('span'); t.className = 'bt';
        t.textContent = Math.floor(r.battle_s / 60) + ':' + ('0' + (r.battle_s % 60)).slice(-2);
        if (r.name === initials()) { li.className = 'me'; }
        li.appendChild(n); li.appendChild(s); li.appendChild(t);
        return li;
    }

    function render(data) {
        var list = el('boardList'), note = el('boardNote');
        list.innerHTML = '';
        (data.top || []).forEach(function (r) { list.appendChild(row(r)); });
        var lines = [];
        if (!data.top || !data.top.length) { lines.push(I.t('board.empty', { l: I.t('level.' + level) })); }
        if (data.pending > 0) { lines.push(I.t('board.pending', { n: data.pending })); }
        else if (waiting && Date.now() - waiting < 20000) { lines.push(I.t('board.sent')); }
        note.textContent = lines.join(' ');
        //  While something is being verified, look again in a few seconds.
        clearTimeout(timer);
        if (!el('board').hidden && (data.pending > 0 || (waiting && Date.now() - waiting < 20000))) { timer = setTimeout(load, 4000); }
    }

    function load() {
        var tabs = document.querySelectorAll('#boardTabs button');
        for (var i = 0; i < tabs.length; i++) { tabs[i].className = tabs[i].getAttribute('data-lv') === level ? 'on' : ''; }
        el('boardDay').textContent = I.shortDate(D.today());
        try {
            window.fetch(api('/t/board?game=' + D.CONFIG.game + '&day=' + D.today() + '&level=' + level))
                .then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); })
                .then(render)['catch'](function () { el('boardList').innerHTML = ''; el('boardNote').textContent = I.t('board.off'); });
        } catch (err) { el('boardNote').textContent = I.t('board.off'); }
    }

    function open() {
        if (!level) { level = (window.game && window.game.level) || 'normal'; }
        el('board').hidden = false; el('boardInitials').value = initials(); load();
    }
    function close() { el('board').hidden = true; clearTimeout(timer); }

    function bind() {
        if (!el('board')) { return; }
        el('boardBtn').addEventListener('click', function (e) { e.stopPropagation(); if (el('board').hidden) { open(); } else { close(); } });
        el('boardClose').addEventListener('click', function (e) { e.stopPropagation(); close(); });
        var tabs = document.querySelectorAll('#boardTabs button');
        for (var i = 0; i < tabs.length; i++) {
            tabs[i].addEventListener('click', function (e) { e.stopPropagation(); level = this.getAttribute('data-lv'); load(); });
        }
        el('boardInitials').addEventListener('input', function () {
            var v = this.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3);
            if (v !== this.value) { this.value = v; }
            setInitials(v);
        });
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', bind); } else { bind(); }

    window.NeonBoard = { send: send, open: open, close: close, load: load, initials: initials };
})();
