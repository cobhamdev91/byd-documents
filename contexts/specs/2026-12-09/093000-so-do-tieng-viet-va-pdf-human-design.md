# Thiết kế Bộ Sơ đồ Tiếng Việt và Quy trình Đóng gói PDF Sổ tay Gán nhãn BYD

## Mục tiêu, Phạm vi và Yêu cầu cốt lõi

Nâng cấp lớp tài liệu dành cho người làm gán nhãn (`guides/` và `versions/haiwai-v1.2/qa.md`) thành bộ ấn phẩm PDF đọc và in ấn chuyên nghiệp, đồng bộ hoàn toàn tiếng Việt ở các sơ đồ nguyên lý mà vẫn giữ Markdown làm nguồn gốc duy nhất.

- **Mục tiêu:**
  - Thay thế toàn bộ sơ đồ nét vẽ mờ, dính chữ Trung hoặc watermark trong `guides/` và bổ sung hình minh họa cho các mục đang trống ảnh bằng **18 sơ đồ vector SVG tiếng Việt nét mảnh** (lưu tại `assets/diagrams-vi/`), xuất kèm bản **PNG độ phân giải 2x** để xem trực tiếp trên IDE không có trình xem SVG.
  - Xây dựng bộ script build tự động (`Markdown → HTML/CSS in ấn → Headless Chrome → PDF`) chạy cục bộ 100% offline, tạo ra **2 file PDF thành phẩm** trong thư mục `dist/` để đào tạo, tra cứu trên màn hình và in giấy A4.
  - Đồng bộ nhẹ vài chi tiết kỹ thuật quan trọng từ bản đối chiếu (KPI `99.5% / 98%`, bảng mã remap `101–106`, ngoại lệ `> 7 m` của 2 vạch ngựa vằn) vào `guides/` để người đọc PDF không bị thiếu so với kho tri thức RAG.
- **Ngoài phạm vi (Non-goals):**
  - Không thay đổi bất kỳ file nào trong `contexts/general/` (lớp WorkflowHub RAG/KG).
  - Không chỉnh sửa nội dung nguyên bản trong `versions/` hay ghi đè ảnh gốc trong `assets/{haiwai-v1.2,300-10,sop}/`.
  - Không vẽ lại bằng vector các ảnh chụp BEV / ảnh camera 2D thực tế (giữ nguyên ảnh thực tế để người gán nhãn thấy point cloud và vệt sơn thật; chỉ chuẩn hóa chú thích tiếng Việt dưới ảnh nếu ảnh có chữ Trung).
  - Không tạo PDF toàn văn cho `versions/haiwai-v1.2/full-spec.md` và `versions/300-10-v3.2.1/full-spec.md` ở đợt này (nhưng thiết kế script build theo dạng cấu hình danh sách ấn phẩm để dễ mở rộng sau này).
- **Điều cần tránh (Anti-goals):**
  - Không dùng quy trình dàn trang thủ công (Word/Canva) gây lệch phiên bản khi BYD cập nhật `V1.3`.
  - Không để ảnh BEV, sơ đồ hoặc hàng bảng bị cắt đôi giữa hai trang PDF.
  - Không để lỗi font tiếng Việt hoặc ô vuông ở các thuật ngữ chữ Hán song ngữ (`潮汐车道`, `咬合连接`, `平路沿`).
  - Không kéo theo thư viện nặng hoặc phụ thuộc mạng internet khi build PDF.

## Ràng buộc kỹ thuật, Git và Môi trường

- **Công cụ có sẵn trên máy:** `Node.js v24.22.3`, `Python 3.14.8` (có `PIL`, `bs4`), `Google Chrome 158` (`/usr/bin/google-chrome`), bộ font hệ thống `Noto Sans` (hỗ trợ đầy đủ tiếng Việt), `Noto Sans CJK SC` (hỗ trợ đầy đủ chữ Hán giản thể) và `Noto Sans Mono`.
- **Chính sách `.gitignore` (đã chốt theo Lựa chọn A):**
  - Bổ sung ngoại lệ `!assets/diagrams-vi/*.svg` vào `.gitignore` để **track toàn bộ 18 file mã nguồn `.svg` trên git** (~5 KB/file, dễ diff và tái tạo lại trên mọi máy).
  - Giữ nguyên rule ignore cho `*.png` và `*.pdf` (cũng như toàn bộ ảnh gốc trong `assets/{haiwai-v1.2,300-10,sop}/` và thư mục thành phẩm `dist/`). Khi clone sang máy mới, chỉ cần chạy `node scripts/render-diagrams.mjs && node scripts/build-pdfs.mjs` để tái tạo đầy đủ ảnh PNG 2x và 2 file PDF.
