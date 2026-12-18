// Bai 18 — Tăng / giảm cỡ chữ bài đọc (CSS multi-column demo).
(function () {
    "use strict";

    var article = document.querySelector(".article-page");
    var text = document.querySelector(".article-text");
    if (!article || !text) {
        return;
    }

    var SIZES = [0.9, 1.0, 1.15, 1.3];
    var idx = 1;

    var bar = document.createElement("div");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Điều khiển cỡ chữ");
    bar.style.cssText = "display:flex;gap:8px;align-items:center;margin:0 0 18px";

    function makeBtn(label, title, fn) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = label;
        b.title = title;
        b.style.cssText = "min-width:40px;padding:6px 12px;border:1px solid #C62828;" +
            "border-radius:8px;background:#fff;color:#C62828;font-weight:700;cursor:pointer";
        b.addEventListener("click", fn);
        return b;
    }

    function apply() {
        text.style.fontSize = SIZES[idx] + "rem";
    }

    bar.appendChild(makeBtn("A−", "Giảm cỡ chữ", function () {
        if (idx > 0) { idx--; apply(); }
    }));
    bar.appendChild(makeBtn("A+", "Tăng cỡ chữ", function () {
        if (idx < SIZES.length - 1) { idx++; apply(); }
    }));
    bar.appendChild(makeBtn("Mặc định", "Đặt lại cỡ chữ", function () {
        idx = 1; apply();
    }));

    article.insertBefore(bar, article.firstChild);
    apply();
})();
