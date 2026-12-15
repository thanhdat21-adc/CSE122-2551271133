# Bài 28 — Carousel và Tabs (nav-pills)

Chương 4 — Bootstrap 5. Trang "Khám phá điểm đến": băng ảnh tự chạy kèm ba tab nội dung chuyển bằng `nav-pills`.

## Mục tiêu

- `carousel carousel-fade` tự động chuyển với `data-bs-ride` và `data-bs-interval`.
- Caption đặt giữa bằng `carousel-caption` kết hợp CSS tự viết.
- Tab dùng `nav-pills` + `data-bs-toggle="pill"` nối `tab-pane`.

## Cấu trúc thư mục

```
ex28/
├── index.html      # carousel 3 slide + 3 pill tab
├── css/style.css   # cao slide, panel caption, màu pill
└── images/         # 1-vinh-ha-long.jpg, 2-son-doong.jpg, 3-thac-ban-gioc.jpg, 6-phong-nha.jpg
```

## Cài đặt & chạy

Cần Internet cho CDN Bootstrap 5.3.3. Mở `ex28/index.html`; slide đổi mỗi 3 giây, bấm mũi trái/phải hoặc chấm chỉ số; chuyển tab "Giới thiệu / Lịch trình / Chi phí".

## id liên kết

`#destinationCarousel` (băng slide) ↔ `data-bs-slide-to` / `data-bs-target` của 3 chấm chỉ số và 2 nút điều hướng; `#intro-tab`, `#itinerary-tab`, `#cost-tab` là thẻ `<a data-bs-toggle="pill">` trỏ tới `#intro-pane`, `#itinerary-pane`, `#cost-pane` qua `href` + `aria-controls`.

## Component Bootstrap

`carousel slide carousel-fade` + `data-bs-ride` + `data-bs-interval="3000"` đặt trên băng slide, `carousel-indicators`, `carousel-item`, `carousel-caption`, `carousel-control-prev/next`, `visually-hidden`, `nav nav-pills`, `tab-content` / `tab-pane fade show active`, `row g-4 align-items-center`, `col-md-4` / `col-md-8`, `display-6`.

## CSS tự viết

```css
.slide-image { display: block; width: 100%; height: 340px; object-fit: cover; }
.carousel-caption { left: 50%; right: auto; transform: translateX(-50%);
                    width: max-content; background: rgba(0,0,0,.5); }
.tab-card { background: #fff; border: 1px solid #dee2e6; border-radius: 1rem; }
.nav-pills { justify-content: center; gap: .5rem; }
```

Các utility `rounded-4`, `overflow-hidden`, `shadow`, `d-block w-100`, `bg-white border p-4` được chuyển vào CSS riêng để `index.html` gọn dưới 4.900 ký tự.

## Nội dung mẫu

- Slide: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc — kèm caption "Di sản thiên nhiên thế giới"…
- Tab "Chi phí": "Giá tour trọn gói: 4.200.000đ/khách (nhóm từ 10 người)".
- Tab "Lịch trình": "Ngày 1: Hà Nội – Vịnh Hạ Long…".

## Đối chiếu yêu cầu đề bài

- [x] Carousel có chỉ số, điều hướng và caption.
- [x] Tabs đổi nội dung không tải lại trang.
- [x] Ảnh cùng chiều cao nhờ `object-fit`.
- [x] CSS riêng, không inline style.

## Ghi chú

- `#tourTabsContent` đã bỏ vì không chỗ nào tham chiếu.
- Carousel và pill đều thuộc `bootstrap.bundle.min.js`; thiếu script thì slide đứng yên và tab không chuyển.
