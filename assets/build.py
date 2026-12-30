"""python3 assets/build.py -> rebuilds the animated SVGs for this README, in a dark and a light version
(and a narrow one for phones). The same building blocks as the mc-site README, and the same file in the docs,
portfolio, Contact and blog repos: only the SITE block below changes (this README's words), the rest is shared.

Animations are SMIL (<animate>/<set>) plus a little CSS, which GitHub renders inside <img>.
The fonts (Outfit and Space Mono, both SIL OFL) are embedded, because an <img> can't load any.
Monospace text uses textLength, so every character is exactly CW wide whatever font ends up drawing it,
and the typed text, the clip and the cursor always line up.

Needs Python 3 and fontTools (pip install fonttools brotli). Inputs live in assets/src/ (the font subsets
and their licences).
"""

# ---------------------------------------------------------------- this README's words
SITE = dict(
    label="Documentation - project write-ups at docs.errornoslash.be",
    # the banner: the prompt types and deletes these, like the sites' tab title
    prompt="dias@docs:~$ ",
    commands=["less homelab.md", "ls ~/docs", "grep '^##' slashyos.md", "zensical serve", "git push"],
    commands_m=["less homelab.md", "ls ~/docs", "zensical serve", "git push"],
    title="DOCUMENTATION",
    sub=["project write-ups · docs.errornoslash.be", "zensical · github pages · pages cms"],
    sub_m=["project write-ups", "zensical · github pages"],
    marquee="WEBSITE * CONTACT * BLOG * SLASHYOS * HOMELAB * DS NETWORK * ",
    motd="Project write-ups that outgrew their READMEs end up here.",
    motd_m=["Project write-ups that", "outgrew their READMEs", "end up here."],
    # the terminal
    term_title="dias@docs: ~",
    term_label="A terminal: the docs folder, a page, its headings, the build and the deploy",
    session=[
        ("$", "ls ~/docs"),
        ("dir", "index.md  websites/  systems/  servers/"),
        ("$", "less systems/homelab.md"),
        (">", "HOMELAB · nixos for the machine, docker for the apps, all of it in git"),
        ("$", "grep '^##' homelab.md"),
        (">", "## Two repos · ## Secrets · ## The front door · ## Services · ..."),
        ("$", "zensical build --clean"),
        (">", "Build finished in 0.4s · no issues found"),
        ("$", "git push"),
        (">", "deployed to docs.errornoslash.be by github actions"),
    ],
    session_m=[
        ("$", "ls ~/docs"),
        ("dir", "index.md  websites/  systems/"),
        ("$", "less homelab.md"),
        (">", "HOMELAB · nixos, docker, git"),
        ("$", "grep '^##' homelab.md"),
        (">", "## Two repos · ## Secrets · ..."),
        ("$", "zensical build --clean"),
        (">", "Build finished in 0.4s"),
        ("$", "git push"),
        (">", "deployed to docs.errornoslash.be"),
    ],
    # the page cards: (number, big word, address, what it is, file)
    page_dir="~/docs",
    pages=[
        ("01", "website", "docs.errornoslash.be/personal-website", "the portfolio: four screens, no build step", "docs/personal-website.md"),
        ("02", "contact", "docs.errornoslash.be/contact", "the link page: six doors on one screen", "docs/contact.md"),
        ("03", "blog", "docs.errornoslash.be/blog", "zola, the terminus theme and my own look", "docs/blog.md"),
        ("04", "slashyos", "docs.errornoslash.be/slashyos", "my nixos flake for desktop and laptop", "docs/slashyos.md"),
        ("05", "homelab", "docs.errornoslash.be/homelab", "nixos, docker, sops and tailscale", "docs/homelab.md"),
        ("06", "network", "docs.errornoslash.be/ds-network", "the minecraft network and its whitelist", "docs/ds-network.md"),
    ],
    # the two windows under the cards
    windows={
        "how-it-works": dict(
            title="dias@docs: ~/docs", title_m="~/docs", keychars=13, keychars_m=8,
            label="How it works: markdown, Zensical, the look of the other sites, GitHub Pages",
            rows=[("$", "cat how-it-works.md"), ("#", "# markdown in, a docs site out, on every push"),
                  ("kv", ("write", "markdown in docs/ · an editor or pages cms")), ("kv", ("build", "zensical · in github actions")),
                  ("kv", ("look", "extra.css + overrides/ · my other sites")), ("kv", ("deploy", "github pages · docs.errornoslash.be")),
                  ("$link", "open docs.errornoslash.be ↗")],
            rows_m=[("$", "cat how-it-works.md"), ("#", "# markdown in, a site out"), ("kv", ("write", "markdown, pages cms")),
                    ("kv", ("build", "zensical")), ("kv", ("look", "my other sites")), ("kv", ("deploy", "github pages")),
                    ("$link", "open docs.errornoslash.be ↗")],
        ),
        "zensical-toml": dict(
            title="dias@docs: ~/docs", title_m="dias@docs: ~", keychars=13, keychars_m=11,
            label="zensical.toml: the site name, the fonts, the menu as a file tree, the colours and the features",
            rows=[("$", "cat zensical.toml"), ("kv", ("site_name", "Documentation")), ("kv", ("fonts", "archivo + sometype mono, served by the site")),
                  ("kv", ("nav", "the docs folder, drawn as a tree")), ("kv", ("palette", "dark #040507 · light #e4e4e4")),
                  ("kv", ("features", "instant pages · search · footer links"))],
            rows_m=[("$", "cat zensical.toml"), ("kv", ("site_name", "Documentation")), ("kv", ("fonts", "archivo + mono")),
                    ("kv", ("nav", "a file tree")), ("kv", ("palette", "#040507 #e4e4e4"))],
        ),
    },
    # the buttons under the motd (the first one is filled)
    links=[("docs", "docs ↗"), ("deploys", "deploys ↗"), ("zensical", "zensical ↗")],
)

