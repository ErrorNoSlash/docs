/*a menu grows out of its button and shrinks back into it, the same in the docs and the blog*/
const growTime = 380;
const shrinkTime = 240;

// every row you see, once
function menuRows(panel) {
    return [...panel.querySelectorAll("a, label, .md-nav__title, .outline-title")].filter(function (row) { return row.offsetWidth && !row.parentElement.closest("a, label"); });
}

// rows come in one after the other, the line beside them grows along
function bringRows(rows, line) {
    const step = Math.min(26, 340 / rows.length), time = 280, delay = 110;
    rows.forEach(function (row, index) {
        row.animate([{ opacity: 0, transform: "translate(-0.6rem, 0.4rem)" }, { opacity: 1, transform: "none" }], { duration: time, delay: delay + index * step, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" });
    });
    if (!line) return;
    // its box is empty and stands under the list, the line hangs out above it
    const height = line.parentElement.offsetHeight + "px";
    line.animate([{ clipPath: `inset(-${height} -3rem ${height} -3rem)` }, { clipPath: `inset(-${height} -3rem 0px -3rem)` }], { duration: time + rows.length * step, delay: delay, easing: "ease-out", fill: "backwards" });
}

// one thing that opens: its button and its panel
function makeGrowing(button, panel) {
    const frame = document.createElement("div");
    let amount = 0, loop = null;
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
        frame.style.setProperty("--cover", clamp(3 - amount * 3.4) * 100 + "%");
    }

    function move(shown, goal, done) {
        const start = amount;
        if (loop) loop.stop();
        document.body.append(frame);
        if (frame.showPopover && !frame.matches(":popover-open")) frame.showPopover();
        amount = start;
        draw(shown);
        loop = playFor(goal ? growTime : shrinkTime, function (part) {
            amount = start + (goal - start) * (goal ? 1 - Math.pow(1 - part, 4) : easeInOut(part));
            draw(shown);
        }, function () {
            loop = null;
            frame.remove();
            shown.style.clipPath = "";
            done();
        });
    }

    return {
        open: function () {
            panel.classList.add("is-growing");
            if (!button.getBoundingClientRect().width) return panel.classList.remove("is-growing");
            move(panel, 1, function () { panel.classList.remove("is-growing"); });
            bringRows(menuRows(panel), panel.querySelector(".outline-lines-box"));
        },
        // shown: what shrinks, the panel itself or a copy of it
        close: function (shown = panel) {
            shown.classList.add("is-growing");
            if (!button.getBoundingClientRect().width) return shown.classList.remove("is-growing");
            move(shown, 0, function () {
                shown.classList.remove("is-growing");
                if (shown !== panel) shown.remove();
            });
        }
    };
}

// follows a menu: isOpen says how it stands after something changed
function followMenu(button, panel, watched, attribute, isOpen) {
    if (!button || !panel) return;
    const menu = makeGrowing(button, panel);
    let wasOpen = isOpen();
    function check() {
        if (isOpen() === wasOpen) return;
        wasOpen = !wasOpen;
        if (wasOpen) menu.open();
        else menu.close();
    }
    if (attribute) new MutationObserver(check).observe(watched, { attributes: true, attributeFilter: [attribute] });
    else watched.addEventListener("change", check);
    // some of them are closed by a script
    document.addEventListener("click", function () { setTimeout(check); });
}

// the docs: the menu on phones and "on this page" behind the round button
const drawerToggle = document.querySelector("#__drawer"), headingsToggle = document.querySelector("#__toc");
if (drawerToggle) followMenu(document.querySelector('[data-md-component="drawer"]'), document.querySelector(".md-sidebar--primary"), drawerToggle, "", function () { return drawerToggle.checked; });
if (headingsToggle) followMenu(document.querySelector(".md-sidebar-button"), document.querySelector(".md-sidebar--secondary .md-sidebar__inner"), headingsToggle, "", function () { return headingsToggle.checked; });

// the blog: the menu on phones is a popover, it is gone at once when it closes, so a copy shrinks
const blogMenu = document.querySelector("#nav-menu");
if (blogMenu && blogMenu.showPopover) {
    const growing = makeGrowing(document.querySelector(".main-menu-dropdown-button"), blogMenu);
    blogMenu.addEventListener("beforetoggle", function (e) {
        if (e.newState === "open") return;
        const copy = blogMenu.cloneNode(true);
        copy.popover = "manual";
        copy.removeAttribute("id");
        copy.inert = true;
        // only possible once the menu itself is gone, still before anything is drawn
        requestAnimationFrame(function () {
            document.querySelector(".main-menu-dropdown-button").after(copy);
            copy.showPopover();
            growing.close(copy);
        });
    });
    blogMenu.addEventListener("toggle", function (e) { if (e.newState === "open") growing.open(); });
}

// the blog: the list of themes, on phones it stands in the menu itself
const themeList = document.querySelector(".theme-dropdown");
if (themeList && getComputedStyle(themeList).position === "absolute") {
    followMenu(document.querySelector(".theme-trigger"), themeList, themeList, "class", function () { return themeList.classList.contains("show"); });
}
