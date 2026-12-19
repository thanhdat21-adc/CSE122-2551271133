# Bài 21 — Bố cục 4 vùng bằng CSS Grid

Chương 3 — CSS3 nâng cao. Trang "Hệ thống bài tập Lập trình Web" gồm banner, menu dọc trái, nội dung chính và cột quảng cáo — dựng hoàn toàn bằng `grid-template-areas`.

## Mục tiêu

- Chia vùng bằng `grid-template-areas` thay vì bảng hay float.
- Kết hợp `minmax()` và `fr` để cột nội dung co giãn.
- Nền ảnh lặp cho trang và gradient đè ảnh cho banner.

## Cấu trúc thư mục

```
ex21/
├── index.html          # header / nav / main / aside
├── css/style.css       # lưới 4 vùng + responsive
├── js/script.js        # nút thu gọn / mở rộng menu dọc
└── images/
    ├── LogoTT.gif          # logo trung tâm
    ├── Nen6.GIF            # nền lặp toàn trang
    ├── Nen_banner.jpg      # nền banner
    └── Qcao01.gif, Qcao02.gif  # hai quảng cáo cột phải
```

## Cách chạy

Mở `ex21/index.html` bằng trình duyệt. Có JavaScript (không tải thêm thư viện), không cần Internet.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex21
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```

## Kết quả

![Bài 21 — 4 vùng](../docs/screenshots/ex21-four-region-layout.png)

## Bốn vùng

| Vùng | Selector | Kích thước |
| --- | --- | --- |
| 1. Banner | `header.site-banner` | `grid-area: banner`, cao `auto`, gradient đỏ đè `Nen_banner.jpg` |
| 2. Menu dọc | `nav.side-menu` | `grid-area: menu`, rộng `200px`, gradient `#C62828 → #8E0000` |
| 3. Nội dung | `main.main-content` | `grid-area: main`, `minmax(0, 1fr)` |
| 4. Quảng cáo | `aside.ads-column` | `grid-area: qc`, rộng `160px` |

```css
grid-template-columns: 200px minmax(0, 1fr) 160px;
grid-template-rows: auto minmax(0, 1fr);
grid-template-areas:
  "banner banner banner"
  "menu   main   qc";
```

## Nội dung mẫu

- Menu: Ngôn ngữ HTML, Ngôn ngữ JavaScript, Các đối tượng trong JavaScript, CSS và bố cục hiện đại.
- Hộp menu con: Đảo chuỗi, Phân tích chuỗi, Tìm và thay thế (bullet vẽ bằng `::before { content: "\2022" }`).
- Thẻ nội dung: "Bài tập HTML cơ bản" — "Chào mừng các bạn đến với ngôn ngữ HTML".

## JavaScript tương tác

`js/script.js` (ES6: `const`/`let`, arrow function, `classList`) chèn nút **"☰ Ẩn menu"** vào `header.site-banner` — tạo bằng class `.menu-toggle`, không dùng inline style:

- Bấm một lần — bật class `.collapsed` trên `.page-grid`: `nav.side-menu` ẩn, cột menu co về `0px`, nội dung mở rộng.
- Bấm lần nữa — gỡ class, khôi phục lưới `200px minmax(0, 1fr) 160px`.

Mọi thay đổi bố cục nằm trong CSS (kẻ + class `.page-grid.collapsed`); JavaScript chỉ bật/tắt class.

## Đối chiếu yêu cầu đề bài

- [x] Đủ 4 vùng như hình `Bai21.png`, `grid-template-areas: "banner banner banner" / "menu main qc"`.
- [x] Dùng CSS Grid, không dùng `<table>` dàn trang.
- [x] Ảnh nền trang và nền banner; menu rộng `200px`.
- [x] `@media (max-width: 768px)` xếp chồng các vùng, cột quảng cáo thành hàng ngang.
- [x] Biến `:root` + `@media (prefers-color-scheme: dark)` đổi sang nền tối, giữ đỏ thương hiệu.

## Ghi chú

- `Nen6.GIF` viết hoa phần mở rộng — GitHub phân biệt hoa/thường, đừng đổi tên.
- Các link menu là `href="#"` (trang chỉ minh hoạ bố cục).

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex21/
