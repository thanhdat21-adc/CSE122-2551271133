# Bài 30 — Bảng điều khiển Admin Dashboard

Chương 4 — Bootstrap 6. Trang quản lý học phần: sidebar tối `bg-inverse`, bốn thẻ KPI kèm `progress` và khối tiến độ theo chương bằng `list-group`.

## Mục tiêu

- Bố cục `container-fluid` > `row g-0` (v6 `.row` dùng gap nên cần `g-0` để sidebar dính sát mép) với `min-vh-100`.
- Sidebar `aside.bg-inverse.fg-white`, menu dọc `nav flex-column`.
- Bốn thẻ KPI dùng `card` + `progress`/`progress-bar theme-*`, số liệu tô màu qua `fg-*`.
- Khối "Tiến độ theo chương" dùng `list-group list-group-flush` kết hợp `badge theme-*`.

## Cấu trúc thư mục

```
ex30/
├── index.html      # sidebar + 4 thẻ KPI + list-group tiến độ
└── css/style.css   # chiều rộng sidebar, độ dày thanh progress
```

## Cách chạy

Trang **nạp Bootstrap 6 từ CDN** nên cần Internet. Mở bằng `npx serve` (vào `ex30/`), **Live Server**, hoặc double-click `ex30/index.html`. Dashboard tĩnh, thu màn hình để quan sát lưới `md:col-3` xếp lại.

## Các khối trên trang

| Khối | Selector / class v6 |
| --- | --- |
| Khung | `container-fluid px-0` > `row g-0 min-vh-100` |
| Sidebar | `aside.sidebar bg-inverse fg-white p-5` (`.sidebar { width: 230px }`) |
| Menu dọc | `nav flex-column gap-1 mt-5` > `nav-link w-100 justify-content-start`; mục chọn `active bg-primary fg-white rounded`, còn lại `fg-white fg-opacity-50` |
| Vùng chính | `main.col p-7`, header `d-flex justify-content-between align-items-center mb-7` |
| Nút | `btn-solid theme-primary btn-sm` |
| KPI | `row g-5 mb-7` > `md:col-3` > `card shadow-sm border-0 h-100`; nhãn `fg-3 text-sm`, số `h3 fw-bold fg-*`, `progress` > `progress-bar theme-*` |
| Tiến độ | `card.shadow-sm.border-0` + `card-header bg-white fw-bold` > `ul.list-group.list-group-flush` > `li.list-group-item d-flex justify-content-between align-items-center` + `badge theme-*` |

## Kỹ thuật Bootstrap 6 đáng chú ý

- `bg-inverse` thay `.bg-dark`; `fg-white` / `fg-opacity-50` thay `.text-white` / `.text-white-50`.
- Một họ `theme-*` dùng chung cho `btn-solid`, `badge` và `progress-bar` (không còn `bg-primary`, `btn-primary`, `text-bg-*`).
- Số KPI tô màu bằng `fg-primary/success/warning/danger`, nhãn nhỏ bằng `fg-3 text-sm`.
- `progress-bar` đặt độ dài inline `style="width: ..%"`; độ dày chỉnh qua biến `--bs-progress-height: 6px` trong `style.css`.
- `row` dùng gap nên phải `g-0` để sidebar sát mép; `min-vh-100` cho chiều cao đầy màn hình.
- Thang spacing v6: `p-5`, `p-7`, `mt-5`, `mb-7`, `gap-1`, `g-5`.
- CSS v6 nằm trong `@layer` nên `style.css` thắng mà không cần `!important`.

## Đối chiếu yêu cầu đề bài

- [x] Nền `body.bg-1`; khung `container-fluid.px-0` > `row.g-0.min-vh-100`.
- [x] Sidebar `bg-inverse.fg-white.p-5`, tiêu đề "CSE.TLU Admin", 4 mục nav (Tổng quan đang chọn).
- [x] Header vùng chính có `h3` + nút `btn-solid theme-primary btn-sm`.
- [x] Bốn thẻ KPI: Sinh viên 128 / Đã nộp 96 / Chưa nộp 32 / Điểm TB 7.8, mỗi thẻ có `progress`.
- [x] Khối "Tiến độ theo chương" với 4 dòng `list-group-item` + `badge theme-success|primary|info|warning`.
- [x] Progress bar `role="progressbar"` kèm `aria-valuenow`/`aria-valuemin`/`aria-valuemax`.

## Ghi chú

- Bài KHÔNG có `images/` và KHÔNG có `js/script.js`; dashboard tĩnh, liên kết sidebar là `href="#main"`.
- Chương 4 được ghi "Bootstrap 6" trong danh sách tiến độ — khớp đúng framework đang dùng.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi
- **Email:** axyz25242@gmail.com
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex30/
