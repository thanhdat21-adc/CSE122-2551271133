# Bài 25 — Trang du lịch với Navbar & Grid

Chương 4 — Bootstrap 6. Trang landing "CSE.TLU Travel" dùng Navbar co giãn bằng Drawer, Hero và lưới 12 cột với các card đồng chiều cao.

## Mục tiêu

- Nạp Bootstrap 6.0.0-alpha.2 qua CDN, không cần tải framework.
- Navbar tự gập thành nút hamburger trên màn hẹp và mở **Drawer** (`<dialog class="drawer">`) trượt từ phải sang — cơ chế mới của v6 thay cho `collapse`/`offcanvas`.
- Chia cột responsive bằng lưới 12 cột với tiền tố breakpoint `md:col-4`.
- Thẻ `card h-100` để ba card cao bằng nhau, nút "Xem thêm" ép lên đầu bằng `align-self-start`.

## Cấu trúc thư mục

```
ex25/
├── index.html      # navbar + drawer + hero + 3 card + footer
├── css/style.css   # cao ảnh card + card-body flex column
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 4-fansipan.jpg
```

## Cách chạy

Trang **nạp Bootstrap 6 từ CDN** nên máy phải có Internet. Mở bằng một trong các cách:

- `npx serve` rồi vào đường dẫn `ex25/` (khuyên dùng), hoặc
- extension **Live Server** trong VS Code (Open with Live Server), hoặc
- double-click vào `ex25/index.html`.

Thu cửa sổ dưới 1024px để thấy nút hamburger; bấm là drawer trượt ra từ mép phải.

## Các khối trên trang

| Khối | Selector / class v6 |
| --- | --- |
| Navbar | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"` |
| Nút gập | `btn-icon navbar-toggler` + `data-bs-toggle="drawer" data-bs-target="#menu"` |
| Drawer | `<dialog class="drawer drawer-end">` > `drawer-header` (`drawer-title` + `btn-close` `data-bs-dismiss="drawer"`), `drawer-body` |
| Menu | `nav navbar-nav ms-auto` > `nav-item` / `nav-link` (mục đầu `.active` + `aria-current="page"`) |
| Hero | `container py-7` > `p-7 mb-7 bg-white rounded-5 shadow-sm`, `h1 fs-3xl fw-bold`, `p fg-3` |
| Lưới | `row g-7` > cột `md:col-4` |
| Card | `card h-100 shadow-sm`, `card-img-top`, `card-body`, `card-title`, `card-text fg-3` |
| Nút | `btn-outline theme-primary btn-sm align-self-start` |
| Footer | `bg-black fg-white text-center py-5 mt-7` |

## Kỹ thuật Bootstrap 6 đáng chú ý

- Tiền tố breakpoint mới: `lg:navbar-expand`, `md:col-4` (đã nâng từ v5 `navbar-expand-lg`, `col-md-4`).
- `data-bs-theme="dark"` đặt trên `<nav>` thay cho `.navbar-dark` đã bị bỏ.
- Menu di động dùng **Drawer gốc** `<dialog class="drawer drawer-end">` — không còn `.collapse`/`#mainMenu`.
- `fs-3xl` cho tiêu đề Hero (v6 bỏ `.display-*`), `fg-3` thay `.text-muted`.
- Nút viền viết `btn-outline theme-primary` — v6 không còn cần lớp `.btn`.
- Thang khoảng cách v6 0–12: `py-7`, `p-7`, `mb-7`, `g-7`, `mt-7`, `py-5`.
- JS chỉ có dạng module: `<script type="module" src=".../bootstrap.bundle.min.js">`; thiếu `type="module"` thì drawer không hoạt động.

## Đối chiếu yêu cầu đề bài

- [x] `<body class="bg-1">` nền xám nhạt.
- [x] Navbar `lg:navbar-expand bg-primary` + `data-bs-theme="dark"`, brand "CSE.TLU Travel".
- [x] Nút gập `btn-icon navbar-toggler` mở drawer `#menu` bằng `data-bs-toggle="drawer"`.
- [x] Drawer chứa 3 liên kết Trang chủ / Điểm đến / Liên hệ, mục đầu active.
- [x] Hero `fs-3xl` + mô tả `fg-3`.
- [x] Lưới `row g-7`, mỗi địa danh `md:col-4` > `card h-100`.
- [x] Ba card: Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan (đủ ảnh + `alt` + `width`/`height`).
- [x] Footer tối, có bản quyền "© 2026 CSE.TLU - Bootstrap 6".

## Ghi chú

- Liên kết menu là neo (`#top`, `#destinations`, `#site-footer`) — chỉ minh hoạ, chưa có trang đích.
- Bài này KHÔNG có `js/script.js`; mọi tương tác do `bootstrap.bundle.min.js` (module) đảm nhiệm.
- `css/style.css` đặt SAU `bootstrap.min.css`; CSS v6 nằm trong `@layer` nên đè được mà không cần `!important`.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi
- **Email:** axyz25242@gmail.com
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex25/
