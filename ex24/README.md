# Bài 24 — Bảng giá khoá học (pricing cards)

Chương 3 — CSS3 nâng cao. Ba thẻ gói học dựng bằng Flexbox trong lưới CSS, gói giữa nổi bật và cả ba thẻ nâng lên khi rê chuột.

## Mục tiêu

- Lưới 3 cột `repeat(3, 1fr)` với `align-items: stretch` cho bằng chiều cao.
- `display: flex; flex-direction: column` + `flex: 1 1 auto` để nút luôn đáy thẻ.
- Dùng `transform: translateY()` tạo độ nổi thay vì tăng `padding`.

## Cấu trúc thư mục

```
ex24/
├── index.html      # header + section.plan-grid với 3 article.plan-card
├── css/style.css   # lưới, hover, gói nổi bật
└── js/script.js    # nút chuyển kỳ thanh toán Tháng / Năm
```

## Cách chạy

Mở `ex24/index.html` bằng trình duyệt. Có JavaScript (không tải thêm thư viện), không cần Internet, không dùng ảnh.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex24
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```

## Kết quả

![Bài 24 — Pricing](../docs/screenshots/ex24-pricing-cards.png)

## Ba gói

| Gói | Nhãn | Giá | Điểm nổi bật |
| --- | --- | --- | --- |
| Starter | Cơ bản | `0đ` | 12 bài HTML/CSS, Video hướng dẫn, Hỗ trợ qua email |
| Pro | Phổ biến nhất | `499k/tháng` | 30 bài HTML/CSS/JS, Bootstrap 6, Chấm bài + phản hồi, Hỗ trợ 1-1 |
| Team | Nâng cao | `1.2tr/tháng` | Mọi quyền lợi gói Pro, Dự án nhóm, Mentor riêng |

## Kỹ thuật CSS đáng chú ý

```css
.plan-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; align-items: stretch; }
.plan-card { display: flex; flex-direction: column; }
.plan-list { flex: 1 1 auto; }            /* đẩy nút xuống đáy */
.plan-card:hover { transform: translateY(-8px); box-shadow: 0 14px 30px rgba(15,23,42,.14); }
.plan-card.hot { border: 2px solid #4f46e5; transform: translateY(-10px); }
```

- Nhãn gói là pill `border-radius: 999px`, `text-transform: uppercase`.
- `@media (max-width: 768px)`: một cột và bỏ `translateY(-10px)` của gói nổi bật.

## Đối chiếu yêu cầu đề bài

- [x] Ba thẻ giá cạnh nhau, thẻ giữa làm nổi bật.
- [x] Hiệu ứng chuyển động khi rê chuột.
- [x] Bố cục Flexbox + Grid, không dùng bảng.
- [x] Responsive về một cột trên màn hẹp.

## JavaScript tương tác

`js/script.js` chèn nút chuyển kỳ thanh toán vào `header.pricing-head` (kiểu dáng đặt trong class `.billing-toggle` của CSS, ES6):

- **"Tính theo năm (−2 tháng)"** — nhân giá `.plan-amount` ×10 và đổi đơn vị `.plan-unit` từ `/tháng` → `/năm`.
- Bấm lại — khôi phục giá tháng ban đầu (JS lưu sẵn chuỗi gốc, nên không mất dữ liệu).

Lưới 3 cột, hover `translateY` và gói `hot` vẫn thuần CSS; JavaScript chỉ đổi nội dung giá.

## Ghi chú

- Nút "Bắt đầu / Đăng ký ngay / Liên hệ" chỉ là điểm minh hoạ, chưa gắn xử lý — đề bài không yêu cầu.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex24/
