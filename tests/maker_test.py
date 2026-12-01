# JOHN-427: "Built by John Trujillo" card + in-game link -> portfolio case, and the pf event.
import base64, json, subprocess, sys, time
from playwright.sync_api import sync_playwright
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8198", "-d", "/site"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
ok = True
def check(name, cond, info=""):
    global ok
    print(("PASS " if cond else "FAIL ") + name, info); ok = ok and bool(cond)
def shot(pg, name):
    cdp = pg.context.new_cdp_session(pg)
    d = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 70})["data"]
    print("SHOT", name, d)
with sync_playwright() as p:
    b = p.chromium.launch()
    for lang, dev in (("es", "iPhone 13"), ("en", None)):
        ctx = b.new_context(**(p.devices[dev] if dev else {"viewport": {"width": 1280, "height": 800}}), locale="es-EC" if lang == "es" else "en-US")
        pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        pg.goto(f"http://127.0.0.1:8198/index.html?day=2026-11-22&d=2026-11-22&lang={lang}&exp=b"); pg.wait_for_timeout(2000)
        info = pg.evaluate("""() => { const a = document.getElementById('makerLink'), l = document.getElementById('makerLine');
            return { href: a.href, text: a.textContent, hidden: l.hidden, vis: a.getBoundingClientRect().height > 0 }; }""")
        check(f"{lang} in-game link", info["vis"] and not info["hidden"] and "utm_medium=ingame" in info["href"] and info["href"].endswith("#neon-command")
              and "utm_source=openarcade" in info["href"] and "utm_campaign=neon-command" in info["href"], json.dumps(info))
        pg.add_script_tag(content=open("/site/tests/player.js").read())
        pg.evaluate("() => { game.frame = function () {}; NCPlayer.install(game, {}); let n = 0; while (n < 600 * 120 && game.state !== 'over') { game.update(1/120); n++; } game.draw(); }")
        pg.wait_for_timeout(2500)
        card = pg.evaluate("""() => { const go = document.getElementById('gameover'), m = document.getElementById('goMaker'), r = m.getBoundingClientRect();
            return { shown: !go.hidden, href: m.href, text: m.innerText, h: r.height, bottom: r.bottom, vh: window.innerHeight }; }""")
        check(f"{lang} game-over card", card["shown"] and card["h"] > 20 and "utm_medium=gameover" in card["href"], json.dumps(card, ensure_ascii=False))
        want = {"es": "un ingeniero con agentes de IA", "en": "one engineer shipping with AI agents"}[lang]
        check(f"{lang} copy", want in card["text"])
        pg.evaluate("() => { document.addEventListener('click', e => e.preventDefault(), true); setTimeout(() => {}, 0); }")
        pg.evaluate("() => { const m = document.getElementById('goMaker'); m.addEventListener('click', e => e.preventDefault()); }")
        pg.wait_for_timeout(800)   # the card's buttons ignore taps for 700 ms (only share/again); the link does not, but wait anyway
        pg.evaluate("() => document.getElementById('goMaker').click()")
        sent = pg.evaluate("() => NeonDaily.sent.filter(q => q.indexOf('ev=pf') === 0)")
        check(f"{lang} pf event", len(sent) == 1 and "med=gameover" in sent[0] and "x=guide1%3Ab" in sent[0], json.dumps(sent))
        check(f"{lang} no page errors", not errs, json.dumps(errs))
        pg.evaluate("() => document.getElementById('gameover').scrollIntoView()")
        shot(pg, f"{lang}-card")
        ctx.close()
    b.close()
srv.terminate()
print("RESULT", "OK" if ok else "FAIL")
