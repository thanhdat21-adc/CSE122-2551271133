// Bài 14 — Dựng 6 thẻ kỳ quan từ mảng dữ liệu bằng JavaScript.
"use strict";

const WONDERS = [
    {
        image: "images/1-vinh-ha-long.jpg", size: [1280, 855],
        alt: "Vịnh Hạ Long với hàng nghìn đảo đá vôi",
        title: "1. Vịnh Hạ Long",
        blurb: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        image: "images/2-son-doong.jpg", size: [768, 1024],
        alt: "Hang Sơn Đoòng",
        title: "2. Hang Sơn Đoòng",
        blurb: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        image: "images/3-thac-ban-gioc.jpg", size: [1280, 960],
        alt: "Thác Bản Giốc",
        title: "3. Thác Bản Giốc",
        blurb: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        image: "images/4-fansipan.jpg", size: [1280, 854],
        alt: "Đỉnh Fansipan trong biển mây",
        title: "4. Fansipan",
        blurb: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
        image: "images/5-mekong.jpg", size: [1280, 853],
        alt: "Đời sống trên sông ở đồng bằng sông Cửu Long",
        title: "5. Đồng bằng sông Cửu Long",
        blurb: "Vựa lúa, mật vườn sông nước trù phú miền Nam."
    },
    {
        image: "images/6-phong-nha.jpg", size: [1280, 763],
        alt: "Động Phong Nha",
        title: "6. Động Phong Nha",
        blurb: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

const grid = document.getElementById("wonderGrid");

function buildCard(wonder) {
    const card = document.createElement("article");
    card.className = "wonder-card";

    const photo = document.createElement("figure");
    photo.className = "wonder-photo";

    const image = document.createElement("img");
    image.src = wonder.image;
    image.alt = wonder.alt;
    image.width = wonder.size[0];
    image.height = wonder.size[1];
    image.loading = "lazy";
    photo.appendChild(image);

    const body = document.createElement("div");
    body.className = "wonder-body";

    const heading = document.createElement("h2");
    heading.textContent = wonder.title;

    const text = document.createElement("p");
    text.textContent = wonder.blurb;

    body.appendChild(heading);
    body.appendChild(text);

    card.appendChild(photo);
    card.appendChild(body);

    return card;
}

// Sáu thẻ có sẵn trong HTML để trang vẫn xem được khi tắt JavaScript;
// script vẽ lại từ mảng dữ liệu nên phải xoá bản tĩnh trước, tránh trùng lặp.
grid.textContent = "";

// Ghép cả 6 thẻ một lần để trình duyệt chỉ reflow một lượt.
const fragment = document.createDocumentFragment();

WONDERS.forEach((wonder) => {
    fragment.appendChild(buildCard(wonder));
});

grid.appendChild(fragment);
