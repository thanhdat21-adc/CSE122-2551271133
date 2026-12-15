# Bài 15 — Máy tính cầm tay (sự kiện + parser biểu thức)

Chương 2 — Lập trình JavaScript. Bàn phím 4 cột, màn hình hiển thị biểu thức và kết quả; phép tính được tự giải bằng một hàm parser viết tay, **không dùng `eval`**.

## Mục tiêu

- Dùng `dataset` (`data-value`, `data-action`) để đọc ý nghĩa của nút bấm.
- Event delegation: một listener duy nhất cho cả bàn phím.
- Hỗ trợ bàn phím vật lý qua sự kiện `keydown`.
- Tôn trọng thứ tự ưu tiên phép tính và ngoặc đơn.

## Cấu trúc thư mục

```
ex15/
├── index.html        # màn hình + 19 nút bấm
├── css/style.css     # vỏ tối, màn hình xanh lá, lưới 4 cột
├── js/script.js      # parser đệ quy (recursive descent)
└── images/preview.png  # ảnh chụp kết quả (đề yêu cầu thư mục images/)
```

## Cách chạy

Mở `ex15/index.html` bằng trình duyệt, bấm chuột hoặc gõ số, `+ - * /`, `(` `)`, `Enter` (=), `Escape` (C). Không cần Internet.

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.screen` | Vùng kết quả, có `aria-live="polite"` |
| `#expression` | Dòng biểu thức đang gõ (khi rỗng ghi ký tự `&nbsp;`) |
| `#result` | Kết quả, khởi tạo là `0` |
| `#keypad` | Lưới nút bấm; mỗi nút mang `data-value` hoặc `data-action` |
| `.key-clear` / `.key-equals` / `.key-operator` / `.key-wide` | Nút C đỏ, nút = xanh lá, nhóm nút phép tính xanh dương, nút `0` chiếm 2 ô |

## Kiến thức sử dụng

- **HTML5**: `button type="button"` (không submit form), `aria-live`.
- **CSS**: `display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px`, `grid-column: span 2`, bảng màu `#111827` / `#022C22` / `#4ADE80`.
- **JavaScript**: `addEventListener`, `event.target.closest`, `dataset`, `switch`, `Number()`, `toFixed`/làm tròn.

## Cách script hoạt động

| Hàm | Việc |
| --- | --- |
| `evaluate(raw)` | Bóc khoảng trắng rồi gọi chuỗi hàm parser |
| `parseSum` → `parseProduct` → `parseFactor` | Xử lý `+ -` rồi `* /`, số, dấu trừ một ngôi và ngoặc — bảo đảm ưu tiên phép tính |
| `appendValue` | Nối ký tự; nếu đang là phép toán thì thay phép toán cũ |
| `toggleParenthesis` | Nút `( )` chèn ngoặc mở hoặc đóng tuỳ ngữ cảnh |
| `calculate` | Hiện kết quả, hoặc chữ `Lỗi` khi chia cho 0 / biểu thức dang dở |
| `pretty` | Đổi `* / -` thành `× ÷ −` cho đẹp màn hình |

## Đối chiếu yêu cầu đề bài

- [x] Bàn phím số bố cục lưới.
- [x] Tính được cộng, trừ, nhân, chia, ngoặc, số thập phân.
- [x] Có nút xoá một phần (C) và nút bằng.
- [x] Không dùng `eval` — an toàn và kiểm soát được thông báo lỗi.

## Ghi chú

- `10 ÷ 3` hiển thị `3.3333333333`; `5 ÷ 0` hiển thị `Lỗi`; `0.1 + 0.2` ra `0.3` nhờ làm tròn ở `formatNumber`.

## Kết quả

![Bài 15 — máy tính bỏ túi](images/preview.png)

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, HK I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex15/
