# Bài 23 — Thư viện ảnh và hiệu ứng Hover

Chương 3 — CSS3 nâng cao. Lưới 6 ảnh thắng cảnh Việt Nam; rê chuột thì ảnh phóng to và dải caption nổi lên.

## Mục tiêu

- Lưới `repeat(3, 1fr)` tự co về 2 cột rồi 1 cột; ảnh `height: 180px`, `object-fit: cover`, thẻ bo góc `12px`.
- `figure` là `position: relative`, `figcaption` áp dụng `position: absolute` đè lên ảnh.
- `overflow: hidden` để ảnh phóng to không tràn ra ngoài thẻ.
- Hiệu ứng `:hover` bằng `transform` và `opacity`.

## Cấu trúc thư mục

```
ex23/
├── index.html      # header + section.photo-grid với 6 figure
├── css/style.css   # lưới, caption gradient, hover
├── js/script.js    # lightbox: bấm ảnh để phóng fullscreen
└── images/
    ├── 1-vinh-ha-long.jpg   ├── 4-fansipan.jpg
    ├── 2-son-doong.jpg      ├── 5-mekong.jpg
    └── 3-thac-ban-gioc.jpg  └── 6-phong-nha.jpg
```

## Cách chạy

Mở `ex23/index.html` bằng trình duyệt, rê chuột qua từng ảnh, bấm ảnh để mở lightbox. Có JavaScript (không tải thêm thư viện), không cần Internet.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex23
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```

## Kết quả

![Bài 23 — Hover gallery](../docs/screenshots/ex23-hover-gallery.png)

## Kỹ thuật CSS đáng chú ý

```css
:root { --bg: #f5f7fa; --ink: #1e293b; --accent: #64748b; }
.photo-card { position: relative; border-radius: 12px; overflow: hidden; }
.photo-card img { height: 180px; object-fit: cover; transition: transform 0.4s ease; }
.photo-label { position: absolute; inset-inline: 0; bottom: 0;
               background: linear-gradient(to top, #000 0%, rgba(0,0,0,0) 100%); }
.photo-card:hover img { transform: scale(1.12); }
.photo-card:hover .photo-label { opacity: 1; transform: translateY(-6px); }
```

- `@media (max-width: 992px)`: lưới còn 2 cột.
- `@media (max-width: 768px)`: 1 cột và **tắt** `transform` phóng to (xem ghi chú).
- `@media (prefers-color-scheme: dark)`: ghi đè biến `--bg`, `--ink`, `--accent`.

## Sáu ảnh

Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha.

## Đối chiếu yêu cầu đề bài

- [x] Thư viện ảnh dạng lưới nhiều cột.
- [x] Hiệu ứng khi rê chuột (zoom + caption).
- [x] Caption đè lên ảnh bằng gradient tối dần.
- [x] Hiệu ứng zoom + caption khi rê chuột làm hoàn toàn bằng CSS (`:hover`), không phụ thuộc JavaScript.

## JavaScript tương tác

`js/script.js` thêm **lightbox** (không đụng tới hiệu ứng hover CSS):

- Bấm vào ảnh — JS tạo overlay (class `.lightbox` trong CSS, không inline style) phủ nền tối, phóng to ảnh và hiện `alt` làm chú thích.
- Đóng bằng cách **bấm ra ngoài** ảnh hoặc nhấn **Esc**.

Toàn bộ hover zoom + caption vẫn là CSS thuần; JavaScript chỉ bổ sung chế độ xem ảnh fullscreen.

## Ghi chú

- Trên thiết bị cảm ứng không có `:hover`, nên caption luôn hiển thị ở mức `opacity: 0.92` — thông tin không bị mất.
- Quy tắc `transform: none` ở màn hẹp tránh ảnh bị cắt khi phóng to trong ô hẹp.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex23/
