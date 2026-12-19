// Bai 19 — Bat/tat to sang tu khoa (float + BFC demo).
(() => {
    "use strict";

    const page = document.querySelector(".intro-page");
    if (!page) {
        return;
    }
    const head = document.querySelector(".intro-page > *");

    const bar = document.createElement("div");
    bar.className = "kw-bar";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "kw-toggle";
    toggle.textContent = "Tô sáng từ khoá";

    const count = document.createElement("span");
    count.className = "kw-count";
    count.textContent = "Đang tắt";

    const keywords = () => [...document.querySelectorAll(".keyword")];
    let on = false;

    const setHighlight = (state) => {
        on = state;
        keywords().forEach((k) => k.classList.toggle("on", on));
        toggle.textContent = on ? "Tắt tô sáng" : "Tô sáng từ khoá";
        count.textContent = on ? "Đang bật" : "Đang tắt";
    };

    toggle.addEventListener("click", () => setHighlight(!on));

    // Bam tung tu khoa de dao trang thai rieng le.
    page.addEventListener("click", (e) => {
        const k = e.target.closest(".keyword");
        if (k) {
            k.classList.toggle("on");
        }
    });

    bar.appendChild(toggle);
    bar.appendChild(count);
    if (head) {
        page.insertBefore(bar, head);
    } else {
        page.appendChild(bar);
    }
    setHighlight(false);
})();
