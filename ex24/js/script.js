// Bai 24 — Chuyển kỳ billing Tháng / Năm (pricing cards demo).
(() => {
    "use strict";

    const head = document.querySelector(".pricing-head");
    const amounts = [...document.querySelectorAll(".plan-amount")];
    const units = [...document.querySelectorAll(".plan-unit")];
    if (!head || amounts.length === 0) {
        return;
    }

    const base = amounts.reduce((acc, el) => {
        acc.push({ text: el.textContent, num: parseFloat(el.textContent.replace(",", ".")) });
        return acc;
    }, []);
    const baseUnits = units.map((el) => el.textContent);

    const bar = document.createElement("div");
    bar.className = "billing-bar";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "billing-toggle";

    let yearly = false;

    const fmt = (n) => (Number.isInteger(n) ? String(n) : String(+n.toFixed(1)));

    const render = () => {
        amounts.forEach((el, i) => {
            el.textContent = yearly ? fmt(base[i].num * 10) : base[i].text;
        });
        units.forEach((el, i) => {
            el.textContent = yearly ? baseUnits[i].replace("/tháng", "/năm") : baseUnits[i];
        });
        btn.textContent = yearly ? "Tính theo tháng" : "Tính theo năm (−2 tháng)";
    };

    btn.addEventListener("click", () => {
        yearly = !yearly;
        render();
    });

    bar.appendChild(btn);
    head.appendChild(bar);
    render();
})();
