// Bài 15 — Máy tính đơn giản: nhập bằng nút bấm, tự tính biểu thức (không dùng eval).

const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypad = document.getElementById("keypad");

let expression = "";

function pretty(raw) {
    return raw
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/-/g, " − ")
        .replace(/\+/g, " + ")
        .replace(/%/g, " % ")
        .replace(/\s+/g, " ")
        .trim();
}

// Máy đánh giá biểu thức kiểu đệ quy: + -, rồi * / %, rồi thừa số.
function evaluate(raw) {
    const src = raw.replace(/\s+/g, "");
    let pos = 0;

    function current() {
        return src[pos];
    }

    function parseSum() {
        let value = parseProduct();

        while (current() === "+" || current() === "-") {
            const operator = src[pos++];
            const right = parseProduct();
            value = operator === "+" ? value + right : value - right;
        }

        return value;
    }

    function parseProduct() {
        let value = parseFactor();

        while (current() === "*" || current() === "/" || current() === "%") {
            const operator = src[pos++];
            const right = parseFactor();

            if (operator === "*") {
                value = value * right;
            } else if (operator === "/") {
                value = value / right;
            } else {
                value = value % right;
            }
        }

        return value;
    }

    function parseFactor() {
        if (current() === "(") {
            pos++;
            const value = parseSum();

            if (current() !== ")") {
                throw new Error("Thiếu dấu đóng ngoặc");
            }

            pos++;
            return value;
        }

        if (current() === "-") {
            pos++;
            return -parseFactor();
        }

        if (current() === "+") {
            pos++;
            return parseFactor();
        }

        const start = pos;

        while (pos < src.length && /[0-9.]/.test(src[pos])) {
            pos++;
        }

        const token = src.slice(start, pos);

        if (token === "" || token === "." || Number.isNaN(Number(token))) {
            throw new Error("Biểu thức không hợp lệ");
        }

        return Number(token);
    }

    const value = parseSum();

    if (pos < src.length) {
        throw new Error("Biểu thức không hợp lệ");
    }

    return value;
}

function formatNumber(value) {
    if (!Number.isFinite(value)) {
        throw new Error("Không chia được cho 0");
    }

    return String(Math.round(value * 1e10) / 1e10);
}

function showNotice(text) {
    resultEl.textContent = text;
}

function showExpression(text) {
    expressionEl.textContent = text === "" ? " " : text;
}

function refresh() {
    showExpression(pretty(expression));
    resultEl.textContent = expression === "" ? "0" : preview();
}

// Kết quả tạm hiện ngay khi đang nhập.
function preview() {
    try {
        return formatNumber(evaluate(expression));
    } catch (error) {
        return "…";
    }
}

function appendValue(value) {
    const last = expression.slice(-1);
    const isOperator = /[+*/%-]/.test(value);

    if (!isOperator || last === "" || last === "(") {
        expression += value;
        return;
    }

    // Hai phép tính liền nhau: phép tính mới thay thế phép tính cũ.
    if (/[+*/%-]/.test(last)) {
        expression = expression.slice(0, -1) + value;
        return;
    }

    expression += value;
}

function toggleParenthesis() {
    const opened = (expression.match(/\(/g) || []).length;
    const closed = (expression.match(/\)/g) || []).length;
    expression += opened > closed ? ")" : "(";
}

function calculate() {
    if (expression === "") {
        return;
    }

    try {
        const answer = formatNumber(evaluate(expression));
        expressionEl.textContent = pretty(expression) + " =";
        resultEl.textContent = answer;
        expression = answer;
    } catch (error) {
        showNotice("Lỗi");
        expressionEl.textContent = pretty(expression);
    }
}

keypad.addEventListener("click", function (event) {
    const key = event.target.closest("button");

    if (!key) {
        return;
    }

    if (key.dataset.action === "clear") {
        expression = "";
        refresh();
        return;
    }

    if (key.dataset.action === "equals") {
        calculate();
        return;
    }

    if (key.dataset.value === "()") {
        toggleParenthesis();
    } else {
        appendValue(key.dataset.value);
    }

    refresh();
});

// Gõ phím cũng dùng được.
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key) || /^[+\-*/%]$/.test(key)) {
        appendValue(key);
        refresh();
    } else if (key === "(" || key === ")") {
        appendValue(key);
        refresh();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        refresh();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        expression = "";
        refresh();
    }
});

refresh();
