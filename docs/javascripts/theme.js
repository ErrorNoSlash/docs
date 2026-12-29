/*the theme button in the header (zensical's own light / dark toggle): the new colours grow out of the button
  as a circle and the sun and moon turn, like on the other sites. zensical still does the switching and
  remembers the choice, this only wraps it in the circle. the circle is the blog's (theme-switcher.js)*/
// how long the circle takes to cover the screen (extra.css, THEME SWITCH, gets it from here)
const themeRevealTime = 600;

// the browser bar (the address bar on phones) in the colour of the page
function colorBrowserBar() {
    const bar = document.querySelector('meta[name="theme-color"]');
    const background = getComputedStyle(document.body).getPropertyValue("--background").trim();
    if (bar && background) bar.setAttribute("content", background);
}

// zensical's own switch: tick the other scheme's radio and tell zensical, which recolours the page at once
// and keeps the choice. the icon that comes in turns (extra.css, theme-turned)
function keepTheme(input, barLater) {
    input.checked = true;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    document.documentElement.classList.add("theme-turned");
    document.documentElement.dataset.theme = input.dataset.mdColorScheme === "default" ? "light" : "dark";
    if (!barLater) colorBrowserBar();
}

// for the length of a switch nothing on the page fades or moves (extra.css, THEME SWITCH): the page
// is restyled once, and the picture in the circle stays still while it grows, which phones need to keep up
function startThemeSwitch() {
    document.documentElement.classList.add("theme-switching");
}
function endThemeSwitch() {
    // the circle's numbers go together with the class: one restyle for both
    const html = document.documentElement;
    ["--reveal-x", "--reveal-y", "--reveal-radius", "--reveal-time"].forEach(function (name) { html.style.removeProperty(name); });
    html.classList.remove("theme-switching");
}

// when the circle has grown to a part of its full size (0 to 1), in ms, along the same curve as the
// css (--ease-out): the curve is followed point by point until it gets there
function revealMomentFor(part) {
    const curveText = getComputedStyle(document.documentElement).getPropertyValue("--ease-out");
    const curve = (curveText.match(/[\d.]+/g) || [0.2, 0.8, 0.2, 1]).map(Number);
    for (let step = 0; step <= 100; step++) {
        const t = step / 100;
        const time = 3 * (1 - t) * (1 - t) * t * curve[0] + 3 * (1 - t) * t * t * curve[2] + t * t * t;
        const grown = 3 * (1 - t) * (1 - t) * t * curve[1] + 3 * (1 - t) * t * t * curve[3] + t * t * t;
        if (grown >= part) return time * themeRevealTime;
    }
    return themeRevealTime;
}

// switches with the new colours growing out of the button as a circle where the browser can do it,
// at once otherwise
function revealTheme(input, button) {
    if (!document.startViewTransition) {
        startThemeSwitch();
        keepTheme(input);
        requestAnimationFrame(function () { requestAnimationFrame(endThemeSwitch); });
        return;
    }
    const html = document.documentElement;
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    // far enough for the furthest corner, also on phones where the browser bars come and go
    // (the screen height is the most the page can ever get)
    const width = window.innerWidth;
    const height = Math.max(window.innerHeight, screen.height || 0);
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

    // everything changes inside the switch, after the picture of the old page: one restyle for all of it
    const transition = document.startViewTransition(function () {
        html.style.setProperty("--reveal-x", x + "px");
        html.style.setProperty("--reveal-y", y + "px");
        html.style.setProperty("--reveal-radius", radius + "px");
        html.style.setProperty("--reveal-time", themeRevealTime + "ms");
        startThemeSwitch();
        keepTheme(input, true);
    });
    // the browser bar changes once the circle has covered the whole top edge of the page
    const topCovered = Math.hypot(Math.max(x, width - x), y) / radius;
    transition.ready.then(function () {
        setTimeout(colorBrowserBar, revealMomentFor(topCovered));
    }, colorBrowserBar);
    transition.finished.finally(endThemeSwitch);
}

/* clicking the button: zensical's label points at the other scheme's radio, which is switched with the
   circle instead of at once. on the document, so it keeps working whatever zensical redraws */
document.addEventListener("click", function (e) {
    const button = e.target.closest && e.target.closest('[data-md-component="palette"] label[for]');
    if (!button) return;
    const input = document.getElementById(button.htmlFor);
    if (!input) return;
    e.preventDefault();
    revealTheme(input, button);
});

/* the browser bar in the colours of the theme this page opened with */
colorBrowserBar();
