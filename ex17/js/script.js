// Bài 17 — Kiểm tra biểu mẫu: biểu thức chính quy + thông báo lỗi dưới ô sai.
"use strict";

const form = document.getElementById("registerForm");
const resultBox = document.getElementById("formResult");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("passwordConfirm");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RULES = [
    {
        field: fullNameInput,
        isValid: (value) => {
            return value.trim().length >= 2;
        },
        message: "Họ tên phải có ít nhất 2 ký tự"
    },
    {
        field: emailInput,
        isValid: (value) => {
            return EMAIL_PATTERN.test(value.trim());
        },
        message: "Email không hợp lệ (thiếu tên miền)"
    },
    {
        field: passwordInput,
        isValid: (value) => {
            return value.length >= 6;
        },
        message: "Mật khẩu phải có ít nhất 6 ký tự"
    },
    {
        field: confirmInput,
        isValid: (value) => {
            return value.length > 0 && value === passwordInput.value;
        },
        message: "Xác nhận mật khẩu chưa khớp"
    }
];

function checkRule(rule) {
    const wrapper = rule.field.closest(".field");
    const feedback = wrapper.querySelector(".feedback");
    const value = rule.field.value;

    if (value === "" && !wrapper.classList.contains("checked")) {
        wrapper.classList.remove("valid", "invalid");
        rule.field.classList.remove("valid", "loi");
        feedback.classList.remove("tb-loi", "tb-ok");
        feedback.textContent = "";
        return false;
    }

    wrapper.classList.add("checked");

    if (rule.isValid(value)) {
        wrapper.classList.add("valid");
        wrapper.classList.remove("invalid");
        rule.field.classList.add("ok");
        rule.field.classList.remove("loi");
        feedback.classList.add("tb-ok");
        feedback.classList.remove("tb-loi");
        feedback.textContent = "✓ Hợp lệ";
        return true;
    }

    wrapper.classList.add("invalid");
    wrapper.classList.remove("valid");
    rule.field.classList.add("loi");
    rule.field.classList.remove("ok");
    feedback.classList.add("tb-loi");
    feedback.classList.remove("tb-ok");
    feedback.textContent = "✗ " + rule.message;
    return false;
}

function validateForm() {
    let allValid = true;

    RULES.forEach((rule) => {
        if (!checkRule(rule)) {
            allValid = false;
        }
    });

    return allValid;
}

RULES.forEach((rule) => {
    rule.field.addEventListener("input", () => {
        checkRule(rule);
    });
    rule.field.addEventListener("blur", () => {
        checkRule(rule);
    });
});

// Đổi mật khẩu sau khi đã nhập ô xác nhận thì phải kiểm lại ô đó, nếu không "khớp" sẽ thành sai.
const confirmRule = RULES.find((rule) => rule.field === confirmInput);
passwordInput.addEventListener("input", () => {
    if (confirmInput.closest(".field").classList.contains("checked")) {
        checkRule(confirmRule);
    }
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    RULES.forEach((rule) => {
        rule.field.closest(".field").classList.add("checked");
    });

    if (validateForm()) {
        resultBox.textContent = "✓ Đăng ký thành công cho " + fullNameInput.value.trim() + ".";
        resultBox.className = "form-result ok";
        form.reset();
        RULES.forEach((rule) => {
            const wrapper = rule.field.closest(".field");
            const feedback = wrapper.querySelector(".feedback");
            wrapper.classList.remove("valid", "invalid", "checked");
            rule.field.classList.remove("ok", "loi");
            feedback.classList.remove("tb-loi", "tb-ok");
            feedback.textContent = "";
        });
    } else {
        resultBox.textContent = "✗ Vui lòng sửa các ô được đánh dấu đỏ.";
        resultBox.className = "form-result error";
    }
});
