/*a box grows out of the button that opens it and shrinks back into it (shared)*/
const growTime = 380;
const shrinkTime = 240;

// what is inside follows piece by piece
function bringIn(pieces, from, step) {
    pieces.forEach(function (piece, index) {
        piece.animate([from, { opacity: 1, transform: "none" }], { duration: 280, delay: 110 + index * step, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" });
    });
}

// one thing that opens: its button and its panel
function makeGrowing(button, panel) {
    const frame = document.createElement("div");
    let amount = 0, loop = null, moving = panel;
    frame.className = "menu-frame";
    frame.setAttribute("aria-hidden", "true");
    // a popover stands above everything, the frame has to as well
    if (frame.showPopover) frame.popover = "manual";

    function mix(from, to) { return from + (to - from) * amount; }

    function draw(shown) {
        const from = button.getBoundingClientRect(), to = shown.getBoundingClientRect();
        const round = Math.min(parseFloat(getComputedStyle(button).borderTopLeftRadius) || 0, from.height / 2) * (1 - amount);
        const left = mix(from.left, to.left), top = mix(from.top, to.top), right = mix(from.right, to.right), bottom = mix(from.bottom, to.bottom);
        shown.style.clipPath = `inset(${top - to.top}px ${to.right - right}px ${to.bottom - bottom}px ${left - to.left}px round ${round}px)`;
        frame.style.transform = `translate(${left}px, ${top}px)`;
        frame.style.width = right - left + "px";
        frame.style.height = bottom - top + "px";
        frame.style.borderRadius = round + "px";
        // the content waits until there is room for it
        frame.style.setProperty("--filled", clamp(3 - amount * 3.4) * 100 + "%");
    }

    // what moved before, a copy has nothing left to do
    function drop() {
        if (loop) loop.stop();
        loop = null;
        frame.remove();
        if (moving !== panel) moving.remove();
        panel.style.clipPath = "";
        panel.classList.remove("is-growing");
    }

    function move(shown, goal) {
        const start = amount;
        drop();
        moving = shown;
        shown.classList.add("is-growing");
        document.body.append(frame);
        if (frame.showPopover && !frame.matches(":popover-open")) frame.showPopover();
        amount = start;
        draw(shown);
        loop = playFor(goal ? growTime : shrinkTime, function (part) {
            amount = start + (goal - start) * (goal ? 1 - Math.pow(1 - part, 4) : easeInOut(part));
            draw(shown);
        }, drop);
    }

    // at once, without the way there
    function end() {
        drop();
        amount = 0;
    }

    return {
        end: end,
        open: function (pieces, from, step) {
            if (!button.getBoundingClientRect().width) return end();
            move(panel, 1);
            bringIn(pieces, from, step);
        },
        // shown: what shrinks, the panel itself or a copy of it
        close: function (shown = panel) {
            if (button.getBoundingClientRect().width) return move(shown, 0);
            end();
            if (shown !== panel) shown.remove();
        }
    };
}