- **Khả năng xem trên IDE vs xuất PDF:** IDE không có trình xem `.svg`, do đó mọi sơ đồ trong `assets/diagrams-vi/` có cặp song sinh `<ten>.svg` (nguồn vector, lưu git) + `<ten>.png` (xuất 2x bằng Chrome headless, dùng cục bộ). Các file trong `guides/*.md` nhúng đường dẫn `<ten>.png` để xem trực tiếp trong IDE, còn `scripts/build-pdfs.mjs` tự động ưu tiên nhúng trực tiếp nguồn `<ten>.svg` cùng tên khi build HTML→PDF để giữ nét vector sắc nét vô cực khi phóng to/in.

## Các phương án đã cân nhắc và Lựa chọn đã chốt

- **Phương án 1 (Đã chọn):** Hoàn thiện đồng bộ 18 sơ đồ tiếng Việt nét mảnh cho toàn bộ `guides/` + viết script build tự động xuất **2 file PDF thực hành**: `dist/BYD-So-tay-Gan-nhan-V1.2.pdf` và `dist/BYD-To-tra-nhanh-Phim-tat-va-Thuoc-tinh.pdf`. Đánh đổi: chưa xuất PDF cho 2 bản toàn văn `versions/`.
- **Phương án 2 (Không chọn đợt này):** Toàn bộ Phương án 1 cộng thêm 2 file PDF toàn văn cho `versions/haiwai-v1.2/` và `versions/300-10-v3.2.1/`. Đánh đổi: khối lượng kiểm tra ngắt trang lớn hơn nhiều với 350+ ảnh gốc, vượt nhu cầu dùng hằng ngày của nhân sự gán nhãn.
- **Phương án 3 (Không chọn):** Chỉ làm 9 sơ đồ cho `01-lane.md` và xuất thử 1 chương PDF trước. Đánh đổi: thêm một vòng duyệt trung gian trong khi phong cách nét mảnh đã được duyệt qua 3 sơ đồ mẫu.

## Quy chuẩn đồ họa cho Bộ 18 Sơ đồ Tiếng Việt (`assets/diagrams-vi/`)

