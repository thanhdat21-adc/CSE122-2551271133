# Bài 11 — Thư viện ảnh Việt Nam

Chương 1 — HTML5. Trang thư viện hiển thị 6 bức ảnh thắng cảnh Việt Nam, minh hoạ cách dùng thẻ ngữ nghĩa `figure` / `figcaption` kết hợp bố cục lưới CSS Grid.

## Mục tiêu
- Sử dụng thẻ ngữ nghĩa `figure` và `figcaption` để gắn chú thích cho từng ảnh.
- Bố cục lưới responsive bằng CSS Grid (`grid-template-columns`) thay vì bảng.
- Đặt thuộc tính `alt` mô tả cho mọi thẻ `img` để hỗ trợ trợ năng.
- Chuẩn hoá tỉ lệ ảnh bằng `object-fit: cover` và kiểm soát chiều cao khung.

## Cấu trúc thư mục
```
ex11/
├── index.html
├── css/style.css
└── images/   # 6 ảnh thật
```

## Cách chạy
Mở `ex11/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex11
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.gallery` | Bao toàn bộ nội dung, rộng 1000px, `max-width: 100%`, canh giữa ngang. |
| `header` | Chứa tiêu đề `h1` và dòng mô tả, canh giữa, lề dưới 26px. |
| `.photo-grid` | Lưới CSS Grid chứa 6 phần tử ảnh, khoảng cách `gap: 18px`. |
| `figure` | Khung cho mỗi ảnh: nền `#1e293b`, bo góc 10px, `overflow: hidden`. |
| `figure img` | Ảnh chiếm `width: 100%`, cao `170px`, `object-fit: cover`. |
| `figcaption` | Chú thích text 13px, màu `#cbd5e1`, padding 10px 12px. |

## Kỹ thuật CSS đáng chú ý
- Grid 3 cột: `grid-template-columns: repeat(3, 1fr)`, `gap: 18px`.
- RWD qua `@media (max-width: 800px)` chuyển 2 cột và `@media (max-width: 520px)` chuyển 1 cột.
- Nền tối: `body` dùng `background: #0f172a`, chữ `#e2e8f0`, font `"Segoe UI", sans-serif`.
- Khung ảnh bo góc `border-radius: 10px` cùng `overflow: hidden` để ảnh cắt theo góc.
- `object-fit: cover` giữ ảnh đầy khung 170px mà không méo hình.
- Không có hiệu ứng hover hay JavaScript; trang chỉ dùng HTML tĩnh và CSS.

## Đối chiếu yêu cầu đề bài
- [x] Đủ 6 ảnh thắng cảnh: Hạ Long, Sơn Đoòng, Bản Giốc, Fansipan, Cửu Long, Phong Nha.
- [x] Mỗi ảnh có chú thích qua `figcaption`, có `alt` mô tả.
- [x] Bố cục lưới tự thích ứng theo chiều rộng màn hình.
- [x] Dùng CSS riêng (`css/style.css`), không chèn style trực tiếp hay script.

## Ghi chú
- Ảnh đặt trong `images/`, tham chiếu bằng đường dẫn tương đối nên mở cục bộ được ngay.
- Tên file ảnh đánh số thứ tự (1–6) khớp thứ tự hiển thị trên lưới.
- Không dùng bảng (`table`) để dàn trang; mọi vị trí do Grid điều khiển.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex11/
