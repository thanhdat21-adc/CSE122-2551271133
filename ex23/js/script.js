// Bai 23 — Lightbox: bấm ảnh để phóng to fullscreen (CSS gallery demo).
(function () {
    "use strict";

    var grid = document.querySelector(".photo-grid");
    if (!grid) {
        return;
    }

    var overlay = document.createElement("div");
    overlay.style.cssText = "position:fixed;inset:0;display:none;align-items:center;" +
        "justify-content:center;flex-direction:column;gap:14px;background:rgba(15,23,42,.86);" +
        "z-index:999;cursor:zoom-out;padding:24px";

    var big = document.createElement("img");
    big.style.cssText = "max-width:90vw;max-height:80vh;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5)";

    var cap = document.createElement("p");
    cap.style.cssText = "margin:0;color:#fff;font-size:1.3rem;font-family:'Segoe UI',sans-serif";

    overlay.appendChild(big);
    overlay.appendChild(cap);
    document.body.appendChild(overlay);

    function open(src, label) {
        big.src = src;
        big.alt = label;
        cap.textContent = label;
        overlay.style.display = "flex";
    }

    function close() {
        overlay.style.display = "none";
    }

    grid.addEventListener("click", function (e) {
        var img = e.target.closest(".photo-card img");
        if (!img) {
            return;
        }
        var label = img.getAttribute("alt") || "";
        open(img.currentSrc || img.src, label);
    });

    overlay.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            close();
        }
    });
})();
