/*controls custom cursor: one small square that sits right on the pointer, no trail.
  It only moves with a real mouse; fingers and pens keep the normal cursor*/
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorLinks = "a, button, label, input, textarea, select, summary";

/* the square follows the pointer and knows when it is over something you can click */
window.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;

    cursorDot.style.transform = "translate3d(" + e.clientX + "px, " + e.clientY + "px, 0)";
    // over something you can click: the square grows a little (the css does the size)
    const isOverLink = Boolean(e.target.closest && e.target.closest(cursorLinks));
    document.body.classList.toggle("cursor-on-link", isOverLink);
    document.body.classList.add("cursor-visible");
    document.body.classList.remove("cursor-away");
}, { passive: true });

/* the mouse leaves the window: the square hides instead of staying stuck at the edge */
document.addEventListener("mouseout", function (e) {
    if (!e.relatedTarget) document.body.classList.add("cursor-away");
});

/* menus and dialogs that open in the browser's top layer (the blog's menu on small screens, the docs' search)
   are drawn over every z-index. so the square lives in that layer too, as a manual popover (which never closes
   anything else), and is lifted back on top right after anything could have opened there */
function liftCursor() {
    try {
        if (cursorDot.matches(":popover-open")) cursorDot.hidePopover();
        cursorDot.showPopover();
    } catch (error) { }
}

if (typeof cursorDot.showPopover === "function") {
    cursorDot.setAttribute("popover", "manual");
    liftCursor();
    ["click", "keydown"].forEach(function (type) {
        document.addEventListener(type, function () { requestAnimationFrame(liftCursor); }, true);
    });
    document.addEventListener("toggle", function (e) {
        if (e.target !== cursorDot) requestAnimationFrame(liftCursor);
    }, true);
}