# ---------------------------------------------------------------- the engine
# the same in every repo (docs, portfolio, Contact, blog), and the same building blocks as the mc-site README.
# only the SITE block above changes from repo to repo.

import base64
from pathlib import Path

from fontTools.ttLib import TTFont  # only to measure the title font, so a word never runs out of its box

HERE = Path(__file__).parent
SRC = HERE / "src"
OUT = HERE

THEMES = {
    "dark": dict(bg="#040507", fg="#ffffff", text="#AEB5B8", dim="#7d8589", line="#525252", soft="#1c1c1c", echo="#AEB5B8"),
    "light": dict(bg="#e4e4e4", fg="#1a1a1a", text="#3a3a3a", dim="#6a6a6a", line="#6f6f6f", soft="#f6f6f6", echo="#6f6f6f"),
}


def b64(name):
    return base64.b64encode((SRC / name).read_bytes()).decode()


# the sites' fonts (ASCII only, a few KB each). each SVG embeds only the ones it draws with:
# space mono for every card, its bold where text is bold, outfit where there is a big word
MONO_FONT = f"@font-face{{font-family:Mono;font-weight:400;src:url(data:font/woff2;base64,{b64('space-mono-400.woff2')}) format('woff2')}}"
BOLD_FONT = f"@font-face{{font-family:Mono;font-weight:700;src:url(data:font/woff2;base64,{b64('space-mono-700.woff2')}) format('woff2')}}"
DISP_FONT = f"@font-face{{font-family:Disp;font-weight:900;src:url(data:font/woff2;base64,{b64('outfit-900.woff2')}) format('woff2')}}"
FONTS = MONO_FONT + BOLD_FONT + DISP_FONT
MONO = "Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace"
DISPLAY = "Disp, 'Arial Black', 'Helvetica Neue', Arial, sans-serif"

# the title font's widths, to size a word so it fits the room it gets
_OUTFIT = TTFont(SRC / "outfit-900.woff2")
_CMAP, _HMTX, _UPM = _OUTFIT.getBestCmap(), _OUTFIT["hmtx"], _OUTFIT["head"].unitsPerEm


def disp_width(text, size):
    """How wide text is in the title font at this size."""
    return sum(_HMTX[_CMAP[ord(c)]][0] for c in text if ord(c) in _CMAP) * size / _UPM


def fit(text, room, largest):
    """The largest size up to `largest` at which text fits in `room`."""
    return min(largest, room / (disp_width(text, 1) or 1))


# the DS dot matrix from the contact and profile banners, drawn here as blocks
DOTS = [
    (99, 115), (117, 115), (135, 115), (153, 115), (225, 115), (243, 115), (261, 115), (279, 115),
    (99, 133), (117, 133), (153, 133), (171, 133), (207, 133), (225, 133),
    (99, 151), (117, 151), (171, 151), (207, 151), (225, 151), (243, 151), (261, 151),
    (99, 169), (117, 169), (171, 169), (225, 169), (243, 169), (261, 169), (279, 169),
    (99, 187), (117, 187), (171, 187), (261, 187), (279, 187),
    (99, 205), (117, 205), (135, 205), (153, 205), (207, 205), (225, 205), (243, 205), (261, 205),
]


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def mono_text(x, y, s, size, cw, fill, extra=""):
    """Monospace text forced to len(s) * cw wide."""
    return (f'<text x="{x}" y="{y}" font-family="{MONO}" font-size="{size}" fill="{fill}" '
            f'textLength="{len(s) * cw:.1f}" lengthAdjust="spacingAndGlyphs" xml:space="preserve"{extra}>{esc(s)}</text>')


