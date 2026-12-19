# Bài 20 — 13 hiệu ứng ảnh với CSS filter / transform

Chương 3 — CSS3 nâng cao. Một tấm ảnh hoa hồng và 13 nút; mỗi nút áp một hiệu ứng khác nhau, có cả bộ lọc SVG tự viết.

## Mục tiêu

- Dùng `filter`: `grayscale`, `invert`, `contrast`, `brightness`, `blur`, `saturate`, `drop-shadow`.
- Dùng `transform: scaleX(-1)` / `scaleY(-1)` để lật ảnh.
- Gọi bộ lọc SVG bằng `filter: url(#wave-filter)`.
- Chuyển hiệu ứng bằng JavaScript với event delegation.

## Cấu trúc thư mục

```
ex20/
├── index.html      # khung ảnh + thanh 13 nút + <svg> định nghĩa filter
├── css/style.css   # các lớp .fx-*
├── js/script.js    # đổi lớp fx khi bấm nút
└── images/hoahong.gif
```

## Cách chạy

Mở `ex20/index.html` bằng trình duyệt rồi bấm lần lượt các nút Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha. Không cần Internet.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex20
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```

## Kết quả

![Bài 20 — CSS3 filters](../docs/screenshots/ex20-css3-filters.png)

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.photo-frame` | Khung ảnh (`.khung-anh`) nền `#1c2226`, `border-radius: 12px` |
| `#rose-photo` / `.photo` | Tấm ảnh nhận lớp `fx-*` |
| `.frame-caption` | Chữ "Special For You" gradient vàng (`background-clip: text`) |
| `#filter-bar` / `.filter-btn` | 13 nút (`.thanh-nut`); nút đang chọn có lớp `.is-active`, nền xanh `#0d6efd` |
| `#wave-filter` | `<filter>` SVG gồm `feTurbulence` + `feDisplacementMap` |

## Bảng hiệu ứng

| Nút | CSS áp dụng |
| --- | --- |
| Gray | `filter: grayscale(1)` |
| Xray | `invert(1) grayscale(1) contrast(1.7) brightness(1.15)` |
| Invert | `invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow | `saturate(1.4) drop-shadow(0 0 16px rgba(255,213,79,.95))` |
| Shadow / Bold Shadow / DropShadow | các mức `drop-shadow(...)` khác nhau |
| Blur | `blur(3px)` |
| Wave | `filter: url(#wave-filter)` |
| Mask | `opacity: .4; filter: brightness(0)` |
| Alpha | `opacity: .4` |

## Đối chiếu yêu cầu đề bài

- [x] Dùng ít nhất 3 hàm `filter`.
- [x] Có lật ảnh bằng `transform`.
- [x] Có bộ lọc SVG tự định nghĩa.
- [x] Đổi hiệu ứng bằng JavaScript, có lớp `.is-active` đánh dấu nút đang chọn.

## Ghi chú

- Ảnh chưa có hiệu ứng nào cho tới khi `js/script.js` chạy (mặc định áp `gray`). Tắt JavaScript thì ảnh hiện nguyên bản.
- `transition: filter 0.35s ease` làm các hiệu ứng chuyển mượt.
- Màu chính khai báo một lần trong `:root` (`--bg`, `--accent`, ...); `@media (prefers-color-scheme: dark)` ghi đè biến cho nền trang.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex20/
