# CSE122 — Lập trình Web · Bài tập 1–30

Repo nộp bài tập lớn môn **CSE122 – Lập trình Web** (Trường ĐH Công nghệ Thông tin & Truyền thông – ĐHBK Hà Nội).
Bộ bài gồm **4 chương / 30 bài**, mỗi bài là một thư mục độc lập chạy được ngay bằng trình duyệt, không cần cài đặt hay build.

| Chương | Bài | Nội dung |
| --- | --- | --- |
| Chương 1 — HTML5 cơ bản | Bài 1 → 11 | Thẻ & văn bản, ảnh, khối, danh sách, bảng, form, HTML5 ngữ nghĩa |
| Chương 2 — JavaScript | Bài 12 → 17 | Date, DOM, sự kiện, máy tính, to-do list, kiểm tra form |
| Chương 3 — CSS3 nâng cao | Bài 18 → 24 | Drop cap, filter, Grid/Flex 4 vùng, CSS Variables, hover, pricing |
| Chương 4 — Bootstrap 5 | Bài 25 → 30 | Navbar & grid, form, card/modal/accordion, carousel/tabs, bảng, dashboard |

## Cấu trúc thư mục

```
cse122-2551271133/
├── ex01/ … ex30/          # mỗi bài một thư mục
│   ├── index.html         # trang chính của bài
│   ├── css/style.css      # toàn bộ CSS tách riêng, không dùng inline style
│   ├── js/script.js       # chỉ có ở các bài dùng JavaScript (12–13, 15–17, 20, 22, 26)
│   └── images/            # ảnh đề bài cung cấp, đường dẫn tương đối
├── docs/screenshots/      # ảnh chụp kết quả thực tế của một số bài
└── .gitignore
```

## Cách chạy

1. Tải repo về máy (hoặc `git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git`).
2. Mở tệp `exNN/index.html` bằng trình duyệt — không cần server.
   - VS Code: chuột phải vào `index.html` → **Open with Live Server**.
   - Hoặc kéo thả tệp vào cửa sổ Chrome / Edge.
3. Ví dụ: mở `ex12/index.html` để xem trang in lịch, `ex25/index.html` để xem trang Bootstrap.

> Bài 25–30 nạp Bootstrap 5 qua CDN (`cdn.jsdelivr.net`) nên cần kết nối Internet khi mở trang.

## Kết quả mẫu

Trang khuyến mãi (Bài 7) — bố cục hai cột, khối "Cách thức nhận giải" nằm nửa **trái** theo đúng hình minh hoạ đề bài:

![Bài 7 — Trang khuyến mãi](docs/screenshots/ex07-promo.png)

| Bài 12 — In lịch | Bài 14 — 6 kỳ quan | Bài 25 — Bootstrap |
| --- | --- | --- |
| ![Bài 12](docs/screenshots/ex12-calendar.png) | ![Bài 14](docs/screenshots/ex14-wonders.png) | ![Bài 25](docs/screenshots/ex25-bootstrap-travel.png) |

| Bài 20 — CSS3 filter | Bài 23 — Thư viện ảnh hover |
| --- | --- |
| ![Bài 20](docs/screenshots/ex20-css3-filters.png) | ![Bài 23](docs/screenshots/ex23-hover-gallery.png) |

## Quy ước kỹ thuật áp dụng cho cả 30 bài

- **HTML5 ngữ nghĩa**: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`; không dàn trang bằng `<table>`, không dùng `<font>`.
- **CSS tách riêng** trong `css/style.css`; mọi tệp HTML đều có `<meta charset="UTF-8">` và `<meta name="viewport">`.
- **Tên lớp / định danh bằng tiếng Anh**, viết kiểu kebab-case (`.promo-wrapper`, `.col-left`, `.two-columns`, `.how-to-redeem`…).
- **Responsive**: các bài tự viết CSS đều có `@media` để gom về một cột trên màn hình hẹp; bài 25–30 dùng lưới `col-md-*` / `table-responsive` của Bootstrap.
- **Hỗ trợ giao diện tối**: các bài có thẻ nội dung nổi trên nền trang bổ sung `@media (prefers-color-scheme: dark)` để làm chìm nền, không đổi màu khối nội dung.
- Màu sắc, cỡ chữ và bố cục lấy theo bảng "Gợi ý giải" và hình minh hoạ trong `DE_BAI_SINH_VIEN.pdf`.

## Nộp bài kèm video OBS

Theo đề bài, mỗi bài cần một video quay màn hình 3–7 phút (có hình thí sinh) giải thích HTML → CSS → JavaScript → demo, tải YouTube ở chế độ **Unlisted**, tên file `CSE_TLU_MaSV_HoTen_BaiN.mp4`.

## Tác giả

- **Họ tên:** *(điền họ tên của bạn)*
- **Mã sinh viên:** 2551271133
- **GitHub:** [thanhdat21-adc](https://github.com/thanhdat21-adc)
- **Môn học:** CSE122 — Lập trình Web · Học kỳ I, năm học 2025–2026

## Giấy phép ảnh

Ảnh minh hoạ lấy từ bộ tư liệu bài giảng (`Anh/BaiXX/`) và Wikimedia Commons theo giấy phép CC BY / CC BY-SA / Public domain — mỗi bài lưu trong thư mục `exNN/images/` của repo.
