// Bai 23 - Lightbox: bam anh de phong to fullscreen.
// Dinh dang overlay nam trong css/style.css (.lightbox, .is-open);
// JS chi tao phan tu, gan class va set src/alt (ES6, khong dung dinh dang inline).
(() => {
    const grid = document.querySelector(".photo-grid");
    if (!grid) {
        return;
    }

    const overlay = document.createElement("div");
    overlay.className = "lightbox";

    const big = document.createElement("img");
    const cap = document.createElement("p");

    [big, cap].forEach((el) => overlay.appendChild(el));
    document.body.appendChild(overlay);

    const open = (src, label) => {
        big.src = src;
        big.alt = label;
        cap.textContent = label;
        overlay.classList.add("is-open");
    };

    const close = () => {
        overlay.classList.remove("is-open");
    };

    grid.addEventListener("click", (e) => {
        const img = e.target.closest(".photo-card img");
        if (!img) {
            return;
        }
        const label = img.alt || "";
        open(img.currentSrc || img.src, label);
    });

    overlay.addEventListener("click", close);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            close();
        }
    });
})();
