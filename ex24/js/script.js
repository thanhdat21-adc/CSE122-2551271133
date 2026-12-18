// Bai 24 — Chuyển kỳ billing Tháng / Năm (pricing cards demo).
(function () {
    "use strict";

    var head = document.querySelector(".pricing-head");
    var amounts = Array.prototype.slice.call(document.querySelectorAll(".plan-amount"));
    var units = Array.prototype.slice.call(document.querySelectorAll(".plan-unit"));
    if (!head || !amounts.length) {
        return;
    }

    var base = amounts.map(function (el) {
        return { text: el.textContent, num: parseFloat(el.textContent.replace(",", ".")) };
    });
    var baseUnits = units.map(function (el) { return el.textContent; });

    var bar = document.createElement("div");
    bar.style.cssText = "display:flex;justify-content:center;gap:10px;margin-top:16px";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.style.cssText = "padding:9px 18px;border:1px solid #4f46e5;border-radius:999px;" +
        "background:#fff;color:#4f46e5;font-weight:700;cursor:pointer";

    var yearly = false;

    function fmt(n) {
        return Number.isInteger(n) ? String(n) : String(+n.toFixed(1));
    }

    function render() {
        amounts.forEach(function (el, i) {
            if (yearly) {
                el.textContent = fmt(base[i].num * 10);
            } else {
                el.textContent = base[i].text;
            }
        });
        units.forEach(function (el, i) {
            el.textContent = yearly
                ? baseUnits[i].replace("/tháng", "/năm")
                : baseUnits[i];
        });
        btn.textContent = yearly ? "Tính theo tháng" : "Tính theo năm (−2 tháng)";
    }

    btn.addEventListener("click", function () {
        yearly = !yearly;
        render();
    });

    bar.appendChild(btn);
    head.appendChild(bar);
    render();
})();
