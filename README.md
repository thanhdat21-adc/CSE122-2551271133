# cse122-2551271133 — Bài tập HTML5, CSS3, JavaScript & Bootstrap 5 (CSE122 — TLU)

Bộ bài tập thực hành môn **Lập trình Web (CSE122)** — Trường Đại học Thủy lợi, học kỳ I năm học 2025–2026. 30 bài / 4 chương, tuân thủ chuẩn HTML5 ngữ nghĩa, tách riêng CSS (`css/style.css`), JavaScript (`js/script.js`), tài nguyên ảnh trong `images/`, hỗ trợ Responsive và Dark Mode (`prefers-color-scheme: dark`).

Mỗi bài từ 12 đến 30 còn có tệp `README.md` riêng mô tả mục tiêu, selector/id và bảng đối chiếu yêu cầu đề bài.

## Cấu trúc thư mục

```text
cse122-2551271133/
├── ex01/  index.html, css/style.css
├── ex02/  index.html, css/style.css, images/greatwall.jpg
├── ex03/  index.html, css/style.css, images/vinh-ha-long.jpg
├── ex04/  index.html, css/style.css, images/da-nang.jpg
├── ex05/  index.html, css/style.css, images/Rose.gif
├── ex06/  index.html, css/style.css, images/Bat.gif
├── ex07/  index.html, css/style.css, images/DoubleRich.jpg
├── ex08/  index.html, css/style.css, images/ (7 ảnh chuyên mục)
├── ex09/  index.html, css/style.css
├── ex10/  index.html, css/style.css
├── ex11/  index.html, css/style.css, images/ (1-vinh-ha-long.jpg … 6-phong-nha.jpg)
├── ex12/  index.html, css/style.css, js/script.js, images/Nen.gif
├── ex13/  index.html, css/style.css, js/script.js, images/ (00.gif–09.gif, haicham.gif)
├── ex14/  index.html, css/style.css, js/script.js, images/ (1-vinh-ha-long.jpg … 6-phong-nha.jpg)
├── ex15/  index.html, css/style.css, js/script.js
├── ex16/  index.html, css/style.css, js/script.js
├── ex17/  index.html, css/style.css, js/script.js
├── ex18/  index.html, css/style.css, images/Diendien.jpg, README.md
├── ex19/  index.html, css/style.css, images/muine.jpg, README.md
├── ex20/  index.html, css/style.css, js/script.js, images/hoahong.gif, README.md
├── ex21/  index.html, css/style.css, images/ (LogoTT.gif, Nen6.GIF, Nen_banner.jpg, Qcao01.gif, Qcao02.gif)
├── ex22/  index.html, css/style.css, js/script.js, README.md
├── ex23/  index.html, css/style.css, images/ (6 ảnh thắng cảnh), README.md
├── ex24/  index.html, css/style.css, README.md
├── ex25/ … ex30/  index.html, css/style.css, images/ (tuỳ bài), README.md
├── docs/screenshots/  (ảnh chụp kết quả bài 7, 12–30)
├── .gitignore
└── README.md
```

## Installation & Usage (Cài đặt & Chạy thử)

### 1. Clone repository

```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133
```

Hoặc **Code → Download ZIP** rồi giải nén. Không có bước build, không cần cài thư viện.

### 2. Chạy cục bộ (Local)

- **Cách 1 (mở trực tiếp):** nháy đúp `exNN/index.html`, hoặc kéo thả vào cửa sổ Chrome / Edge / Firefox.
- **Cách 2 (VS Code Live Server):** mở thư mục dự án bằng VS Code → chuột phải `exNN/index.html` → **Open with Live Server**.
- **Cách 3 (static server bằng Node.js):**
  ```bash
  npx serve .
  ```
  rồi mở `http://localhost:3000/ex12/` (đổi `ex12` thành `ex13`…`ex30`).

Bài 1–24 chạy hoàn toàn offline; bài 25–30 nạp Bootstrap 5.3.3 qua CDN nên **cần Internet**.

### 3. Xem trực tuyến (GitHub Pages)

Cột **Demo trực tuyến** trong bảng dưới đây trỏ tới GitHub Pages. Để bật: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save**, chờ GitHub dựng site khoảng 1 phút.

## Danh sách bài tập

