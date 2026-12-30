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
    document.documentElement.dataset.theme = input.dataset.mdColorScheme === "default" ? "light" : "dark";
}

// one icon over both buttons, so it can turn from a sun into a moon
const themeForm = document.querySelector('[data-md-component="palette"]');
if (themeForm) themeForm.insertAdjacentHTML("beforeend", '<svg class="theme-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><mask id="theme-bite"><path fill="#fff" d="M0 0h24v24H0z"/><circle class="mark-bite" cx="12" cy="12" fill="#000"/></mask><mask id="theme-disc"><circle class="mark-disc" cx="12" cy="12" fill="#fff"/></mask><path class="mark-rays" d="M12 1.6v2.6M12 19.8v2.6M1.6 12h2.6M19.8 12h2.6M4.7 4.7l1.8 1.8M17.5 17.5l1.8 1.8M4.7 19.3l1.8-1.8M17.5 6.5l1.8-1.8"/><g mask="url(#theme-bite)"><circle class="mark-disc" cx="12" cy="12" fill="currentColor" fill-opacity="0.2"/></g><g mask="url(#theme-disc)"><circle class="mark-bite" cx="12" cy="12"/></g></svg>');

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