def discrete(attr, frames, dur, extra=""):
    """frames: list of (time_s, value) starting at 0 -> one discrete SMIL animation over dur."""
    times = ";".join(f"{t / dur:.5f}" for t, _ in frames)
    values = ";".join(str(v) for _, v in frames)
    return (f'<animate attributeName="{attr}" dur="{dur}s" repeatCount="indefinite" '
            f'calcMode="discrete" keyTimes="{times}" values="{values}"{extra}/>')


def clean(frames):
    """Sort, drop duplicate times (keep last) and make sure the list starts at 0."""
    out = {}
    for t, v in sorted(frames, key=lambda f: f[0]):
        out[round(t, 4)] = v
    items = sorted(out.items())
    if items[0][0] != 0:
        items.insert(0, (0, items[0][1]))
    return items


def blink(dur="1s"):
    return f'<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.5;1" dur="{dur}" repeatCount="indefinite" calcMode="discrete"/>'


TYPE, DELETE, HOLD, GAP = 0.11, 0.055, 1.8, 0.45


def typing(commands, tx, py, cw, size, fill, cursor_fill, idp):
    """The prompt that types a command, holds it, deletes it and moves on (like the sites' tab title)."""
    windows, now = [], 0.0
    for cmd in commands:
        windows.append((now, cmd))
        now += len(cmd) * TYPE + HOLD + len(cmd) * DELETE + GAP
    cycle = round(now, 2)
    parts, cursor_frames = [], [(0, tx)]
    for i, (start, cmd) in enumerate(windows):
        n = len(cmd)
        frames = [(0, 0)] + [(start + k * TYPE, k * cw) for k in range(1, n + 1)]
        held = start + n * TYPE + HOLD
        frames += [(held + (n - k) * DELETE, k * cw) for k in range(n - 1, -1, -1)]
        cursor_frames += [(ft, tx + w) for ft, w in frames[1:]]
        frames = clean(frames)
        parts.append(f'<clipPath id="{idp}{i}"><rect x="{tx}" y="{py - size * 1.15:.1f}" width="0" height="{size * 1.6:.1f}">'
                     f'{discrete("width", frames, cycle)}</rect></clipPath>'
                     f'<g clip-path="url(#{idp}{i})">{mono_text(tx, py, cmd, size, cw, fill)}</g>')
    cursor = (f'<rect x="{tx}" y="{py - size * .85:.1f}" width="{cw * .9:.1f}" height="{size * 1.08:.1f}" fill="{cursor_fill}">'
              f'{discrete("x", clean(cursor_frames), cycle)}{blink()}</rect>')
    return "".join(parts) + cursor


def graph_paper(t, y, h, W, mobile=False):
    """Graph paper under the marquee, like behind the portfolio's ascii donut."""
    pid = "mgp" if mobile else "gp"
    return (f'<pattern id="{pid}" width="24" height="24" patternUnits="userSpaceOnUse">'
            f'<path d="M24 0H0V24" fill="none" stroke="{t["line"]}" stroke-opacity=".35"/></pattern>'
            f'<rect x="0" y="{y}" width="{W}" height="{h}" fill="{t["soft"]}"/><rect x="0" y="{y}" width="{W}" height="{h}" fill="url(#{pid})"/>')


def marquee_row(t, W, split, H, mobile=False):
    msize, mcw = 22, 13.2
    phrase = SITE["marquee"]
    phrase_w = len(phrase) * mcw
    reps = int(W * 2 / phrase_w) + 2
    my = split + (H - split) / 2 + 8
    halo = f' stroke="{t["soft"]}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"'
    text = "".join(mono_text(f"{20 + r * phrase_w:.1f}", f"{my:.1f}", phrase, msize, mcw, t["fg"], halo) for r in range(reps))
    cid = "mmq" if mobile else "mq"
    return (f'<clipPath id="{cid}"><rect x="1" y="{split + .5}" width="{W - 2}" height="{H - split - 1.5}"/></clipPath>'
            f'<g clip-path="url(#{cid})">{graph_paper(t, split, H - split, W, mobile)}'
            f'<g>{text}<animateTransform attributeName="transform" type="translate" from="0 0" to="{-phrase_w:.1f} 0" '
            f'dur="{phrase_w / 60:.2f}s" repeatCount="indefinite"/></g></g>')


