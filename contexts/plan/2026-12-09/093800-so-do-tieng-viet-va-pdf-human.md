# Kết quả Triển khai Bộ Sơ đồ Tiếng Việt và Đóng gói PDF Sổ tay Gán nhãn BYD

Thiết kế nguồn: `contexts/specs/2026-12-09/093000-so-do-tieng-viet-va-pdf-human-design.md`.

## Mục tiêu và Kiến trúc Đã Hoàn thành

Hoàn tất chuẩn hóa toàn bộ sơ đồ nguyên lý tiếng Việt nét mảnh cho bộ sổ tay `guides/` và xây dựng pipeline đóng gói PDF tự động 100% offline (Node.js 24 thuần + Headless Google Chrome 158 + Ghostscript tối ưu dung lượng) giữ Markdown làm nguồn gốc duy nhất, không chỉnh sửa `versions/` hay `contexts/general/`.

## Bản đồ File và Thành phẩm

- **Chính sách Git:** `.gitignore` bổ sung ngoại lệ `!assets/diagrams-vi/*.svg` (track 18 mã nguồn SVG nhẹ) và ignore `dist/` cùng `*.png`, `*.pdf`.
- **18 sơ đồ vector tiếng Việt (`assets/diagrams-vi/*.svg` + `*.png` 2x):**
  - `00-phim-tat`: `sop-workflow-11-steps.svg`.
  - `01-lane` (9): `lane-topo-1-to-n-emergency.svg`, `lane-width-expand-6m.svg`, `lane-lineless-n-to-n.svg`, `lane-lineless-n-to-m.svg`, `lane-uturn-rules.svg`, `lane-bus-bay-nonmotor.svg`, `lane-parking-split-ge6m.svg`, `lane-roundabout-right-turn.svg`, `lane-lowgrade-and-construction.svg`.
  - `02-border` (4): `border-zigzag-markings.svg`, `border-double-sync-and-single-merge.svg`, `border-split-gap-and-4line-uturn.svg`, `border-brazil-moto-lane.svg`.
  - `03-roadedge` (1): `roadedge-snap-vs-40cm-gap.svg`.
  - `04-stopline` (2): `stopline-horizontal-slant-step.svg`, `stopline-double-and-junction.svg`.
  - `06-goodpolygon` (1): `goodpolygon-margins.svg`.
- **Cập nhật sổ tay Human (`guides/{00,01,02,03,04,06,07}.md`):** Nhúng đủ 18 ảnh `.png` 2x xem trực tiếp trên IDE, dịch chú thích cho ảnh thực tế có chữ Trung, đồng bộ KPI `99.5% / 98%`, bảng mã remap `101–106` và ngoại lệ `> 7 m` của 2 vạch ngựa vằn.
- **Script build tự động (`scripts/`):**
  - `scripts/render-diagrams.mjs`: Kết xuất 2x PNG từ `assets/diagrams-vi/*.svg`.
  - `scripts/build-pdfs.mjs`: Biên dịch Markdown→HTML→PDF (nhúng trực tiếp `.svg` vector cho `assets/diagrams-vi/`, giữ PDF Outline Bookmarks, link nhảy chương nội bộ, tối ưu nén ảnh raster 180 DPI qua Ghostscript).
- **2 file PDF thành phẩm (`dist/`):**
  - `dist/BYD-So-tay-Gan-nhan-V1.2.pdf` (57 trang A4, 4.20 MB, bìa + mục lục 1 trang + 12 chương + PDF Bookmarks).
  - `dist/BYD-To-tra-nhanh-Phim-tat-va-Thuoc-tinh.pdf` (4 trang A4 = 2 tờ in hai mặt dán bàn, 0.65 MB).

## Quyết định Kỹ thuật Đã Chốt

- Lưu cặp `.svg` (track git, nhúng trực tiếp vào PDF để giữ độ nét vector) + `.png` 2x (ignore git, tái tạo bằng `node scripts/render-diagrams.mjs`, nhúng trong `guides/*.md` để xem được trên IDE không có trình xem SVG).
- Thay khối Mermaid trong `guides/00-phim-tat-va-thao-tac-web.md` bằng sơ đồ `sop-workflow-11-steps.png` (giữ nguyên khối Mermaid gốc trong `versions/haiwai-v1.2/sop-nen-tang.md`).
- Nén ảnh raster quá cỡ bằng Ghostscript (`180 DPI`) giảm dung lượng sổ tay từ `43.45 MB` xuống `4.20 MB` trong khi giữ nguyên 100% vector SVG, chữ tìm kiếm được và PDF Outline Bookmarks.
