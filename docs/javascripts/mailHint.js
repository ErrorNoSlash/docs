/*offers the mail page when no mail app opens*/
const mailPage = new URL("../mail/", document.currentScript.src).href;
// the hint in the language of the page
const mailHintWords = document.documentElement.lang === "nl"
    ? ["Ging er niets open?", "Misschien heeft dit toestel geen mail-app.", "andere manieren om te mailen", "sluiten"]
    : ["Nothing opened?", "There may be no mail app on this device.", "other ways to mail", "close"];
let mailHintTimer = 0;
let stopWatchingMail = function () { };

function hideMailHint() {
    const hint = document.querySelector(".mail-hint");
    if (hint) hint.remove();
}

function showMailHint() {
    document.body.insertAdjacentHTML("beforeend", `
        <section class="md-typeset mail-hint" role="status">
            <p><b>${mailHintWords[0]}</b><br>${mailHintWords[1]}</p>
            <div class="notice-actions">
                <a class="md-button md-button--primary" href="${mailPage}">${mailHintWords[2]}</a>
                <button class="md-button" type="button">${mailHintWords[3]}</button>
            </div>
        </section>`);
    document.querySelector(".mail-hint button").addEventListener("click", hideMailHint);
}

// the page loses focus when a mail app opens
function watchMailOpen() {
    stopWatchingMail();
    hideMailHint();
    function opened() {
        clearTimeout(mailHintTimer);
        window.removeEventListener("blur", opened);
        document.removeEventListener("visibilitychange", hidden);
    }
    function hidden() { if (document.hidden) opened(); }
    stopWatchingMail = opened;
    window.addEventListener("blur", opened);
    document.addEventListener("visibilitychange", hidden);
    mailHintTimer = setTimeout(function () {
        opened();
        if (document.hasFocus() && !document.hidden) showMailHint();
    }, 1600);
}

document.addEventListener("click", function (e) {
    const link = e.target.closest('a[href^="mailto:"]');
    if (link && !e.defaultPrevented) watchMailOpen();
});
