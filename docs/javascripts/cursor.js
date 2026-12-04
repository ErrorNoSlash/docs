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
