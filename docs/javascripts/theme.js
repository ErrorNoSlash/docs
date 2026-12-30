/*the theme button of zensical, with the circle of the other sites*/

// the browser bar (the address bar on phones) in the colour of the page
function colorBrowserBar() {
    const bar = document.querySelector('meta[name="theme-color"]');
    const background = getComputedStyle(document.body).getPropertyValue("--background").trim();
    if (bar && background) bar.setAttribute("content", background);
}

// lets zensical switch and remember the scheme
function keepTheme(input) {
    input.checked = true;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    document.documentElement.classList.add("theme-turned");
    document.documentElement.dataset.theme = input.dataset.mdColorScheme === "default" ? "light" : "dark";
}

// zensical redraws its buttons, so it listens on the document
document.addEventListener("click", function (e) {
    const button = e.target.closest && e.target.closest('[data-md-component="palette"] label[for]');
    if (!button) return;
    const input = document.getElementById(button.htmlFor);
    if (!input) return;
    e.preventDefault();
    revealTheme(button, function () { keepTheme(input); }, colorBrowserBar);
});

// the browser bar in the colours of the theme this page opened with
colorBrowserBar();