# ---------------------------------------------------------------- banner

def banner(t):
    W, H = 1200, 400
    split = 320
    cw, size = 15.6, 26
    px, py = 390, 92
    ty = 202
    prompt, title = SITE["prompt"], SITE["title"]
    tx = px + len(prompt) * cw

    # the DS logo in blocks: they pop in along the diagonal, then flicker now and then
    blocks = []
    for i, (x, y) in enumerate(DOTS):
        delay = 0.15 + ((x - 99) + (y - 115)) / 900
        flick = 3 + (i * 7919 % 97) / 97 * 9
        blocks.append(f'<rect class="d" x="{x - 8}" y="{y - 8}" width="16" height="16" style="animation-delay:{delay:.2f}s,{flick:.2f}s"/>')
    block_css = f"""
      .d {{ fill: {t['fg']}; transform-box: fill-box; transform-origin: center;
            animation: pop .45s cubic-bezier(.3,1.6,.5,1) both, flick 9s steps(1) infinite; }}
      @keyframes pop {{ from {{ transform: scale(0); }} to {{ transform: scale(1); }} }}
      @keyframes flick {{ 0%, 93%, 100% {{ opacity: 1; }} 94% {{ opacity: .15; }} 96% {{ opacity: 1; }} 97% {{ opacity: .3; }} }}
    """

    # the title in outfit, sized to fit, with two sliced echoes that glitch sideways every few seconds
    tsize = fit(title, W - 386 - 40, 86)
    cap = ty - tsize * .7
    tattr = f'font-family="{DISPLAY}" font-size="{tsize:.1f}" font-weight="900"'
    a_y, a_h, b_y, b_h = cap - 2, tsize * .24, cap + tsize * .42, tsize * .16
    title_svg = f"""
    <clipPath id="sliceA"><rect x="380" y="{a_y:.1f}" width="800" height="{a_h:.1f}"/></clipPath>
    <clipPath id="sliceB"><rect x="380" y="{b_y:.1f}" width="800" height="{b_h:.1f}"/></clipPath>
    <text x="386" y="{ty}" {tattr} fill="{t['fg']}" class="title">{esc(title)}</text>
    <g clip-path="url(#sliceA)"><rect class="echoA" x="380" y="{a_y:.1f}" width="800" height="{a_h:.1f}" fill="{t['bg']}"/><text class="echoA" x="386" y="{ty}" {tattr} fill="{t['echo']}">{esc(title)}</text></g>
    <g clip-path="url(#sliceB)"><rect class="echoB" x="380" y="{b_y:.1f}" width="800" height="{b_h:.1f}" fill="{t['bg']}"/><text class="echoB" x="386" y="{ty}" {tattr} fill="{t['fg']}">{esc(title)}</text></g>
    """
    title_css = """
      .title { animation: rise .8s .3s cubic-bezier(.2,.8,.2,1) both; }
      @keyframes rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
      .echoA, .echoB { opacity: 0; }
      .echoA { animation: glitchA 5s 2s steps(1) infinite; }
      .echoB { animation: glitchB 5s 2s steps(1) infinite; }
      @keyframes glitchA { 0%, 100% { opacity: 0; transform: none; } 80% { opacity: 1; transform: translateX(14px); } 83% { opacity: 1; transform: translateX(-9px); } 86% { opacity: 1; transform: translateX(5px); } 88% { opacity: 0; transform: none; } }
      @keyframes glitchB { 0%, 100% { opacity: 0; transform: none; } 81% { opacity: 1; transform: translateX(-16px); } 84% { opacity: 1; transform: translateX(10px); } 87% { opacity: 0; transform: none; } }
      .sub { animation: rise .7s 1s cubic-bezier(.2,.8,.2,1) both; }
    """
    sub = [mono_text(390, 250 + 36 * i, line, 24, 14.4, t["text"]) for i, line in enumerate(SITE["sub"])]

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W + 10} {H + 10}" role="img" aria-label="{esc(SITE['label'])}">
  <style>{FONTS}{block_css}{title_css}</style>
  <rect x="9.5" y="9.5" width="{W}" height="{H}" fill="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1}" fill="{t['bg']}" stroke="{t['line']}"/>
  <line x1="0" y1="{split}" x2="{W}" y2="{split}" stroke="{t['line']}"/>
  <line x1="340" y1="40" x2="340" y2="{split - 40}" stroke="{t['line']}"/>
  <g>{''.join(blocks)}</g>
  {mono_text(px, py, prompt, size, cw, t['text'])}
  {typing(SITE['commands'], tx, py, cw, size, t['fg'], t['text'], 'cmd')}
  {title_svg}
  <g class="sub">{''.join(sub)}</g>
  {marquee_row(t, W, split, H)}
