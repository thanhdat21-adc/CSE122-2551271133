# Bài 13 — Đồng hồ số dùng ảnh GIF

Chương 2 — Lập trình JavaScript. Đồng hồ `HH:MM:SS` được ghép từ các tệp ảnh GIF, mỗi chữ số là một ảnh, và chạy theo thời gian thực.

## Mục tiêu

- Tạo phần tử bằng `document.createElement` thay vì viết sẵn trong HTML.
- Dùng `setInterval` để cập nhật đồng hồ mỗi giây.
- Kết hợp `Date` với ảnh động để dựng giao diện.

## Cấu trúc thư mục

```
ex13/
├── index.html      # khung trang: ô đồng hồ rỗng + lời chào đặt bên cạnh
├── css/style.css   # viền đen bo tròn, cỡ ảnh, nền trang
├── js/script.js    # ghép ảnh chữ số và chạy theo giây
└── images/         # 00.gif … 09.gif và haicham.gif
```

## Cách chạy

Mở `ex13/index.html` bằng trình duyệt. Không cần server hay Internet. Đồng hồ tự chạy ngay khi tải trang.

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.stage` | Hàng flex đặt lời chào **bên cạnh** đồng hồ, màn hẹp thì tự xếp chồng |
| `.clock-frame` | Khung viền đen bo tròn chứa mặt đồng hồ, `role="timer"` |
| `#clock` | Vùng rỗng — JavaScript chèn 8 thẻ `<img>` vào đây |
| `.greeting-card` / `#greeting` | Thẻ trắng chứa lời chào theo giờ |

## Kiến thức sử dụng

- **HTML5**: `main` / `section`, `h1` ẩn cho trình đọc màn hình, `role="timer"`, `aria-label`, `defer`.
- **CSS**: biến màu trong `:root`, `display: flex` + `flex-wrap`, `border-radius`, `.clock img { height: 52px }`, `.clock img.colon { height: 44px }`, `@media (max-width: 640px)`, `@media (prefers-color-scheme: dark)`.
- **JavaScript**: `Date`, `createElement`, `appendChild`, `setInterval(() => …, 1000)`, `textContent`, `new Image()` để preloading ảnh.

## Cách script hoạt động

1. `digitImages(value)` — đổi số 0–59 thành hai đường dẫn `images/0X.gif` (hàng chục + hàng đơn vị).
2. `appendImage(src, extraClass)` — tạo `<img>` kèm `width="16" height="21"` (kích thước thật của ảnh GIF) rồi thêm vào `#clock`; dấu hai chấm dùng lớp `colon`.
3. `renderClock(now)` — xoá nội dung cũ (`clock.textContent = ""`) rồi ghép lại 6 số + 2 dấu hai chấm.
4. `buildGreeting(hours)` — `< 12h` "Chào buổi sáng", `12h – 17h` "Chào buổi chiều", từ `18h` "Chào buổi tối" (cùng mốc giờ với bài 12).
5. `setInterval` gọi `renderClock(new Date())` mỗi 1000 ms.
6. Đầu script tạo `new Image()` cho `00.gif`–`09.gif` và `haicham.gif` để nạp sẵn vào bộ nhớ đệm — nhờ đó mỗi giây nhảy số không bị nháy ảnh.

## Đối chiếu yêu cầu đề bài

- [x] Đồng hồ số `hh:mm:ss` cập nhật mỗi giây bằng `setInterval`.
- [x] Mỗi chữ số là một ảnh GIF riêng (`00.gif`…`09.gif`), dấu hai chấm là `haicham.gif`.
- [x] Mặt đồng hồ nền đen `#000000`, chữ số cao 52px, lời chào chữ đỏ `#C62828` trên nền trắng.
- [x] Lời chào theo buổi nằm **bên cạnh** đồng hồ và đổi theo giờ hệ thống.
- [x] Không dùng inline style; CSS nằm trong `css/style.css`, JS trong `js/script.js`.

## Ghi chú

- Đề ghi tên tệp là `bai13.html`, nhưng quy định nộp bài của hệ thống bắt buộc cấu trúc `ex13/index.html` — bài này theo cấu trúc `exNN/`.
- Ảnh GIF gốc có kích thước 16×21 nên khai báo `width`/`height` rồi phóng lên bằng CSS, tránh nhảy bố cục.
- Tên ảnh định dạng hai chữ số (`00.gif` … `09.gif`), viết hoa/thường và phần mở rộng phải khớp tuyệt đối vì máy chủ GitHub phân biệt chữ hoa thường.

## Kết quả

![Bài 13 — đồng hồ số chạy theo giây](../docs/screenshots/ex13-digital-clock.png)

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, HK I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex13/
