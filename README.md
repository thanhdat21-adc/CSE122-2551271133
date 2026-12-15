# cse122-2551271133 — Bài tập CSE122 (HTML5, CSS3, JavaScript & Bootstrap 5)

Bộ bài tập thực hành môn **Lập trình Web (CSE122)** — Trường Đại học Thủy lợi, học kỳ I 2025–2026. 30 bài / 4 chương, viết bằng HTML5 ngữ nghĩa, CSS tách riêng trong `css/style.css`, JavaScript trong `js/script.js`, Responsive và Dark Mode. Mỗi bài từ 12 đến 30 có thêm `README.md` riêng.

## Tác giả & Liên hệ (Author & Contact)

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo (GitHub Pages):** https://thanhdat21-adc.github.io/CSE122-2551271133/

## Cài đặt & Chạy thử (Installation & Usage)

```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133 && npx serve .      # mở http://localhost:3000/ex12/
```

Ba cách chạy: nháy đúp `exNN/index.html`; hoặc VS Code → chuột phải → **Open with Live Server**; hoặc `npx serve .`. Không có bước build. Bài 1–24 chạy offline; bài 25–30 nạp Bootstrap 5.3.3 qua CDN nên cần Internet.

Bật GitHub Pages: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save**.

## Cấu trúc thư mục

```text
CSE122-2551271133/
├── ex01/ … ex30/   index.html + css/style.css (+ js/script.js, images/, README.md theo bài)
├── docs/screenshots/   ảnh chụp kết quả bài 7 và bài 12–30
├── .gitignore
└── README.md
```

## Ảnh chụp giao diện (Screenshots)

**Chương 2 — JavaScript**

![ex12](docs/screenshots/ex12-calendar.png) ![ex13](docs/screenshots/ex13-digital-clock.png) ![ex14](docs/screenshots/ex14-wonders.png) ![ex15](docs/screenshots/ex15-calculator.png) ![ex16](docs/screenshots/ex16-todo-list.png) ![ex17](docs/screenshots/ex17-form-validation.png)

**Chương 3 — CSS3 nâng cao**

![ex18](docs/screenshots/ex18-drop-cap.png) ![ex19](docs/screenshots/ex19-float-article.png) ![ex20](docs/screenshots/ex20-css3-filters.png) ![ex21](docs/screenshots/ex21-four-region-layout.png) ![ex22](docs/screenshots/ex22-dark-theme.png) ![ex23](docs/screenshots/ex23-hover-gallery.png) ![ex24](docs/screenshots/ex24-pricing-cards.png)

**Chương 4 — Bootstrap 5**

![ex25](docs/screenshots/ex25-bootstrap-travel.png) ![ex26](docs/screenshots/ex26-bootstrap-form.png) ![ex27](docs/screenshots/ex27-cards-modals-accordion.png) ![ex28](docs/screenshots/ex28-carousel-tabs.png) ![ex29](docs/screenshots/ex29-student-table.png) ![ex30](docs/screenshots/ex30-dashboard.png)

## Danh sách bài tập

Demo trực tuyến từng bài: `https://thanhdat21-adc.github.io/CSE122-2551271133/exNN/`

| Bài | Chủ đề | Bài | Chủ đề |
|---|---|---|---|
| [ex01](ex01/) | Trang thơ "Bốn mùa" | [ex16](ex16/) | Danh sách việc cần làm |
| [ex02](ex02/) | Quảng cáo tour Trung Hoa | [ex17](ex17/) | Kiểm tra biểu mẫu bằng JS |
| [ex03](ex03/) | Di sản Vịnh Hạ Long | [ex18](ex18/) | Bài "Bông điên điển" |
| [ex04](ex04/) | Thành phố Đà Nẵng | [ex19](ex19/) | Trang địa danh Mũi Né |
| [ex05](ex05/) | Công ty Hoa tươi Nhân Ái | [ex20](ex20/) | 13 hiệu ứng ảnh CSS3/SVG |
| [ex06](ex06/) | Các món ngon Hà Nội | [ex21](ex21/) | Cổng thông tin 4 vùng |
| [ex07](ex07/) | Khuyến mãi Double Rich | [ex22](ex22/) | Chế độ Sáng / Tối |
| [ex08](ex08/) | Trang tin "Ai? Cái gì? Ở đâu?" | [ex23](ex23/) | Thư viện ảnh hover |
| [ex09](ex09/) | Hồ sơ cá nhân (CV Online) | [ex24](ex24/) | Bảng giá khoá học |
| [ex10](ex10/) | Trang liên hệ (Form HTML) | [ex25](ex25/) | Landing du lịch Bootstrap |
| [ex11](ex11/) | Thư viện ảnh Việt Nam | [ex26](ex26/) | Form đăng ký CLB |
| [ex12](ex12/) | In lịch theo Ngày – Tháng – Năm | [ex27](ex27/) | Card – Modal – Accordion |
| [ex13](ex13/) | Đồng hồ số bằng ảnh GIF | [ex28](ex28/) | Carousel & Tabs |
| [ex14](ex14/) | 6 kỳ quan thiên nhiên Việt Nam | [ex29](ex29/) | Bảng điểm sinh viên |
| [ex15](ex15/) | Máy tính bỏ túi | [ex30](ex30/) | Dashboard lớp học phần |

## Quy ước kỹ thuật

- **Ngữ nghĩa**: `header`/`nav`/`main`/`section`/`article`/`aside`/`figure`/`footer`; không dàn trang bằng `<table>`.
- **Tách tệp**: không `<style>` khối, không inline style; tên lớp tiếng Anh kebab-case.
- **CSS3**: Grid/Flex, custom properties, `@media` responsive + `prefers-color-scheme: dark`.
- **JavaScript**: `'use strict'`, `textContent` (không `innerHTML`, không `eval`), `submit` + `preventDefault()`.
- Màu sắc, cỡ chữ và bố cục lấy theo bảng "Gợi ý giải" và hình minh hoạ trong `DE_BAI_SINH_VIEN.pdf`.

## Nộp bài kèm video OBS

Mỗi bài một video 3–7 phút giải thích HTML → CSS → JavaScript → demo, đăng YouTube chế độ **Unlisted**, tên file `CSE_TLU_2551271133_VuThanhDat_BaiN.mp4`.