</svg>
"""


# ---------------------------------------------------------------- terminal

def window_buttons(t, bar, bs):
    """The three round buttons of a window's title bar."""
    return (f'<g fill="none" stroke="{t["text"]}" stroke-width="1.5">'
            f'<circle cx="{25.5 * bs:.1f}" cy="{bar / 2:.1f}" r="{5.5 * bs:.1f}"/><circle cx="{47.5 * bs:.1f}" cy="{bar / 2:.1f}" r="{5.5 * bs:.1f}"/>'
            f'<circle cx="{69.5 * bs:.1f}" cy="{bar / 2:.1f}" r="{5.5 * bs:.1f}"/></g>')


def terminal(t, session=None, W=1200, cw=14.4, size=24, lh=42, top=96, left=36, bar=44, bs=1.0):
    session = session or SITE["session"]
    H = top + len(session) * lh + lh + 16
    TYPE_T, PAUSE, OUT_PAUSE, END_HOLD = 0.07, 0.35, 0.5, 6.0

    events, now = [], 0.9
    for kind, s in session:
        events.append((kind, s, now))
        now += len(s) * TYPE_T + PAUSE if kind == "$" else OUT_PAUSE
    final_prompt_t = now
    cycle = round(now + END_HOLD, 2)

    lines = []
    cursor_x, cursor_y = [(0, left + 2 * cw)], [(0, top - size * .83)]
    for i, (kind, s, start) in enumerate(events):
        y = top + i * lh
        if kind == "$":
            x0 = left + 2 * cw
            frames = clean([(0, 0)] + [(start + k * TYPE_T, k * cw) for k in range(1, len(s) + 1)])
            show = clean([(0, "hidden"), (start, "visible")])
            lines.append(
                f'<g visibility="hidden">{discrete("visibility", show, cycle)}'
                f'{mono_text(left, y, "$", size, cw, t["text"])}</g>'
                f'<clipPath id="t{i}"><rect x="{x0}" y="{y - size * 1.1:.1f}" width="0" height="{size * 1.5:.1f}">{discrete("width", frames, cycle)}</rect></clipPath>'
                f'<g clip-path="url(#t{i})">{mono_text(x0, y, s, size, cw, t["fg"])}</g>'
            )
            cursor_x += [(start, x0)] + [(ft, x0 + w) for ft, w in frames[1:]]
            cursor_y += [(start, y - size * .83)]
        else:
            show = clean([(0, "hidden"), (start, "visible")])
            color = t["fg"] if kind == "dir" else t["text"]
            weight = ' font-weight="700"' if kind == "dir" else ""
            lines.append(f'<g visibility="hidden">{discrete("visibility", show, cycle)}'
                         f'{mono_text(left, y, s, size, cw, color, weight)}</g>')
    fy = top + len(events) * lh
    show = clean([(0, "hidden"), (final_prompt_t, "visible")])
    lines.append(f'<g visibility="hidden">{discrete("visibility", show, cycle)}{mono_text(left, fy, "$", size, cw, t["text"])}</g>')
    cursor_x += [(final_prompt_t, left + 2 * cw)]
    cursor_y += [(final_prompt_t, fy - size * .83)]

    cursor = (f'<rect x="{left + 2 * cw}" y="{top - size * .83:.1f}" width="{cw * 0.9:.1f}" height="{size * 1.08:.1f}" fill="{t["text"]}">'
              f'{discrete("x", clean(cursor_x), cycle)}{discrete("y", clean(cursor_y), cycle)}{blink()}</rect>')

    title = SITE["term_title"]
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{esc(SITE['term_label'])}">
  <style>{MONO_FONT}{BOLD_FONT}</style>
  <rect x="9.5" y="9.5" width="{W - 10}" height="{H - 10}" fill="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{W - 10}" height="{H - 10}" fill="{t['bg']}" stroke="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{W - 10}" height="{bar}" fill="{t['soft']}" stroke="{t['line']}"/>
  {window_buttons(t, bar, bs)}
  {mono_text((W - 10) / 2 - len(title) * 5.4 * bs, bar / 2 + 6 * bs, title, 17 * bs, 10.8 * bs, t['text'])}
  {''.join(lines)}
  {cursor}
