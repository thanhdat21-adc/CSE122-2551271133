# Bài 06 — Các món ngon Hà Nội

Chương 1 — HTML5. Trang giới thiệu tám món ăn đặc trưng Hà Nội dưới dạng bảng xếp hạng kèm ảnh GIF minh họa, dựng bằng `article`/`section` và CSS Grid.

## Mục tiêu
- Luyện dựng bố cục hai cột (ảnh + bảng) bằng CSS Grid.
- Trình bày dữ liệu dạng bảng: `thead`, `tbody`, bo góc bóng đổ, xen kẽ dòng chẵn/lẻ.
- Dùng ảnh GIF (`Bat.gif`) làm điểm nhấn trực quan cho khối nội dung.
- Trang thích ứng màn hình nhỏ qua `@media`.

## Cấu trúc thư mục
```
ex06/
├── index.html
├── css/style.css
└── images/   # Bat.gif
```

## Cách chạy
Mở `ex06/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex06
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `body` | Nền `#FAF3E0`, font `"Times New Roman", serif`, `padding: 30px 16px`. |
| `article.newsletter` | Khung bao toàn bộ nội dung, `width: 900px; max-width: 100%`, canh giữa `margin: 0 auto`. |
| `div.layout` | Lưới hai cột: ảnh bên trái, nội dung bên phải. |
| `div.dish-image` | Cột ảnh; `align-self: center` để ảnh canh giữa dọc. |
| `div.dish-image img` | Ảnh `Bat.gif` (`alt="Món ăn Hà Nội"`), `max-width: 100%`, `border-radius: 8px`. |
| `section > h1` | Tiêu đề "Các món ngon Hà Nội", màu `#E65100`, `font-size: 26px`. |
| `table` | Bảng 8 món ăn, `border-collapse: collapse`, nền `#FFFFFF`, `box-shadow: 0 8px 20px rgba(0,0,0,.08)`. |
| `thead th` | Đầu bảng nền `#E65100`, chữ trắng, căn trái; cột "STT" và "Tên món ăn". |
| `th.rank, td.rank` | Cột số thứ tự, `width: 60px`, căn giữa. |
| `th, td` | Ô bảng `padding: 9px 12px`, kẻ đáy `1px solid #E0D6C2`. |

## Kỹ thuật CSS đáng chú ý
- **CSS Grid cho layout**: `.layout { display: grid; grid-template-columns: 220px 1fr; gap: 24px; }` — cột ảnh cố định 220px, cột nội dung chiếm phần còn lại.
- **Xen kẽ dòng**: `tbody tr:nth-child(even) { background: #FDF8EF; }` tạo vằn ngựa giúp dễ đọc bảng dài.
- **Bóng đổ cho bảng**: `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08)` nâng bảng nổi trên nền kem.
- **Ảnh bo góc**: `border-radius: 8px` kết hợp `align-self: center` giữ GIF canh giữa so với bảng.
- **Responsive**: `@media (max-width: 600px)` đổi `.layout` về một cột (`grid-template-columns: 1fr`) và thu `.dish-image` còn `width: 60%; margin: 0 auto`.
- Không có chế độ dark, không dùng biến CSS, không có JavaScript.

## Đối chiếu yêu cầu đề bài
- [x] Chủ đề "Các món ngon Hà Nội" với bảng 8 món (Bánh cuốn Thanh Trì đến Vịt quay Lạng Sơn).
- [x] Có ảnh GIF minh họa (`images/Bat.gif`) đặt cạnh bảng.
- [x] Bố cục rõ ràng, dùng bảng HTML với header và dữ liệu.
- [x] CSS tách riêng (`css/style.css`), trang thích ứng mobile.

## Ghi chú
- Ảnh `Bat.gif` là ảnh động, không cần thư viện hay mạng để hiển thị.
- Tiêu đề `lang="vi"` và `meta charset="UTF-8"` giúp hiển thị dấu tiếng Việt đúng.
- Có thể mở rộng bảng bằng cách thêm dòng `<tr>` trong `tbody`; kiểu dòng chẵn/lẻ tự áp dụng.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex06/
