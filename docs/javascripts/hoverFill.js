/*colour fills what the mouse points at, a circle that starts at the mouse*/
const fillRound = ".md-search__button, .md-typeset .grid.cards > ul > li, .md-typeset .md-button, .md-top, .md-social__link";
const fillTime = 400;
const fillEase = "cubic-bezier(0.65, 0, 0.35, 1)";

// the closed and the open fill for where the mouse crosses the edge
function roundFill(box, x, y) {
    const size = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) + 2;
    return [`circle(0px at ${x}px ${y}px)`, `circle(${size}px at ${x}px ${y}px)`];
}

function addFill(square) {
    const fill = document.createElement("span");
    let motion = null;
    fill.className = "fill";
    square.classList.add("has-fill");
    square.append(fill);

    function moveFill(e, isFilling) {
        const box = square.getBoundingClientRect(), own = fill.getBoundingClientRect();
        const [closed, open] = roundFill(box, e.clientX - own.left, e.clientY - own.top);
        const isBusy = motion && motion.playState === "running";
        const from = isBusy ? getComputedStyle(fill).clipPath : isFilling ? closed : open;
        if (motion) motion.cancel();
        fill.style.cssText = "";
        motion = fill.animate([
            { clipPath: from, visibility: "visible" },
            { clipPath: isFilling ? open : closed, visibility: "visible" }
        ], { duration: fillTime, easing: fillEase, fill: isFilling ? "forwards" : "none" });
        // full: no shape any more, so a card that grows stays covered
        if (isFilling) motion.onfinish = function () {
            fill.style.cssText = "clip-path: none; visibility: visible";
            motion.cancel();
        };
    }

    onMouse(square, "pointerenter", function (e) { moveFill(e, true); });
    onMouse(square, "pointerleave", function (e) { moveFill(e, false); });
}

// added on the first visit of the mouse, so squares that come in later work too
onMouse(document, "pointerover", function (e) {
    const square = e.target.closest(fillRound);
    if (square && !square.querySelector(":scope > .fill")) addFill(square);
});
