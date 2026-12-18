// Bai 21 — Thu gọn / mở rộng menu dọc (CSS Grid demo).
(function () {
    "use strict";

    var grid = document.querySelector(".page-grid");
    var banner = document.querySelector(".site-banner");
    var menu = document.querySelector(".side-menu");
    if (!grid || !banner || !menu) {
        return;
    }

    var FULL = "230px minmax(0, 1fr) 160px";
    var collapsed = false;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "☰ Ẩn menu";
    btn.style.cssText = "margin-left:auto;padding:8px 14px;border:0;border-radius:8px;" +
        "background:rgba(255,255,255,.22);color:#fff;font-weight:700;cursor:pointer";

    btn.addEventListener("click", function () {
        collapsed = !collapsed;
        if (collapsed) {
            menu.style.display = "none";
            grid.style.gridTemplateColumns = "0px minmax(0, 1fr) 160px";
            btn.textContent = "☰ Hiện menu";
        } else {
            menu.style.display = "";
            grid.style.gridTemplateColumns = FULL;
            btn.textContent = "☰ Ẩn menu";
        }
    });

    banner.appendChild(btn);
})();
