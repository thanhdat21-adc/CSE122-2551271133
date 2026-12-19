# Bài 04 — Thành phố Đà Nẵng

Chương 1 — HTML5. Trang bài viết tĩnh giới thiệu Đà Nẵng, sử dụng semantic tag, drop-cap và responsive layout thuần CSS.

## Mục tiêu
- Luyện dùng thẻ ngữ nghĩa HTML5: `article`, `h1` lồng `span`, `p`, `img`.
- Áp dụng pseudo-element `::first-letter` tạo drop-cap kiểu báo chí.
- Thiết lập layout có chiều rộng cố định nhưng co giãn bằng `max-width: 100%`.
- Viết media query đơn giản để trang hiển thị tốt trên màn hình nhỏ.

## Cấu trúc thư mục
```
ex04/
├── index.html
├── css/style.css
└── images/
    └── da-nang.jpg
```

## Cách chạy
Mở `ex04/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex04
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.article` | Bao toàn bộ nội dung, rộng 820 px, căn giữa bằng `margin: 0 auto` |
| `h1` | Tiêu đề "ĐÀ NẴNG", màu `#1565C0`, uppercase, 26 px, căn giữa |
| `h1 span` | Phụ đề "Thành phố đáng sống", `display: block`, `font-size: 0.7em` |
| `.banner-image` | Ảnh da-nang.jpg chiếm 100 % chiều rộng, cao tối đa 280 px, `object-fit: cover`, bo góc 8 px |
| `p` | Đoạn văn body, `text-align: justify`, `line-height: 1.7` |
| `p::first-letter` | Drop-cap — ký tự đầu tiên: 3 rem, bold, đỏ `#C62828`, `float: left` |
| `.sub-banner` | Dải phụ "Cầu Rồng – biểu tượng sông Hàn", nền `#1565C0`, chữ trắng, căn phải, bo góc 6 px |

## Kỹ thuật CSS đáng chú ý
- **Drop-cap** qua `p::first-letter`: `font-size: 3rem; color: #C62828; float: left; line-height: 0.85; padding-right: 0.35rem` — tạo hiệu ứng chữ cái lớn kiểu tạp chí.
- **Fluid container**: `.article { width: 820px; max-width: 100%; margin: 0 auto; }` — giữ chiều rộng lý tưởng trên desktop, tự thu nhỏ trên mobile.
- **Ảnh banner co giãn**: `.banner-image { width: 100%; max-height: 280px; object-fit: cover; }` — lấp đầy chiều rộng, cắt ảnh giữ tỉ lệ.
- **Media query `max-width: 600px`**: giảm `padding` body xuống `16px 12px`, font-size h1 còn 21 px, ảnh cao tối đa 180 px, drop-cap còn 2.2 rem.
- **Phông chữ**: `"Times New Roman", serif` — gợi phong cách báo in truyền thống.
- **Màu chủ đạo**: xanh `#1565C0` (tiêu đề, sub-banner) kết hợp đỏ `#C62828` (drop-cap) trên nền trắng.

## Đối chiếu yêu cầu đề bài
- [x] Sử dụng thẻ ngữ nghĩa HTML5 (`article`, `h1`, `p`, `img`, `div`)
- [x] Hiển thị hình ảnh từ thư mục `images/` với thuộc tính `alt`
- [x] CSS tách riêng trong `css/style.css`, không dùng inline style
- [x] Giao diện responsive cơ bản qua `@media (max-width: 600px)`

## Ghi chú
- Trang không dùng JavaScript; toàn bộ hiệu ứng thị giác do CSS đảm nhiệm.
- Font `Times New Roman` có sẵn trên Windows/macOS nên không cần tải thêm.
- Ảnh `da-nang.jpg` là ảnh tĩnh cục bộ, không phụ thuộc CDN hay Internet.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex04/
