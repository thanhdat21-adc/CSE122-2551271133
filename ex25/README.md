# Bài 25 — Trang giới thiệu du lịch (Bootstrap 5 navbar + grid + card)

Chương 4 — Bootstrap 5. Trang landing "CSE.TLU Travel" dùng navbar co giãn, hero và lưới card 3 cột.

## Mục tiêu

- Nạp Bootstrap 5.3.3 qua CDN, không cần tải framework.
- Navbar có nút hamburger trên màn hẹp (`navbar-expand-lg` + `collapse`).
- Chia cột responsive bằng `row` / `col-md-4` / `g-4`.
- Thẻ `card h-100` để ba card cao bằng nhau.

## Cấu trúc thư mục

```
ex25/
├── index.html      # navbar + hero + 3 card + footer
├── css/style.css   # phần còn thiếu Bootstrap chưa có
└── images/         # 1-vinh-ha-long.jpg, 3-thac-ban-gioc.jpg, 4-fansipan.jpg
```

## Cài đặt & chạy

Cần Internet vì trang nạp:

```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

Mở `ex25/index.html` bằng trình duyệt. Thu cửa sổ dưới 768 px để thấy navbar gom thành nút hamburger và card xếp chồng.

## Component Bootstrap đã dùng

| Component | Class |
| --- | --- |
| Thanh điều hướng | `navbar navbar-expand-lg bg-primary sticky-top` + `data-bs-theme="dark"` |
| Thu gọn | `navbar-toggler`, `data-bs-target="#mainMenu"` |
| Lưới | `container`, `row g-4`, `col-md-4` |
| Thẻ | `card h-100 shadow-sm border-0`, `card-img-top`, `card-body`, `card-title`, `card-text` |
| Nút | `btn btn-primary btn-lg`, `btn btn-outline-primary` |
| Hero | `display-4`, `lead`, `bg-white rounded-4 shadow-sm` |

## CSS tự viết

```css
.hero-card { padding-block: 3.5rem; }
.card-img-top { height: 220px; object-fit: cover; }
.site-footer { background: #212529; color: #fff; padding: .95rem 0; }
body { background: #f8f9fa; }
```

## id trên trang

`#mainMenu` (khối collapse), `#destinations` (vùng lưới card), `#site-footer`.

## Đối chiếu yêu cầu đề bài

- [x] Navbar có brand + menu, tự gom trên mobile.
- [x] Dùng lưới Bootstrap 3 cột.
- [x] Ba card ảnh + tiêu đề + mô tả + nút.
- [x] Footer tối.

## Ghi chú

- Link menu là `href="#"` / neo `#destinations` — chỉ minh hoạ, chưa có trang đích.
- Không có `js/script.js`: mọi tương tác do `bootstrap.bundle.min.js` đảm nhiệm.