</svg>
"""


# ---------------------------------------------------------------- static pieces
# lighter than the banner: they rise in once, only the cursors keep blinking

RISE = """
  .rise { animation: rise .7s cubic-bezier(.2,.8,.2,1) both; }
  @keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
"""


def blink_cursor(x, y, w, h, fill):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}">{blink()}</rect>'


def window(t, W, H, title, body, label, shadow=10, bar=44, right="", vbw=None, ox=0, bs=1.0, fonts=None):
    """A window like the terminal: title bar, three round buttons, hard shadow."""
    w, h = W - shadow, H - shadow
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vbw or W} {H}" role="img" aria-label="{esc(label)}">
  <style>{fonts or MONO_FONT}{RISE}</style>
  <g transform="translate({ox} 0)"><g class="rise">
  <rect x="{shadow - .5}" y="{shadow - .5}" width="{w}" height="{h}" fill="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" fill="{t['bg']}" stroke="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{w - 1}" height="{bar}" fill="{t['soft']}" stroke="{t['line']}"/>
  {window_buttons(t, bar, bs)}
  {mono_text(w / 2 - len(title) * 5.4 * bs, bar / 2 + 6 * bs, title, 17 * bs, 10.8 * bs, t['text'])}
  {right}
  {body}
  </g></g>
</svg>
"""


def page_card(t, num, name, url, desc, src, side="left"):
    W, H = 595, 300
    num_svg = mono_text(W - 10 - 22 - len(num) * 12, 28, num, 20, 12, t["fg"], ' font-weight="700"')
    acw = min(12.6, (W - 10 - 64) / (len(url) + 2))
    body = [
        f'<text x="30" y="128" font-family="{DISPLAY}" font-size="{fit(name, W - 10 - 60, 72):.1f}" font-weight="900" fill="{t["fg"]}">{esc(name)}</text>',
        mono_text(32, 172, url + " ↗", acw / .6, acw, t["fg"]),
        mono_text(32, 208, desc, 18, min(10.8, (W - 10 - 64) / len(desc)), t["text"]),
        f'<line x1="30" y1="232" x2="{W - 40}" y2="232" stroke="{t["line"]}" stroke-dasharray="4 6"/>',
        mono_text(32, 264, "src  " + src, 17, min(10.2, (W - 10 - 64) / (len(src) + 5)), t["text"]),
    ]
    return window(t, W, H, f"{SITE['page_dir']}/{name}", "".join(body), f"{name}: {desc}", right=num_svg, vbw=600,
                  ox=0 if side == "left" else 5, fonts=FONTS)


def text_window(t, title, rows, label, cursor_prompt=True, W=1200, cw=14.4, size=24, lh=42, gap=14, top=96, left=36, keychars=13, bar=44, bs=1.0):
    """rows: (kind, value).
    '$' command (dim prompt, bright command)   '$link' the same, underlined
    '#' comment (dim)                          'kv' (key, value): key, dotted leader, bright value
    """
    keycol = keychars * cw
    out, y = [], top
    for i, (kind, val) in enumerate(rows):
        if kind.startswith("$") and i > 0:
            y += gap
        if kind.startswith("$"):
            out.append(mono_text(left, y, "$", size, cw, t["dim"]))
            out.append(mono_text(left + 2 * cw, y, val, size, cw, t["fg"]))
            if kind == "$link":
                x0 = left + 2 * cw + val.index(" ") * cw + cw
                x1 = left + 2 * cw + len(val.rstrip(" ↗")) * cw
                out.append(f'<line x1="{x0:.1f}" y1="{y + 6}" x2="{x1:.1f}" y2="{y + 6}" stroke="{t["fg"]}" stroke-width="1.5"/>')
        elif kind == "kv":
            k, v = val
            out.append(mono_text(left, y, k, size, cw, t["text"]))
            out.append(f'<line x1="{left + len(k) * cw + 10:.1f}" y1="{y - 7}" x2="{left + keycol - 14:.1f}" y2="{y - 7}" '
                       f'stroke="{t["dim"]}" stroke-width="2" stroke-dasharray="1.5 7" stroke-linecap="round"/>')
            out.append(mono_text(left + keycol, y, v, size, cw, t["fg"]))
        elif kind == "#":
            out.append(mono_text(left, y, val, size, cw, t["dim"], ' font-style="italic"'))
        else:
            out.append(mono_text(left, y, val, size, cw, t["text"]))
        y += lh
    if cursor_prompt:
        y += gap
        out.append(mono_text(left, y, "$", size, cw, t["dim"]))
        out.append(blink_cursor(left + 2 * cw, y - size * .83, cw * .9, size * 1.08, t["text"]))
        y += lh
    H = y - lh + 40 + 10
    return window(t, W, H, title, "".join(out), label, bar=bar, bs=bs)


