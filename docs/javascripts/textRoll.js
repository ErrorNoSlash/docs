/*the words of links and pills roll up or down, away from the mouse*/
document.querySelectorAll(".md-path__link, .md-footer__title .md-ellipsis, .md-typeset .md-button").forEach(function (link) {
    if (link.children.length) return;
    const view = document.createElement("span");
    const label = document.createElement("span");
    view.className = "roll";
    label.textContent = link.textContent.trim();
    view.append(label);
    link.replaceChildren(view);

    const area = link.closest("a, button") || link;
    area.addEventListener("pointerenter", function (e) {
        const box = link.getBoundingClientRect();
        link.style.setProperty("--roll", e.clientY < box.top + box.height / 2 ? 1 : -1);
    });
});
