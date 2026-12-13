# CSE122 — Lập trình Web · Bộ bài tập 1–30

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](ex01/index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](#quy-ước-kỹ-thuật)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](ex12/index.html)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B1?style=flat&logo=bootstrap&logoColor=white)](ex25/index.html)

## Mô tả dự án

Repo nộp bài tập lớn môn **CSE122 – Lập trình Web** (Trường ĐH Công nghệ Thông tin & Truyền thông – ĐHBK Hà Nội), học kỳ I năm học 2025–2026.

Bộ bài gồm **4 chương / 30 bài**, mỗi bài là một thư mục độc lập chạy thẳng bằng trình duyệt, không cần cài đặt hay build:

| Chương | Bài | Nội dung | Kỹ thuật trọng tâm |
| --- | --- | --- | --- |
| Chương 1 — HTML5 cơ bản | 1 → 11 | Văn bản, ảnh, khối, danh sách, bảng, form | Thẻ ngữ nghĩa, `float`, bảng biểu, form |
| Chương 2 — JavaScript | 12 → 17 | Lịch, đồng hồ GIF, kỳ quan, máy tính, to-do, validate form | `Date`, DOM, sự kiện, regex, parser |
| Chương 3 — CSS3 nâng cao | 18 → 24 | Drop cap, filter, Grid 4 vùng, Variables, hover, pricing | `columns`, `filter`, Grid areas, custom properties |
| Chương 4 — Bootstrap 5 | 25 → 30 | Landing, form, card/modal/accordion, carousel/tabs, bảng, dashboard | Grid, component, utility class |

## Cấu trúc thư mục

```
cse122-2551271133/
├── ex01/ … ex30/          # mỗi bài một thư mục
│   ├── index.html         # trang chính của bài
│   ├── css/style.css      # toàn bộ CSS tách riêng, không dùng inline style
│   ├── js/script.js       # chỉ có ở bài dùng JavaScript (12–13, 15–17, 20, 22, 26)
│   ├── images/            # ảnh đề bài cung cấp, đường dẫn tương đối
│   └── README.md          # mô tả riêng cho bài 12 → 30
├── docs/screenshots/      # ảnh chụp kết quả thực tế
├── .gitignore
└── README.md              # tệp bạn đang đọc
```

## Cài đặt

Không có bước build. Chọn một trong hai cách:

```bash
# Cách 1 — clone
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133
```

```text
# Cách 2 — tải nhanh
GitHub → Code → Download ZIP → giải nén
```

Yêu cầu duy nhất: một trình duyệt hiện đại (Chrome / Edge / Firefox). Bài 25–30 nạp Bootstrap 5 qua CDN nên **cần Internet**; bài 1–24 chạy hoàn toàn offline.

## Sử dụng

1. Mở tệp `exNN/index.html` bằng trình duyệt (nháy đúp, hoặc kéo thả vào cửa sổ Chrome).
2. Muốn xem mã nguồn: chuột phải → **Inspect**, hoặc mở thư mục bằng VS Code → chuột phải `index.html` → **Open with Live Server**.
3. Ví dụ: `ex12/index.html` (trang in lịch), `ex15/index.html` (máy tính), `ex25/index.html` (Bootstrap landing).
4. Xem mô tả chi tiết từng bài trong `exNN/README.md` của bài đó.

Chạy mọi bài trên GitHub Pages (sau khi bật **Settings → Pages → Deploy from branch → `main` / root**):

```
https://thanhdat21-adc.github.io/CSE122-2551271133/exNN/index.html
```

## Kết quả mẫu

| Bài 12 — In lịch | Bài 14 — 6 kỳ quan | Bài 20 — CSS3 filter |
| --- | --- | --- |
| ![Bài 12](docs/screenshots/ex12-calendar.png) | ![Bài 14](docs/screenshots/ex14-wonders.png) | ![Bài 20](docs/screenshots/ex20-css3-filters.png) |

| Bài 23 — Hover gallery | Bài 25 — Bootstrap |
| --- | --- |
| ![Bài 23](docs/screenshots/ex23-hover-gallery.png) | ![Bài 25](docs/screenshots/ex25-bootstrap-travel.png) |

## Quy ước kỹ thuật

Áp dụng thống nhất cho cả 30 bài:

- **HTML5 ngữ nghĩa**: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `footer`; không dàn trang bằng `<table>`, không dùng `<font>`.
- **CSS tách riêng** trong `css/style.css`; mọi trang có `<meta charset="UTF-8">` và `<meta name="viewport">`.
- **Tên lớp / định danh bằng tiếng Anh**, kebab-case (`.two-columns`, `.col-left`, `.how-to-redeem`, `.photo-grid`…).
- **Responsive**: các bài tự viết CSS có `@media` gom về một cột trên màn hẹp; bài 25–30 dùng lưới `col-md-*` / `table-responsive` của Bootstrap.
- **Giao diện tối**: bài dùng biến CSS thì có chế độ Sáng/Tối (bài 22); các bài còn lại hỗ trợ `@media (prefers-color-scheme: dark)` làm chìm nền trang.
- **Không inline style**, không dùng `eval`, dữ liệu động chèn bằng `textContent`.
- Màu sắc, cỡ chữ và bố cục lấy theo bảng "Gợi ý giải" và hình minh hoạ trong `DE_BAI_SINH_VIEN.pdf`.

## Nộp bài kèm video OBS

Mỗi bài cần một video quay màn hình 3–7 phút (có hình thí sinh) giải thích HTML → CSS → JavaScript → demo, tải YouTube ở chế độ **Unlisted**, tên file `CSE_TLU_MaSV_HoTen_BaiN.mp4`.

## Tác giả & Liên hệ

| | |
| --- | --- |
| **Họ tên** | Vũ Thành Đạt |
| **Mã sinh viên** | 2551271133 |
| **Email** | [axyz25242@gmail.com](mailto:axyz25242@gmail.com) |
| **GitHub** | [thanhdat21-adc](https://github.com/thanhdat21-adc) |
| **Môn học** | CSE122 — Lập trình Web, Học kỳ I 2025–2026 |

## Giấy phép ảnh

Ảnh minh hoạ lấy từ bộ tư liệu bài giảng (`Anh/BaiXX/`) và Wikimedia Commons theo giấy phép CC BY / CC BY-SA / Public domain, lưu trong `exNN/images/` của từng bài.