| Thư mục | Chủ đề | Kỹ thuật nổi bật | Demo trực tuyến |
|---|---|---|---|
| `ex01` | Trang thơ "Bốn mùa" | Semantic HTML5, thẻ văn bản & `hr`, card 640 px, Dark Mode | [Xem ex01](https://thanhdat21-adc.github.io/CSE122-2551271133/ex01/) |
| `ex02` | Quảng cáo tour Trung Hoa | `linear-gradient` `#C9A227 → #A8861B`, `float: right` + clearfix, `figcaption` | [Xem ex02](https://thanhdat21-adc.github.io/CSE122-2551271133/ex02/) |
| `ex03` | Di sản Vịnh Hạ Long | Gradient `#7ec8e3 → #0a5c8a`, drop cap `::first-letter`, Flexbox | [Xem ex03](https://thanhdat21-adc.github.io/CSE122-2551271133/ex03/) |
| `ex04` | Thành phố Đà Nẵng | Banner `object-fit: cover`, drop cap đỏ `#C62828`, dải phụ căn phải | [Xem ex04](https://thanhdat21-adc.github.io/CSE122-2551271133/ex04/) |
| `ex05` | Công ty Hoa tươi Nhân Ái | Flexbox hai cột, `list-style: square / circle`, ảnh `Rose.gif` | [Xem ex05](https://thanhdat21-adc.github.io/CSE122-2551271133/ex05/) |
| `ex06` | Các món ngon Hà Nội | `<table>` ngữ nghĩa có `<caption>`, kẻ sọc dòng, cột STT hẹp, `Bat.gif` | [Xem ex06](https://thanhdat21-adc.github.io/CSE122-2551271133/ex06/) |
| `ex07` | Khuyến mãi Double Rich | Grid hai cột có vách ngăn, dải đỏ/hồng, `DoubleRich.jpg` | [Xem ex07](https://thanhdat21-adc.github.io/CSE122-2551271133/ex07/) |
| `ex08` | Trang tin "Ai? Cái gì? Ở đâu?" | Nav dọc, neo trong trang, thumbnail 140 px `object-fit: cover` | [Xem ex08](https://thanhdat21-adc.github.io/CSE122-2551271133/ex08/) |
| `ex09` | Hồ sơ cá nhân (CV Online) | Grid `280px 1fr`, gradient `#1565C0`, kỹ năng dạng chip | [Xem ex09](https://thanhdat21-adc.github.io/CSE122-2551271133/ex09/) |
| `ex10` | Trang liên hệ (Form HTML) | `fieldset`/`label`, `input`/`select`/`textarea`/`checkbox`, Grid `1fr 1fr` | [Xem ex10](https://thanhdat21-adc.github.io/CSE122-2551271133/ex10/) |
| `ex11` | Thư viện ảnh Việt Nam | Chủ đề tối, Grid `repeat(3, 1fr)`, `figure`/`figcaption` đều nhau | [Xem ex11](https://thanhdat21-adc.github.io/CSE122-2551271133/ex11/) |
| `ex12` | In lịch theo Ngày – Tháng – Năm | `new Date(y, m, d)`, `Intl.DateTimeFormat("vi-VN", {weekday:"long"})`, validate ngày tràn tháng, `addEventListener("submit")` | [Xem ex12](https://thanhdat21-adc.github.io/CSE122-2551271133/ex12/) |
| `ex13` | Đồng hồ số bằng ảnh GIF | LED `00.gif`–`09.gif` + `haicham.gif`, `Math.floor(n/10)` & `n%10`, `setInterval`, preloading `new Image()` | [Xem ex13](https://thanhdat21-adc.github.io/CSE122-2551271133/ex13/) |
| `ex14` | 6 kỳ quan thiên nhiên Việt Nam | Mảng dữ liệu + `createElement` + `DocumentFragment`, Grid `repeat(3, 1fr)`, `:nth-child(even)` lệch so le, ảnh 185 px `object-fit: cover` | [Xem ex14](https://thanhdat21-adc.github.io/CSE122-2551271133/ex14/) |
| `ex15` | Máy tính bỏ túi | Grid 4 cột + `span 2`, màn LCD `#022c22`/`#4ade80`, recursive-descent parser (không `eval`), hỗ trợ bàn phím | [Xem ex15](https://thanhdat21-adc.github.io/CSE122-2551271133/ex15/) |
| `ex16` | Danh sách việc cần làm | CRUD mảng trạng thái, event delegation, đếm việc còn lại, checkbox `appearance: none` | [Xem ex16](https://thanhdat21-adc.github.io/CSE122-2551271133/ex16/) |
| `ex17` | Kiểm tra biểu mẫu bằng JavaScript | `submit`/`input`/`blur`, RegExp email, đối chiếu mật khẩu, feedback `#16a34a` / `#dc2626` | [Xem ex17](https://thanhdat21-adc.github.io/CSE122-2551271133/ex17/) |
| `ex18` | Bài "Bông điên điển" | Drop cap `4.4rem`, `aside` dùng `columns: 2`, `list-style-image` bằng ảnh | [Xem ex18](https://thanhdat21-adc.github.io/CSE122-2551271133/ex18/) |
| `ex19` | Trang địa danh Mũi Né | `float: left` + BFC `overflow: hidden`, `text-shadow` vàng `#C9A227`, khung `2px dashed #E07B00` | [Xem ex19](https://thanhdat21-adc.github.io/CSE122-2551271133/ex19/) |
| `ex20` | 13 hiệu ứng ảnh CSS3 / SVG | `filter` (grayscale, invert, blur, drop-shadow), `scaleX(-1)`, `url(#wave-filter)` với `feTurbulence`, caption `background-clip: text` | [Xem ex20](https://thanhdat21-adc.github.io/CSE122-2551271133/ex20/) |
| `ex21` | Cổng thông tin 4 vùng | `grid-template-areas` (banner / menu / main / ads), menu gradient `#C62828 → #8E0000`, bullet `::before` | [Xem ex21](https://thanhdat21-adc.github.io/CSE122-2551271133/ex21/) |
| `ex22` | Chế độ Sáng / Tối | CSS custom properties trong `:root`, ghi đè ở `body.dark`, `transition`, `role="switch"` + `aria-checked` | [Xem ex22](https://thanhdat21-adc.github.io/CSE122-2551271133/ex22/) |
| `ex23` | Thư viện ảnh hover | Grid `repeat(3, 1fr)`, `scale(1.12)` khi hover, caption gradient absolute, tắt zoom trên mobile | [Xem ex23](https://thanhdat21-adc.github.io/CSE122-2551271133/ex23/) |
| `ex24` | Bảng giá khoá học | Flex column + `flex: 1 1 auto` đẩy nút xuống đáy, `translateY(-8px)` khi hover, gói `featured` `#4f46e5` | [Xem ex24](https://thanhdat21-adc.github.io/CSE122-2551271133/ex24/) |
| `ex25` | Landing du lịch Bootstrap | `navbar-expand-lg` + collapse, `row g-4` / `col-md-4`, `card h-100 shadow-sm`, footer `#212529` | [Xem ex25](https://thanhdat21-adc.github.io/CSE122-2551271133/ex25/) |
| `ex26` | Form đăng ký CLB | `needs-validation` + `was-validated`, `invalid-feedback`, `form-select`, `pattern` MSSV/SĐT, `alert d-none` | [Xem ex26](https://thanhdat21-adc.github.io/CSE122-2551271133/ex26/) |
| `ex27` | Card – Modal – Accordion | `data-bs-toggle="modal"`, `modal-dialog-centered`, `accordion` có `data-bs-parent`, `col-sm-6 col-lg-4` | [Xem ex27](https://thanhdat21-adc.github.io/CSE122-2551271133/ex27/) |
| `ex28` | Carousel & Tabs | `carousel slide carousel-fade`, `data-bs-interval="3000"`, `nav-pills` + `tab-pane fade` | [Xem ex28](https://thanhdat21-adc.github.io/CSE122-2551271133/ex28/) |
| `ex29` | Bảng điểm sinh viên | `table table-striped table-hover`, `thead` tối, `badge text-bg-*`, `pagination`, đè `--bs-table-*` | [Xem ex29](https://thanhdat21-adc.github.io/CSE122-2551271133/ex29/) |
| `ex30` | Dashboard lớp học phần | Sidebar `230px` + `flex`, `col-6 col-md-3` stat card, `progress` đặt chiều rộng bằng class | [Xem ex30](https://thanhdat21-adc.github.io/CSE122-2551271133/ex30/) |

## Ảnh chụp giao diện (Screenshots)

**Chương 2 — JavaScript**

| Bài 12 — In lịch | Bài 13 — Đồng hồ LED | Bài 14 — 6 kỳ quan |
|---|---|---|
| ![ex12](docs/screenshots/ex12-calendar.png) | ![ex13](docs/screenshots/ex13-digital-clock.png) | ![ex14](docs/screenshots/ex14-wonders.png) |

| Bài 15 — Máy tính | Bài 16 — To-do | Bài 17 — Form validation |
|---|---|---|
| ![ex15](docs/screenshots/ex15-calculator.png) | ![ex16](docs/screenshots/ex16-todo-list.png) | ![ex17](docs/screenshots/ex17-form-validation.png) |

**Chương 3 — CSS3 nâng cao**

| Bài 18 — Drop cap | Bài 19 — Float | Bài 20 — CSS3 filter |
|---|---|---|
| ![ex18](docs/screenshots/ex18-drop-cap.png) | ![ex19](docs/screenshots/ex19-float-article.png) | ![ex20](docs/screenshots/ex20-css3-filters.png) |

| Bài 21 — Grid 4 vùng | Bài 22 — Dark mode | Bài 23 — Hover gallery |
|---|---|---|
| ![ex21](docs/screenshots/ex21-four-region-layout.png) | ![ex22](docs/screenshots/ex22-dark-theme.png) | ![ex23](docs/screenshots/ex23-hover-gallery.png) |

| Bài 24 — Pricing |
|---|
| ![ex24](docs/screenshots/ex24-pricing-cards.png) |

**Chương 4 — Bootstrap 5**

| Bài 25 — Landing | Bài 26 — Form | Bài 27 — Modal / Accordion |
|---|---|---|
| ![ex25](docs/screenshots/ex25-bootstrap-travel.png) | ![ex26](docs/screenshots/ex26-bootstrap-form.png) | ![ex27](docs/screenshots/ex27-cards-modals-accordion.png) |

| Bài 28 — Carousel / Tabs | Bài 29 — Table | Bài 30 — Dashboard |
|---|---|---|
| ![ex28](docs/screenshots/ex28-carousel-tabs.png) | ![ex29](docs/screenshots/ex29-student-table.png) | ![ex30](docs/screenshots/ex30-dashboard.png) |

## Quy ước kỹ thuật

- **HTML5 ngữ nghĩa**: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `footer`; không dàn trang bằng `<table>`, không dùng `<font>`.
- **CSS tách riêng** trong `css/style.css`; mọi trang có `<meta charset="UTF-8">` và `<meta name="viewport">`.
- **Tên lớp / định danh bằng tiếng Anh**, kebab-case (`.two-columns`, `.col-left`, `.how-to-redeem`, `.photo-grid`…).
- **Responsive**: bài tự viết CSS có `@media` gom về một cột; bài 25–30 dùng lưới `col-md-*` / `table-responsive` của Bootstrap.
- **Dark Mode**: bài 22 đổi Sáng/Tối bằng CSS Variables; các bài có thẻ nổi trên nền trang thêm `@media (prefers-color-scheme: dark)`.
- **An toàn**: không inline style, không `eval`, dữ liệu động chèn bằng `textContent`.
- Màu sắc, cỡ chữ và bố cục lấy theo bảng "Gợi ý giải" và hình minh hoạ trong `DE_BAI_SINH_VIEN.pdf`.

## Nộp bài kèm video OBS

Mỗi bài cần một video quay màn hình 3–7 phút (có hình thí sinh) giải thích HTML → CSS → JavaScript → demo, tải YouTube ở chế độ **Unlisted**, tên file `CSE_TLU_MaSV_HoTen_BaiN.mp4`.

## Tác giả & Liên hệ (Author & Contact)

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **Môn học:** CSE122 — Lập trình Web, Học kỳ I 2025–2026 (Trường Đại học Thủy lợi — TLU)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133

## Giấy phép ảnh

Ảnh minh hoạ lấy từ bộ tư liệu bài giảng (`Anh/BaiXX/`) và Wikimedia Commons theo giấy phép CC BY / CC BY-SA / Public domain, lưu trong `exNN/images/` của từng bài.
