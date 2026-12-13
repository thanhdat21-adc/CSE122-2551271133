// Bai 20 — Áp hiệu ứng CSS3 filter / transform cho ảnh bằng nút bấm.
(function () {
    "use strict";

    var EFFECTS = [
        "gray", "xray", "invert", "flip-h", "flip-v", "glow", "shadow",
        "bold-shadow", "drop-shadow", "blur", "wave", "mask", "alpha"
    ];

    var bar = document.getElementById("filter-bar");
    var photo = document.getElementById("rose-photo");

    if (!bar || !photo) {
        return;
    }

    function applyEffect(effect) {
        EFFECTS.forEach(function (name) {
            photo.classList.remove("fx-" + name);
        });
        photo.classList.add("fx-" + effect);

        Array.prototype.forEach.call(bar.querySelectorAll(".filter-btn"), function (btn) {
            btn.classList.toggle("is-active", btn.dataset.effect === effect);
        });
    }

    // Mặc định: hiệu ứng Gray.
    applyEffect("gray");

    bar.addEventListener("click", function (event) {
        var btn = event.target.closest(".filter-btn");
        if (btn && btn.dataset.effect) {
            applyEffect(btn.dataset.effect);
        }
    });
})();
