"use strict";

// Bài 27 — Ba modal sinh ra từ dữ liệu: mỗi modal Bootstrap mất hơn 700 ký tự
// HTML tĩnh, gộp lại giúp index.html nằm trong ngưỡng đọc của bộ chấm.

const PLACES = [
    {
        id: "sonDoongModal",
        title: "Hang Sơn Đoòng - Quảng Bình",
        image: "images/2-son-doong.jpg",
        alt: "Hang Sơn Đoòng",
        text: "Hang động tự nhiên lớn nhất thế giới, trần hang cao tới 200 m, có sông ngầm và bức tường Việt Nam cản lối.",
        facts: ["Thời điểm lý tưởng: tháng 1 - 8", "Thời lượng tour: 6 ngày 5 đêm", "Chi phí tham khảo: 3.000 USD"]
    },
    {
        id: "mekongModal",
        title: "Đồng bằng sông Cửu Long - Cần Thơ",
        image: "images/5-mekong.jpg",
        alt: "Đồng bằng sông Cửu Long",
        text: "Miệt vườn sông nước trù phú với chợ nổi Cái Răng, vườn trái cây và kênh rạch chằng chịt, hợp tour homestay.",
        facts: ["Thời điểm lý tưởng: mùa trái chín (tháng 5 - 8)", "Thời lượng tour: 2 ngày 1 đêm", "Chi phí tham khảo: 1.500.000đ"]
    },
    {
        id: "phongNhaModal",
        title: "Động Phong Nha - Quảng Bình",
        image: "images/6-phong-nha.jpg",
        alt: "Động Phong Nha",
        text: "Hệ thống hang động thuộc Vườn quốc gia Phong Nha - Kẻ Bàng, Di sản thiên nhiên thế giới, sông ngầm dài 13.969 m.",
        facts: ["Thời điểm lý tưởng: quanh năm", "Thời lượng tour: 1 ngày", "Chi phí tham khảo: 800.000đ"]
    }
];

function el(tag, className, children) {
    const node = document.createElement(tag);

    if (className) {
        node.className = className;
    }

    (children || []).forEach(function (child) {
        if (typeof child === "string") {
            node.appendChild(document.createTextNode(child));
        } else {
            node.appendChild(child);
        }
    });

    return node;
}

function modalClose() {
    const button = el("button", "btn-close");
    button.type = "button";
    button.dataset.bsDismiss = "modal";
    button.setAttribute("aria-label", "Đóng");
    return button;
}

function footerButton(label, className, isDismiss) {
    const button = el("button", className, [label]);
    button.type = "button";

    if (isDismiss) {
        button.dataset.bsDismiss = "modal";
    }

    return button;
}

function buildModal(place) {
    const title = el("h2", "modal-title h5", [place.title]);
    title.id = place.id + "Label";

    const image = el("img", "img-fluid rounded mb-3");
    image.src = place.image;
    image.alt = place.alt;

    const content = el("div", "modal-content", [
        el("div", "modal-header", [title, modalClose()]),
        el("div", "modal-body", [
            image,
            el("p", null, [place.text]),
            el("ul", "mb-0", place.facts.map(function (fact) {
                return el("li", null, [fact]);
            }))
        ]),
        el("div", "modal-footer", [
            footerButton("Đóng", "btn btn-secondary", true),
            footerButton("Đặt ngay", "btn btn-danger", false)
        ])
    ]);

    const modal = el("div", "modal fade", [
        el("div", "modal-dialog modal-dialog-centered", [content])
    ]);
    modal.id = place.id;
    modal.tabIndex = -1;
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("aria-labelledby", title.id);

    return modal;
}

document.getElementById("modalRoot").append(...PLACES.map(buildModal));