Mọi sơ đồ tuân theo cùng một hệ thiết kế kỹ thuật nét mảnh (CAD-style) đã duyệt:
- **Font:** `'Noto Sans', 'Liberation Sans', sans-serif`, tiêu đề `16px bold #0F172A`, phụ đề `12px #475569`, nhãn chú thích `11–12.5px`, nền thẻ trắng `#FFFFFF` viền `#E2E8F0`, mặt đường `#F1F5F9`.
- **Độ dày nét mảnh chuẩn:** `Roadedge` đỏ `#DC2626` (`1.9–2.0 px`), `Lane` cơ giới xanh lá `#16A34A` (`2.0–2.1 px`), `Lane` đặc biệt / vịnh buýt / nhánh rẽ xanh dương `#0284C7` (`2.0–2.1 px`), `Lane` xe phi cơ giới tím `#7C3AED` (`1.9 px`), `Border` đen/xám đậm `#0F172A` / `#1E293B` (`1.5–2.0 px` liền hoặc đứt), `Stopline` cam đậm `#D97706` (`2.2 px`), `Goodpolygon` xanh dương nét đứt `#2563EB` (`1.8 px`), điểm ngắt & snap topo chấm tròn cam `#EA580C` (`r = 3.8–4.2`, viền trắng `1.5 px`), đường kích thước `1.1 px`.
- **Danh mục đúng 18 sơ đồ (đã tách gọn các sơ đồ đa chủ đề nằm xa nhau — *quyết định kỹ thuật của agent*):**
  - **`guides/00-phim-tat-va-thao-tac-web.md` (1 sơ đồ):**
    1. `sop-workflow-11-steps.svg` — Quy trình tác nghiệp 11 bước chuẩn *(thay thế trực tiếp khối ` ```mermaid ` trong `guides/00` bằng ảnh `.png`, giữ nguyên khối Mermaid gốc trong `versions/haiwai-v1.2/sop-nen-tang.md` — quyết định kỹ thuật của agent)*.
  - **`guides/01-lane.md` (9 sơ đồ):**
    2. `lane-topo-1-to-n-emergency.svg` — Kết nối topo `1 → N` và quy tắc cấm nối làn khẩn cấp *(thay `p30_01_xref268.png`)*.
    3. `lane-width-expand-6m.svg` — Mở rộng bề rộng làn `≥ 6 m` tách đều `~3 m`/làn vs `< 6 m` nối `1-1` *(thay `p30_02_xref271.png`)*.
    4. `lane-lineless-n-to-n.svg` — Vùng không vạch `N → N` cùng thuộc tính (liên tục) vs đổi thuộc tính (ngắt đoạn ưu tiên làn đặc biệt) *(thay `p31_02_xref277.png`)*.
    5. `lane-lineless-n-to-m.svg` — Vùng không vạch `N → M` phía gán nhãn nối đủ cặp giao cắt (`Làn khu vực không vạch`) *(thay `p32_01_xref281.png`)*.
    6. `lane-uturn-rules.svg` — Làn quay đầu chuyên biệt & quy tắc cấm xung đột luật giao thông (vạch liền đơn/kép cấm quay; liền–đứt chỉ quay từ phía đứt) *(bổ sung Mục `4.1`)*.
    7. `lane-bus-bay-nonmotor.svg` — Vịnh dừng xe buýt ngoài làn phi cơ giới: nét đứt nối vào vịnh vs nét liền không vào *(đã vẽ xong, bổ sung Mục `4.2`)*.
    8. `lane-parking-split-ge6m.svg` — Đường không vạch có chỗ đỗ xe `W ≥ 6 m`: đặt `Lane` giữa phần lưu thông, hết chỗ đỗ tách topo `1 → 2` *(đã vẽ xong, thay `p65_01_xref453.png`)*.
    9. `lane-roundabout-right-turn.svg` — Nhánh rẽ phải vòng xuyến `< 4 m` gộp 1 tâm làn giữa vs `> 4 m` tách 2 tâm làn liên tục *(đã vẽ xong, bổ sung Mục `4.4`)*.
    10. `lane-lowgrade-and-construction.svg` — Đường cấp thấp (`< 60 m` vs `> 60 m` tách `1 ↔ 2`, nhánh không topo) và Thi công chắn 1 phần làn (vạch đứt chuyển làn vs vạch liền cụt đầu) *(bổ sung Mục `4.6` & `4.7`)*.
  - **`guides/02-border.md` (4 sơ đồ):**
    11. `border-zigzag-markings.svg` — Sơ đồ gọn cách vẽ 2 đường thẳng dọc biên cho vạch giảm tốc zíc-zắc nước ngoài *(thay `p10_01_xref146.png` tại Mục `2`, kích thước gọn hợp ô bảng)*.
    12. `border-double-sync-and-single-merge.svg` — Ngắt đoạn đồng bộ vạch kép tại cùng mặt cắt ngang & Nối vạch đơn ↔ vạch kép vào vạch góc lệch nhỏ hơn (vạch còn lại để hở) *(thay `p36_01_xref298.png` và `p38_01_xref314.png` tại Mục `3.2–3.3`)*.
    13. `border-split-gap-and-4line-uturn.svg` — Giao cắt `1 ↔ nhiều` (nối liền 3 đường chung 1 điểm vs có khe hở vẽ rời) & Kịch bản 4 vạch chữ U bỏ cung tròn ngoài *(thay `p40_02_xref328.png` và bổ sung Mục `3.4–3.5`)*.
    14. `border-brazil-moto-lane.svg` — Tách riêng vạch xanh dương / vạch trắng và ngắt đoạn đơn ↔ kép tại đầu/cuối làn xe máy Brazil *(thay `p79_01_xref511.png` tại Mục `4`)*.
  - **`guides/03-roadedge.md` (1 sơ đồ):**
    15. `roadedge-snap-vs-40cm-gap.svg` — Phân biệt khi nào `snap` nối liền (`Flat_curb ↔ Height-varying curb` cùng chiều) vs khi nào ngắt đôi khe hở `≤ 40 cm` (biên ngã rẽ nằm giữa 2 mép đường ngược chiều) *(bổ sung Mục `3.10` & đối chiếu Q&A #6)*.
  - **`guides/04-stopline.md` (2 sơ đồ):**
    16. `stopline-horizontal-slant-step.svg` — Vạch dừng ngang, vạch dừng nghiêng (1 đoạn 2 điểm) vs vạch dừng dạng bậc thang (tách mỗi nhóm 1 vạch riêng) *(thay `p46_02_xref363.png` và `p46_03_xref364.png` tại Mục `3.2–3.3`)*.
    17. `stopline-double-and-junction.svg` — Quan hệ Vạch dừng kép + Khu chờ xe phi cơ giới + `Lane` dừng tại `Stopline` ô tô + cạnh Mặt nút giao sát sau `Stopline` *(bổ sung Mục `4`, giữ ảnh BEV thật `p47_02_xref370.png` ở Mục `3.5`)*.
  - **`guides/06-goodpolygon-va-kiem-duyet.md` (1 sơ đồ):**
    18. `goodpolygon-margins.svg` — Quy tắc vẽ `Goodpolygon` ngược chiều kim đồng hồ: hai đầu cắt `Border`/`Roadedge`/`Lane` nhưng không cắt `RoadMarker`, cạnh song song ra ngoài `Border` `1/4` bề rộng làn, ra ngoài `Roadedge` `1/2` bề rộng làn, sát ngoài `RoadMarker` *(bổ sung Mục `3`)*.

## Kiến trúc Pipeline đóng gói PDF (`scripts/`)

Xây dựng bộ script nhẹ bằng **Node.js thuần (zero npm dependencies)** kết hợp **Google Chrome Headless**:

- **`scripts/render-diagrams.mjs`:** Quét toàn bộ `assets/diagrams-vi/*.svg`, đọc đúng kích thước `width`/`height` từ thuộc tính `viewBox` của mỗi SVG và xuất bản `<ten>.png` độ phân giải 2x (`--force-device-scale-factor=2`) qua `google-chrome --headless --screenshot`.
- **`scripts/build-pdfs.mjs`:** Đọc danh sách nguồn Markdown theo cấu hình từng ấn phẩm, chuyển đổi sang file HTML in ấn tự chứa và gọi `google-chrome --headless --print-to-pdf` để xuất 2 file PDF vào `dist/`:
  - **Ấn phẩm 1 — `dist/BYD-So-tay-Gan-nhan-V1.2.pdf` (Khổ A4 dọc):**
    - Trang bìa (tên ấn phẩm, phiên bản `Nước ngoài V1.2 + SOP Web 2026-12-02`, ngày xuất bản, phạm vi áp dụng).
    - Mục lục bấm nhảy tới từng chương/mục (đồng thời sinh PDF Outline Bookmarks chuẩn từ cấu trúc `h1`/`h2`).
    - Thứ tự nội dung khớp số chương hiện có: `guides/00` → `guides/01`..`07` → `guides/thuat-ngu/{lan-thuy-trieu,quan-he-topo,entrance-confusion}.md` → `versions/haiwai-v1.2/qa.md`.
  - **Ấn phẩm 2 — `dist/BYD-To-tra-nhanh-Phim-tat-va-Thuoc-tinh.pdf` (Khổ A4 dọc mật độ nén, tối ưu in 2–4 mặt dán bàn):**
    - Trích lọc phần cốt lõi từ `guides/00-phim-tat-va-thao-tac-web.md` (Mục 1–2: thiết lập `F3`/`R`, bảng phím tắt, và Mục 5 mẹo nhanh) cộng toàn bộ `guides/07-bang-thuoc-tinh-nhanh.md`.
- **Xử lý chuyển đổi Markdown → HTML in ấn:**
  - Tự động lọc bỏ dòng điều hướng web (`> **Quay lại:** ...`) và gạch ngang thừa sát đầu chương.
  - Tự động viết lại mọi liên kết nội bộ giữa các file `.md` thành anchor `#ch-...` bấm nhảy trực tiếp trong cùng PDF.
  - Khi gặp ảnh trỏ tới `assets/diagrams-vi/<ten>.png` mà tồn tại `assets/diagrams-vi/<ten>.svg`, bản HTML xuất PDF ưu tiên nhúng trực tiếp `<ten>.svg` để giữ nét vector sắc nét khi phóng to/in; ảnh BEV thực tế trong `assets/{haiwai-v1.2,sop,300-10}/` giữ nguyên nguyên bản kèm khung viền tinh gọn và chú thích tiếng Việt phía dưới.
  - Tự động chuyển công thức toán inline (`$N = \lfloor W/3 \rfloor$`, `$N, M \ge 2$`) thành ký hiệu toán học chuẩn HTML/Unicode rõ đẹp.
  - Định dạng CSS `@page` khổ A4 (lề cân đối cho cả xem màn hình lẫn đóng gáy/in giấy), header/footer chạy tên ấn phẩm & số trang (`Trang X / Y`), `break-before: page` cho mỗi chương lớn, `break-inside: avoid` cho hình ảnh, hộp cảnh báo và hàng bảng (`tr`), bố cục 2 cột gọn cho cặp ảnh Đúng/Sai đứng liền nhau.

## Phần dành cho khâu triển khai và kiểm chứng

Khâu triển khai sẽ quyết định và tinh chỉnh:
- Chi tiết tọa độ hình học cụ thể bên trong 15 sơ đồ SVG còn lại, kèm kiểm tra bằng mắt trên ảnh PNG kết xuất để bảo đảm không tràn chữ hay chồng nhãn.
- Tinh chỉnh khoảng cách CSS in ấn (`font-size`, padding bảng, chiều cao ảnh tối đa trên 1 trang A4) và kiểm tra trực quan các trang PDF xuất ra (xác nhận không có trang trống thừa, bảng/ảnh không vỡ khung, PDF outline bookmarks và link nhảy mục hoạt động đúng).
- Cập nhật mục chú thích tiếng Việt dưới ảnh thực tế có chữ Trung (như `p64_02_xref449.png`) và bổ sung 3 điểm kỹ thuật nhỏ vào `guides/` (`KPI 99.5%/98%`, bảng mã `101–106`, ngoại lệ `> 7 m`).
