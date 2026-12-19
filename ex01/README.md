# Bài 01 — Trang thơ "Bốn mùa"

Chương 1 — HTML5. Trang thơ lục bát "Bốn mùa" dựng bằng thẻ ngữ nghĩa HTML5, tô màu theo khổ thơ, có bản thu nhỏ cho mobile và nền tối.

## Mục tiêu

- Dùng thẻ ngữ nghĩa HTML5: `main`, `h1`, `p`, `hr`; ngắt dòng thơ bằng `<br>`.
- Khai báo chuẩn `<!DOCTYPE html>`, `lang="vi"`, `charset="UTF-8"` và `meta viewport`.
- Tách kiểu ra tệp ngoài `css/style.css` liên kết qua `<link rel="stylesheet">`.
- Thực hành tô màu văn bản theo lớp (`.blue`, `.red`) và nền thẻ (`h1`, `.poem`).

## Cấu trúc thư mục

```
ex01/
├── index.html      # main.poem chứa h1 + 3 đoạn thơ (2 xanh, 1 đỏ) và 2 đường hr
├── css/style.css   # Font Times New Roman, nền giấy, màu khổ thơ, 2 media query
└── images/         # Trống — không dùng ảnh (chỉ có .gitkeep giữ chỗ)
```

## Cách chạy

Mở `ex01/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex01
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `main.poem` | Bao toàn bộ bài thơ; thẻ ngữ nghĩa HTML5, căn giữa trên nền giấy nhạt |
| `h1` | Tiêu đề "BỐN MÙA" — chữ đỏ `#D40000` trên nền hồng `#FFD9E6` |
| `p.blue` | Khổ 1 và khổ 3 — chữ xanh `#0033CC`, in nghiêng |
| `p.red` | Khổ 2 — chữ đỏ `#D40000`, in nghiêng |
| `hr` | Kẻ ngăn giữa các khổ: đường chân trời xanh, dài `55%` |
| `br` | Ngắt dòng trong mỗi khổ thơ lục bát |

## Kỹ thuật CSS đáng chú ý

- Thân trang: `font-family: "Times New Roman", serif; background: #f0f0f0;`.
- Khối thơ `.poem`: giới hạn ngang `max-width: 640px`, tự cân giữa `margin: 40px auto`, nền `#FFFDE7`, viền `1px solid #9E9E9E`, `padding: 30px`, `text-align: center`.
- Tiêu đề tương phản: `h1 { color: #D40000; background: #FFD9E6; }`.
- Hai lớp màu khổ thơ `.blue { color: #0033CC }` và `.red { color: #D40000 }`, cùng `font-style: italic`.
- Kẻ ngăn tuỳ biến: `hr { border: none; border-top: 2px solid #0033CC; width: 55%; }` — huỷ viền mặc định rồi kẻ lại bằng `border-top`.
- Responsive: `@media (max-width:600px)` giảm đệm khối thơ còn `16px`; `@media (prefers-color-scheme: dark)` đổi nền `body` sang `#1F2430` nhưng giữ nguyên màu chữ trong khối thơ.

## Đối chiếu yêu cầu đề bài

- [x] Bài thơ "Bốn mùa" hiển thị đủ 3 khổ, ngắt dòng lục bát đúng bằng `<br>`.
- [x] Dùng thẻ HTML5 ngữ nghĩa (`main`) kết hợp `h1` và các đoạn `p`.
- [x] Màu phân biệt theo khổ (xanh dương / đỏ), chữ in nghiêng đúng chất thơ.
- [x] CSS tách riêng trong `css/style.css`, tương thích di động và giao diện tối.

## Ghi chú

- Bài không dùng ảnh; thư mục `images/` để trống kèm `.gitkeep` cho các bài sau.
- Chế độ tối chỉ làm chìm nền trang, nội dung trong `main.poem` không đổi màu để chữ không bị chìm theo nền.
- Không có JavaScript nên trang chạy được cả khi mở trực tiếp từ đĩa (file://).

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex01/
