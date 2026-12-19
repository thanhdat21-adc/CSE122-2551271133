// Bai 21 — Thu gon / mo rong menu doc (CSS Grid demo, ES6).
(() => {
    const grid = document.querySelector(".page-grid");
    const banner = document.querySelector(".site-banner");
    if (!grid || !banner) {
        return;
    }

    let collapsed = false;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-toggle";
    btn.textContent = "\u2630 \u1EA8n menu";

    btn.addEventListener("click", () => {
        collapsed = !collapsed;
        grid.classList.toggle("collapsed", collapsed);
        btn.textContent = collapsed
            ? "\u2630 Hi\u1EC7n menu"
            : "\u2630 \u1EA8n menu";
    });

    banner.appendChild(btn);
})();
