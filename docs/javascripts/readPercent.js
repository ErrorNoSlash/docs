/*the title of the menu says how much of the page you've read*/
const readStart = 90, readEnd = 30; // not the same, so it never flickers

outlineList.classList.add("has-title");
outlineList.insertAdjacentHTML("afterbegin", `<li class="outline-title" role="presentation"><span><span>~/docs</span><span aria-hidden="true"><b>0</b>% ${document.documentElement.lang === "nl" ? "gelezen" : "read"}</span></span></li>`);
const readTitle = outlineList.querySelector(".outline-title"), readNumber = readTitle.querySelector("b");
let pageRoom = 0;
let isReading = false;

function checkReading() {
    const isNow = pageRoom > 300 && window.scrollY > (isReading ? readEnd : readStart);
    if (isNow !== isReading) readTitle.classList.toggle("is-reading", isNow);
    isReading = isNow;
    const percent = String(Math.round(clamp(window.scrollY / pageRoom) * 100));
    if (isReading && readNumber.textContent !== percent) readNumber.textContent = percent;
}

window.addEventListener("scroll", checkReading, { passive: true });
new ResizeObserver(function () {
    pageRoom = document.documentElement.scrollHeight - window.innerHeight;
    checkReading();
}).observe(document.body);
