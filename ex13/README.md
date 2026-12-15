# Bài 13 — Đồng hồ số dùng ảnh GIF

Chương 2 — Lập trình JavaScript. Đồng hồ `HH:MM:SS` được ghép từ các tệp ảnh GIF, mỗi chữ số là một ảnh, và chạy theo thời gian thực.

## Mục tiêu

- Tạo phần tử bằng `document.createElement` thay vì viết sẵn trong HTML.
- Dùng `setInterval` để cập nhật đồng hồ mỗi giây.
- Kết hợp `Date` với ảnh động để dựng giao diện.

## Cấu trúc thư mục

```
ex13/
├── index.html      # khung trang: ô đồng hồ rỗng + thẻ lời chào
├── css/style.css   # viền đen bo tròn, cỡ ảnh, nền trang
├── js/script.js    # ghép ảnh chữ số và chạy theo giây
└── images/         # 00.gif … 09.gif và haicham.gif
```

## Cách chạy

Mở `ex13/index.html` bằng trình duyệt. Không cần server hay Internet. Đồng hồ tự chạy ngay khi tải trang.

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.clock-frame` | Khung viền đen bo tròn chứa mặt đồng hồ |
| `#clock` | Vùng rỗng — JavaScript chèn 8 thẻ `<img>` vào đây |
| `.greeting-card` / `#greeting` | Thẻ trắng chứa lời chào theo giờ |

## Kiến thức sử dụng

- **HTML5**: `main` / `section`, `aria-label` cho khối đồng hồ.
- **CSS**: `border-radius`, `background: #000`, `.clock img { height: 52px }`, `.clock img.colon { height: 44px }`, `@media` cho màn hẹp.
- **JavaScript**: `Date`, `createElement`, `appendChild`, `setInterval(fn, 1000)`, `textContent`, `new Image()` để preloading ảnh.

## Cách script hoạt động

1. `digitImages(value)` — đổi số 0–59 thành hai đường dẫn `images/0X.gif` (hàng chục + hàng đơn vị).
2. `appendImage(src, extraClass)` — tạo `<img>` rồi thêm vào `#clock`; dấu hai dùng dùng lớp `colon`.
3. `renderClock(now)` — xoá nội dung cũ (`clock.textContent = ""`) rồi ghép lại 6 số + 2 dấu hai chấm.
4. `buildGreeting(hours)` — "Chào buổi sáng / trưa / chiều / tối".
5. `setInterval` gọi `renderClock(new Date())` mỗi 1000 ms.
6. Đầu script tạo `new Image()` cho `00.gif`–`09.gif` và `haicham.gif` để nạp sẵn vào bộ nhớ đệm — nhờ đó mỗi giây nhảy số không bị nháy ảnh.

## Đối chiếu yêu cầu đề bài

- [x] Mỗi chữ số là một ảnh GIF riêng.
- [x] Đồng hồ chạy liên tục, nhảy giây.
- [x] Có lời chào theo thời điểm trong ngày.
- [x] Không dùng inline style; CSS nằm trong `css/style.css`.

## Ghi chú

- Tên ảnh định dạng hai chữ số (`00.gif` … `09.gif`), viết hoa/thường và phần mở rộng phải khớp tuyệt đối vì máy chủ GitHub phân biệt chữ hoa thường.

## Kết quả

![Bài 13 — đồng hồ số chạy theo giây](../docs/screenshots/ex13-digital-clock.png)

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, HK I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex13/
