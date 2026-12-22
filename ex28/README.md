# Bài 28 — Trình chiếu ảnh Carousel & Tabs

Chương 4 — Bootstrap 6. Trang "Khám phá điểm đến": băng ảnh dựng trên **scroll-snap** (`carousel-overlay`) kèm **Nav Pills/Tabs** chuyển nội dung.

## Mục tiêu

- Carousel tự chạy bằng `data-bs-autoplay="true"` (thay `data-bs-ride` của v5), điều khiển phủ trên ảnh qua `carousel-overlay-controls`.
- Chú thích ảnh KHÔNG dùng `.carousel-caption` nữa mà tự overlay bằng `position-absolute` + nền mờ.
- Tab dùng `nav-pills` với `data-bs-toggle="tab"` (v6 gộp chung pills và tabs một cơ chế).
- Bỏ `.fade`: tab-pane chỉ cần `show active`, v6 tự mờ dần.

## Cấu trúc thư mục

```
ex28/
├── index.html      # carousel 3 slide + 3 tab
├── css/style.css   # container 900px, ảnh carousel 360px
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── 6-phong-nha.jpg   # có trong thư mục, bản này chưa dùng tới
```

## Cách chạy

Trang **nạp Bootstrap 6 từ CDN** nên cần Internet. Mở bằng `npx serve` (vào `ex28/`), **Live Server**, hoặc double-click `ex28/index.html`. Slide tự đổi; bấm mũi tên hoặc chấm chỉ số, rồi thử chuyển tab Giới thiệu / Lịch trình / Chi phí.

## Các khối trên trang

| Khối | Selector / class v6 |
| --- | --- |
| Carousel | `#trinh carousel carousel-overlay slide rounded overflow-hidden shadow` + `data-bs-autoplay="true"` |
| Slide | `carousel-item position-relative` (item đầu `.active`), `img.d-block.w-100` |
| Chú thích | `position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3` |
| Điều khiển | `carousel-overlay-controls` > `btn-icon btn-subtle theme-secondary` (`data-bs-slide="prev|next"`) + `carousel-indicators` |
| Pills | `nav nav-pills` bọc trong `d-flex justify-content-center mt-9`, `button.nav-link` `data-bs-toggle="tab"` |
| Nội dung | `tab-content bg-body border p-7 mt-5 rounded shadow-sm` > `tab-pane` (`#t1` có `show active`) |

## Kỹ thuật Bootstrap 6 đáng chú ý

- `data-bs-autoplay="true"` thay `data-bs-ride`/`data-bs-interval`; lớp mới `carousel-overlay` + `carousel-overlay-controls`.
- Overlay chú thích tự dựng (đã bỏ `.carousel-caption`): `bottom-0 start-50 translate-middle-x` kết hợp `bg-black bg-opacity-50` và `mb-12`.
- `nav-pills` ở v6 là inline-flex nên phải bọc `d-flex justify-content-center` để canh giữa.
- `data-bs-toggle="tab"` dùng cho cả pills lẫn tabs; tab-pane **không còn `.fade`**.
- Nút điều khiển là `btn-icon btn-subtle theme-secondary`; icon `carousel-icon-prev/next` + `visually-hidden`.
- `fg-primary`, `fg-white` thay `.text-primary`/`.text-white`.
- Thang spacing v6: `mt-9`, `p-7`, `px-7`, `py-3`, `mb-12`, `mb-5`.

## Đối chiếu yêu cầu đề bài

- [x] Nền `body.bg-1`; `.container` giới hạn `max-width: 900px` (style.css); `h1` `.fg-primary`.
- [x] Carousel 3 slide Hạ Long / Sơn Đoòng / Bản Giốc, ảnh cao 360px `object-fit: cover`.
- [x] Chú thích overlay phủ đáy ảnh, có `h5` + `p.mb-0`.
- [x] Đủ nút lùi/tiến + 3 chấm chỉ số (`data-bs-slide-to="0|1|2"`, nút đầu active).
- [x] Nav Pills 3 tab Giới thiệu / Lịch trình / Chi phí nối `tab-pane`.
- [x] Nội dung tab đặt trong `tab-content` có `bg-body border p-7 rounded shadow-sm`.

## Ghi chú

- Carousel và tab đều thuộc `bootstrap.bundle.min.js` (module); thiếu script thì slide đứng yên và tab không chuyển.
- `css/style.css` đặt SAU bootstrap.min.css nên `.container { max-width: 900px }` thắng mà không cần `!important`.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi
- **Email:** axyz25242@gmail.com
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex28/