def pill(t, text, inverted=False):
    cw, size, pad, sh = 13.2, 22, 22, 5
    w = len(text) * cw + pad * 2
    H = 56 + sh
    W = w + sh
    face, ink = (t["fg"], t["bg"]) if inverted else (t["bg"], t["fg"])
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.1f} {H}" role="img" aria-label="{esc(text)}">
  <style>{MONO_FONT}{BOLD_FONT if inverted else ''}{RISE}</style>
  <g class="rise">
  <rect x="{sh - .5}" y="{sh - .5}" width="{w:.1f}" height="56" fill="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{w - 1:.1f}" height="55" fill="{face}" stroke="{t['line']}"/>
  {mono_text(pad, 36, text, size, cw, ink, ' font-weight="700"' if inverted else '')}
  </g>
</svg>
"""


def motd(t):
    """The tagline under the banner: a bordered row with a `$ cat motd` cell."""
    W, sh = 1200, 10
    w, h = W - sh, 84
    cw, size = 14.4, 24
    cell = 236
    label = "$ cat motd"
    text = SITE["motd"]
    tx = cell + 24
    tw = len(text) * cw
    top = 34
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h + sh + top}" role="img" aria-label="{esc(text)}">
  <style>{MONO_FONT}{BOLD_FONT}{RISE}</style>
  <g transform="translate(0 {top})"><g class="rise">
  <rect x="{sh - .5}" y="{sh - .5}" width="{w}" height="{h}" fill="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" fill="{t['bg']}" stroke="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{cell}" height="{h - 1}" fill="{t['soft']}" stroke="{t['line']}"/>
  {mono_text(26, h / 2 + 8, label, size, cw, t['text'])}
  {blink_cursor(26 + len(label) * cw + 6, h / 2 - 12, cw * .9, 26, t['text'])}
  {mono_text(tx, h / 2 + 8, text, size, cw * min(1, (w - tx - 24) / tw), t['fg'], ' font-weight="700"')}
  </g></g>
</svg>
"""


# ---------------------------------------------------------------- phone layouts
# 600 wide instead of 1200, so on a phone everything is drawn about twice as large.
# GitHub swaps them in with <source media="(max-width: 600px)">.

MW = 600
M = dict(W=MW, cw=13.2, size=22, lh=38, top=88, left=26, bar=50, bs=1.3)


def motd_m(t):
    W, sh, top = MW, 8, 22
    w = W - sh
    lines = SITE["motd_m"]
    cw, size, lh = 15.6, 26, 40
    head = 60
    h = head + 26 + len(lines) * lh
    label = "$ cat motd"
    body = "".join(mono_text(26, head + 22 + (i + 1) * lh - 10, ln, size, min(cw, (w - 52) / len(ln)), t["fg"], ' font-weight="700"') for i, ln in enumerate(lines))
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h + sh + top}" role="img" aria-label="{esc(SITE['motd'])}">
  <style>{MONO_FONT}{BOLD_FONT}{RISE}</style>
  <g transform="translate(0 {top})"><g class="rise">
  <rect x="{sh - .5}" y="{sh - .5}" width="{w}" height="{h}" fill="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" fill="{t['bg']}" stroke="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{w - 1}" height="{head}" fill="{t['soft']}" stroke="{t['line']}"/>
  {mono_text(26, head / 2 + 9, label, 26, 15.6, t['text'])}
  {blink_cursor(26 + len(label) * 15.6 + 6, head / 2 - 13, 14, 28, t['text'])}
  {body}
  </g></g>
