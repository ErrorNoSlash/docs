/*the dot that follows the mouse and opens into a circle over links*/
const cursor = document.querySelector("[data-cursor]");
const cursorFollow = 0.42;
const cursorGrowth = 0.2;
const cursorDotSize = 0.2;
const cursorLinkSize = 0.76;
const cursorPressSize = 0.8;

let pointerX = 0, pointerY = 0, cursorX = 0, cursorY = 0;
let cursorSize = 0, wantedSize = cursorDotSize;
let isPressed = false;

const cursorLoop = makeLoop(function (now, frames) {
    const size = wantedSize * (isPressed ? cursorPressSize : 1);
    cursorX += (pointerX - cursorX) * glideStep(cursorFollow, frames);
    cursorY += (pointerY - cursorY) * glideStep(cursorFollow, frames);
    cursorSize += (size - cursorSize) * glideStep(cursorGrowth, frames);
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) scale(${cursorSize})`;
    return Math.abs(pointerX - cursorX) + Math.abs(pointerY - cursorY) > 0.1 || Math.abs(size - cursorSize) > 0.002;
});

onMouse(window, "pointermove", function (e) {
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (!document.body.classList.contains("cursor-visible")) {
        cursorX = pointerX;
        cursorY = pointerY;
        document.body.classList.add("cursor-visible");
    }
    document.body.classList.remove("cursor-away");
    cursorLoop.wake();
});

// a dot, or a circle over links
function aimCursor(target) {
    if (!target.closest) return;
    const isLink = target.closest("a, button, label[for], summary, [role='option']");
    wantedSize = isLink ? cursorLinkSize : cursorDotSize;
    document.body.classList.toggle("cursor-on-field", Boolean(target.closest("input, textarea")));
    cursorLoop.wake();
}

// also fires when the page scrolls under a still mouse
onMouse(document, "pointerover", function (e) { aimCursor(e.composedPath()[0]); });

onMouse(window, "pointerdown", function () {
    isPressed = true;
    cursorLoop.wake();
});

window.addEventListener("pointerup", function () {
    isPressed = false;
    cursorLoop.wake();
});

// fades out when the mouse leaves the window
document.addEventListener("mouseout", function (e) {
    if (!e.relatedTarget) document.body.classList.add("cursor-away");
});

// the search opens above everything, so the cursor has to go up there too
function liftCursor() {
    if (cursor.matches(":popover-open")) cursor.hidePopover();
    cursor.showPopover();
}

if (cursor.showPopover) {
    cursor.popover = "manual";
    liftCursor();
    ["click", "keydown"].forEach(function (type) {
        document.addEventListener(type, function () { requestAnimationFrame(liftCursor); }, true);
    });
}
