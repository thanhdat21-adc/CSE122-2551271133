// Bai 20 — Áp hiệu ứng CSS3 filter / transform cho ảnh bằng nút bấm.
(() => {
    "use strict";

    const EFFECTS = [
        "gray", "xray", "invert", "flip-h", "flip-v", "glow", "shadow",
        "bold-shadow", "drop-shadow", "blur", "wave", "mask", "alpha"
    ];

    const bar = document.getElementById("filter-bar");
    const photo = document.getElementById("rose-photo");

    if (!bar || !photo) {
        return;
    }

    const applyEffect = (effect) => {
        EFFECTS.forEach((name) => photo.classList.remove(`fx-${name}`));
        photo.classList.add(`fx-${effect}`);

        bar.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.classList.toggle("is-active", btn.dataset.effect === effect);
        });
    };

    // Mặc định: hiệu ứng Gray.
    applyEffect("gray");

    bar.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (btn && btn.dataset.effect) {
            applyEffect(btn.dataset.effect);
        }
    });
})();
