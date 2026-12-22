# Bài 27 — Trang sản phẩm du lịch với Card, Dialog & Accordion

Chương 4 — Bootstrap 6. Trang "Danh lam thắng cảnh": lưới card mở **Dialog** (thay modal v5) và **Accordion dựng bằng `<details>`**.

## Mục tiêu

- Nút đỏ trong card mở `<dialog class="dialog">` bằng `data-bs-toggle="dialog"` — v6 bỏ hẳn `.modal`.
- Dialog tự điền tiêu đề/nội dung từ thuộc tính `data-title` / `data-info` của nút bấm, xử lý bằng một đoạn `<script type="module">` inline.
- Accordion dùng cặp `<details class="accordion-item" name="ac">`: cùng `name` nên mở mục này tự đóng mục kia, **không cần JavaScript**.
- Card cao đều nhờ `h-100`, nút ép xuống đáy bằng `mt-auto`.

## Cấu trúc thư mục

```
ex27/
├── index.html      # 3 card + accordion <details> + dialog #md + script module inline
├── css/style.css   # chiều cao ảnh card
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── js/script.js    # (tồn dư từ bản v5, index.html KHÔNG nạp)
```

## Cách chạy

Trang **nạp Bootstrap 6 từ CDN** nên cần Internet. Mở bằng `npx serve` (vào `ex27/`), **Live Server**, hoặc double-click `ex27/index.html`. Bấm nút "Chi tiết" để mở dialog; bấm tiêu đề accordion để đóng/mở.

## Các khối trên trang

| Khối | Selector / class v6 |
| --- | --- |
| Tiêu đề | `h2 text-center fg-danger` |
| Lưới | `row g-7` > cột `sm:col-6 lg:col-4` |
| Card | `card h-100 shadow-sm`, `card-img-top`, `card-title`, `card-text fg-3` |
| Nút mở | `btn-solid theme-danger mt-auto w-100` + `data-bs-toggle="dialog" data-bs-target="#md"` (`data-title`, `data-info`) |
| Accordion | `div.accordion theme-primary mt-7 shadow-sm #ac` > `<details class="accordion-item" name="ac">`, `summary.accordion-header` + `svg.accordion-icon`, `div.accordion-body` |
| Dialog | `<dialog class="dialog" id="md">` > `dialog-header` (`dialog-title #mdTitle` + `btn-close`), `dialog-body #mdBody`, `dialog-footer` (`btn-solid theme-secondary`) |

## Kỹ thuật Bootstrap 6 đáng chú ý

- **Dialog gốc** thay modal: `data-bs-toggle="dialog"` / `data-bs-dismiss="dialog"` và sự kiện `show.bs.dialog` (không còn `.modal`/`.modal-dialog`).
- **Accordion bằng `<details>`**: class `accordion-item` gắn thẳng lên `<details>` với `name="ac"`; trình duyệt tự loại trừ nên không cần JS.
- Nút `btn-solid theme-danger` — bỏ `.btn` và `.btn-danger` của v5.
- `fg-3` thay `.text-muted`; lưới dùng tiền tố breakpoint `sm:col-6 lg:col-4`.
- Đoạn `<script type="module">` inline đọc `event.relatedTarget.dataset.title/info` để đổ vào `#mdTitle`/`#mdBody`.
- Thang spacing v6: `g-7`, `mt-7`.

## Đối chiếu yêu cầu đề bài

- [x] Nền `body.bg-1`, nội dung trong `.container`, tiêu đề `.fg-danger`.
- [x] Ba card Sơn Đoòng / Cửu Long / Phong Nha, mỗi card `sm:col-6 lg:col-4`, `h-100`.
- [x] Ảnh `card-img-top` cao 175px (`object-fit: cover` trong style.css), đủ `alt` + `width`/`height`.
- [x] Nút "Chi tiết" mở dialog và mang `data-title` + `data-info`.
- [x] Accordion 2 mục "Kinh nghiệm du lịch" (mặc định `open`) + "Chi phí dự kiến", cùng `name="ac"`.
- [x] Dialog có header/body/footer và nút Đóng `data-bs-dismiss="dialog"`.
- [x] JS chỉ là module inline — không có `bootstrap` toàn cục.

## Ghi chú

- Tệp `js/script.js` còn sót là bản dựng modal kiểu v5; `index.html` KHÔNG tham chiếu nó, logic dialog nằm ở script module inline.
- Cần bundle `type="module"` để dialog mở/đóng được; thiếu thì nút "Chi tiết" không có tác dụng.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi
- **Email:** axyz25242@gmail.com
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex27/
