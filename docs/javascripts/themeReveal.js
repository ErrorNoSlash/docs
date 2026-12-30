/*the new colours grow out of a button as a circle*/
const themeRevealTime = 600;

// nothing else moves during a switch
function startThemeSwitch() {
    document.documentElement.classList.add("theme-switching");
}

function endThemeSwitch() {
    const html = document.documentElement;
    ["--reveal-x", "--reveal-y", "--reveal-radius", "--reveal-time"].forEach(function (name) { html.style.removeProperty(name); });
    html.classList.remove("theme-switching");
}

// changes the colours at once, without the circle
function switchAtOnce(change) {
    startThemeSwitch();
    change();
    requestAnimationFrame(function () { requestAnimationFrame(endThemeSwitch); });
}

// when the circle has grown to a part of its size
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

// change sets the new colours, colorBar the address bar once the circle covers the top
function revealTheme(button, change, colorBar) {
    if (!document.startViewTransition) {
        switchAtOnce(function () {
            change();
            colorBar();
        });
        return;
    }
    const html = document.documentElement;
    const box = button.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const width = window.innerWidth;
    const height = Math.max(window.innerHeight, screen.height || 0);
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

    const transition = document.startViewTransition(function () {
        html.style.setProperty("--reveal-x", x + "px");
        html.style.setProperty("--reveal-y", y + "px");
        html.style.setProperty("--reveal-radius", radius + "px");
        html.style.setProperty("--reveal-time", themeRevealTime + "ms");
        startThemeSwitch();
        change();
    });
    const topCovered = Math.hypot(Math.max(x, width - x), y) / radius;
    transition.ready.then(function () { setTimeout(colorBar, revealMomentFor(topCovered)); }, colorBar);
    transition.finished.finally(endThemeSwitch);
}