</svg>
"""


def banner_m(t):
    W, H, split = MW, 420, 352
    k = 0.8
    ox, oy = 30 - (99 - 8) * k, 40 - (115 - 8) * k
    blocks = "".join(f'<rect x="{ox + (x - 8) * k:.1f}" y="{oy + (y - 8) * k:.1f}" width="{16 * k:.1f}" height="{16 * k:.1f}"/>' for x, y in DOTS)
    title = SITE["title"]
    tattr = f'font-family="{DISPLAY}" font-size="{fit(title, W - 234 - 24, 58):.1f}" font-weight="900"'
    cw, size, py = 14.4, 24, 292
    prompt = SITE["prompt"]
    tx = 30 + len(prompt) * cw
    sub = "".join(mono_text(30, 202 + 36 * i, line, 24, min(14.4, (W - 60) / len(line)), t['text']) for i, line in enumerate(SITE["sub_m"]))
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W + 8} {H + 8}" role="img" aria-label="{esc(SITE['label'])}">
  <style>{FONTS}{RISE} .d {{ fill: {t['fg']}; }}</style>
  <rect x="7.5" y="7.5" width="{W}" height="{H}" fill="{t['line']}"/>
  <rect x="0.5" y="0.5" width="{W - 1}" height="{H - 1}" fill="{t['bg']}" stroke="{t['line']}"/>
  <line x1="0" y1="{split}" x2="{W}" y2="{split}" stroke="{t['line']}"/>
  <g class="d">{blocks}</g>
  <line x1="214" y1="40" x2="214" y2="128" stroke="{t['line']}"/>
  <text x="234" y="106" {tattr} fill="{t['fg']}" class="rise">{esc(title)}</text>
  <line x1="30" y1="160" x2="{W - 30}" y2="160" stroke="{t['line']}" stroke-dasharray="4 6"/>
  <g class="rise">{sub}</g>
  {mono_text(30, py, prompt, size, cw, t['text'])}
  {typing(SITE['commands_m'], tx, py, cw, size, t['fg'], t['text'], 'mcmd')}
  {marquee_row(t, W, split, H, mobile=True)}
</svg>
"""


def page_card_m(t, num, name, url, side="left"):
    """A half-width card for phones: just the name and the address, both large."""
    W, H, bar = 595, 300, 60
    num_svg = mono_text(W - 10 - 24 - len(num) * 15.6, bar / 2 + 9, num, 26, 15.6, t["fg"], ' font-weight="700"')
    acw = min(21.6, (W - 10 - 60) / (len(url) + 2))
    body = (f'<text x="28" y="{bar + 120}" font-family="{DISPLAY}" font-size="{fit(name, W - 10 - 56, 104):.1f}" font-weight="900" fill="{t["fg"]}">{esc(name)}</text>'
            + mono_text(30, bar + 196, url + " ↗", acw / .6, acw, t["fg"]))
    return window(t, W, H, "~/" + name, body, f"{name}: {url}", bar=bar, bs=1.4, right=num_svg, vbw=600,
                  ox=0 if side == "left" else 5, fonts=FONTS)


# the footer row, the same under every README
FOOTER = [
    ("copy", "©Dias Stas"),
    ("website", "website ↗"),
    ("blog", "blog ↗"),
    ("contact", "contact ↗"),
    ("gitlab", "gitlab ↗"),
    ("mastodon", "mastodon ↗"),
]


# ---------------------------------------------------------------- write them all

if __name__ == "__main__":
    for name, theme in THEMES.items():
        (OUT / f"banner-{name}.svg").write_text(banner(theme))
        (OUT / f"banner-m-{name}.svg").write_text(banner_m(theme))
        (OUT / f"motd-{name}.svg").write_text(motd(theme))
        (OUT / f"motd-m-{name}.svg").write_text(motd_m(theme))
        (OUT / f"terminal-{name}.svg").write_text(terminal(theme))
        (OUT / f"terminal-m-{name}.svg").write_text(terminal(theme, session=SITE["session_m"], **M))
        # the two windows under the page cards (how-it-works.md and the site's config or style file)
        for key, win in SITE["windows"].items():
            (OUT / f"{key}-{name}.svg").write_text(text_window(theme, win["title"], win["rows"], win["label"], keychars=win.get("keychars", 13)))
            (OUT / f"{key}-m-{name}.svg").write_text(text_window(theme, win["title_m"], win["rows_m"], win["label"], keychars=win.get("keychars_m", 11), gap=12, **M))
        for i, (num, page, url, desc, src) in enumerate(SITE["pages"]):
            side = "left" if i % 2 == 0 else "right"
            (OUT / f"page-{page}-{name}.svg").write_text(page_card(theme, num, page, url, desc, src, side))
            (OUT / f"page-{page}-m-{name}.svg").write_text(page_card_m(theme, num, page, url, side))
        for i, (key, text) in enumerate(SITE["links"]):
            (OUT / f"link-{key}-{name}.svg").write_text(pill(theme, text, inverted=i == 0))
        for key, text in FOOTER:
            (OUT / f"footer-{key}-{name}.svg").write_text(pill(theme, text, inverted=key == "copy"))
    print("ok")
