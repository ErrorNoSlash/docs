/*the menus that grow out of their button (growing.js), the same in the docs and the blog*/

// every row you see, once
function menuRows(panel) {
    return [...panel.querySelectorAll("a, label, .md-nav__title, .outline-title")].filter(function (row) { return row.offsetWidth && !row.parentElement.closest("a, label"); });
}

// a menu that opens: rows come in one after the other, the line beside them grows along
function openMenu(menu, panel) {
    const rows = menuRows(panel), step = Math.min(26, 340 / rows.length), line = panel.querySelector(".outline-lines-box");
    menu.open(rows, { opacity: 0, transform: "translate(-0.6rem, 0.4rem)" }, step);
    if (!line) return;
    // its box is empty and stands under the list, the line hangs out above it
    const height = line.parentElement.offsetHeight + "px";
    line.animate([{ clipPath: `inset(-${height} -3rem ${height} -3rem)` }, { clipPath: `inset(-${height} -3rem 0px -3rem)` }], { duration: 280 + rows.length * step, delay: 110, easing: "ease-out", fill: "backwards" });
}

// follows a menu: isOpen says how it stands after something changed
function followMenu(button, panel, watched, attribute, isOpen) {
    if (!button || !panel) return;
    const menu = makeGrowing(button, panel);
    let wasOpen = isOpen();
    function check() {
        if (isOpen() === wasOpen) return;
        wasOpen = !wasOpen;
        if (wasOpen) openMenu(menu, panel);
        else menu.close();
    }
    if (attribute) new MutationObserver(check).observe(watched, { attributes: true, attributeFilter: [attribute] });
    else watched.addEventListener("change", check);
    // some of them are closed by a script
    document.addEventListener("click", function () { setTimeout(check); });
}

// the docs: the menu on phones and "on this page" behind the round button
const drawerToggle = document.querySelector("#__drawer"), headingsToggle = document.querySelector("#__toc");
const headingsButton = document.querySelector(".md-sidebar-button");
[
    [drawerToggle, document.querySelector('[data-md-component="drawer"]'), document.querySelector(".md-sidebar--primary")],
    [headingsToggle, headingsButton, document.querySelector(".md-sidebar--secondary .md-sidebar__inner")]
].forEach(function ([toggle, button, panel]) {
    if (!toggle || !button || !panel) return;
    followMenu(button, panel, toggle, "", function () { return toggle.checked; });
    // the tab key goes on inside it, also when the theme puts it back on the button
    panel.tabIndex = -1;
    function enter() { if (toggle.checked && !panel.contains(document.activeElement)) panel.focus({ preventScroll: true }); }
    toggle.addEventListener("change", function () {
        enter();
        setTimeout(enter);
    });
});

// the theme makes the round button as a label, the keyboard and a screen reader can't use that
if (headingsButton) {
    headingsButton.tabIndex = 0;
    headingsButton.setAttribute("role", "button");
    headingsButton.setAttribute("aria-label", document.documentElement.lang === "nl" ? "Op deze pagina" : "On this page");
    headingsButton.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        headingsToggle.click();
    });
    document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape" || !headingsToggle.checked) return;
        headingsToggle.click();
        headingsButton.focus({ preventScroll: true });
    });
}

// a closed popover is gone at once, so a copy shrinks (blog)
const blogMenu = document.querySelector("#nav-menu");
if (blogMenu && blogMenu.showPopover) {
    const growing = makeGrowing(document.querySelector(".main-menu-dropdown-button"), blogMenu);
    blogMenu.addEventListener("beforetoggle", function (e) {
        // not over the cover of the next page
        if (e.newState === "open" || isLeaving) return;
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
    blogMenu.addEventListener("toggle", function (e) { if (e.newState === "open") openMenu(growing, blogMenu); });
    // a wide screen shows the links without a menu
    window.matchMedia("(min-width: 685px)").addEventListener("change", function (e) { if (e.matches) blogMenu.hidePopover(); });
}

// the blog: the list of themes, on phones it stands in the menu itself
const themeList = document.querySelector(".theme-dropdown");
if (themeList && getComputedStyle(themeList).position === "absolute") {
    followMenu(document.querySelector(".theme-trigger"), themeList, themeList, "class", function () { return themeList.classList.contains("show"); });
}
