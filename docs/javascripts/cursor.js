/*a small dot on the mouse, a bit bigger over links*/
const cursor = document.querySelector("[data-cursor]");
let isCursorShown = false;

onMouse(window, "pointermove", function (e) {
    cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
    if (isCursorShown) return;
    isCursorShown = true;
    document.documentElement.classList.add("has-cursor");
    cursor.classList.remove("is-away");
});

// also fires when the page scrolls under a still mouse
onMouse(document, "pointerover", function (e) {
    const target = e.composedPath()[0];
    if (!target.closest) return;
    cursor.classList.toggle("is-on-link", Boolean(target.closest("a, button, label[for], summary, [role='option']")));
    cursor.classList.toggle("is-on-fill", Boolean(target.closest(".has-fill")));
    cursor.classList.toggle("is-on-field", Boolean(target.closest("input, textarea")));
});

document.addEventListener("mouseout", function (e) {
    if (e.relatedTarget) return;
    isCursorShown = false;
    cursor.classList.add("is-away");
});

// a menu or the search opens above everything, so the cursor has to go up there too
function liftCursor() {
    if (cursor.matches(":popover-open")) cursor.hidePopover();
    cursor.showPopover();
}

if (cursor.showPopover) {
    cursor.popover = "manual";
    liftCursor();
    document.addEventListener("toggle", function (e) { if (e.target !== cursor && e.newState === "open") liftCursor(); }, true);
    document.addEventListener("click", function (e) { if (e.target.closest(".md-search, [for='__search']")) requestAnimationFrame(liftCursor); }, true);
    document.addEventListener("keydown", function (e) { if (e.ctrlKey || e.metaKey || e.key.length === 1) requestAnimationFrame(liftCursor); }, true);
}
