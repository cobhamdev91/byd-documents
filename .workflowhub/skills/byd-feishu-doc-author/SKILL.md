---
name: BYD Feishu Doc Crawl & Authoring
description: "Quy trình end-to-end thu thập (crawl) tài liệu mới từ Feishu Wiki (海外标注规范 / 海外案例补充) hoặc PDF/DOCX/ảnh Q&A, đối chiếu Delta so với bản nền V1.4 & bản gần nhất, vẽ sơ đồ SVG tiếng Việt, đồng bộ 2 lớp guides/ + contexts/ và xuất bản PDF + AI Knowledge Base trong byd-documents."
kind: skill
trigger: model_decision
---

# BYD Feishu Doc Crawl & Authoring Playbook

Sử dụng skill này khi cần thu thập (crawl) phiên bản quy chuẩn mới, case bổ sung theo quốc gia hoặc Q&A mới cho dự án `byd-documents` (`bev-docs`), biên soạn tài liệu Delta chuẩn hóa và tái xuất bản toàn bộ gói PDF/AI Knowledge Base.

## 1. Thu thập & Lưu trữ nguồn gốc (Crawl / Ingest)

1. **Xác định nguồn & metadata bắt buộc:**
   - Nguồn Feishu Wiki (`海外标注规范`, `海外案例补充`, `SOP`) hoặc file PDF/DOCX/ảnh Q&A người dùng cung cấp.
   - Khi crawl từ Feishu Wiki bằng trình duyệt (Chrome / Browser agent):
     - Mở đúng trang mục tiêu, cuộn hết tài liệu để tải toàn bộ ảnh lazy-load và bảng lồng nhau (Sheet/Whiteboard).
     - Trích xuất đầy đủ: **tên tài liệu**, **số phiên bản (`V1.x`)**, **ngày ban hành**, **ngày cập nhật trang**, **tác giả**, **số mục (`3.1.4`, `3.1.6`, `3.13`, `4.x`...)** và **nguyên văn câu chữ tiếng Trung** của các đoạn thay đổi.
     - Tải hoặc chụp rõ các ảnh minh họa quan trọng (đặc biệt ảnh BEV/2D, sơ đồ kịch bản nhập/tách, case theo quốc gia).
2. **Lưu trữ file nguồn nguyên bản:**
   - File PDF/DOCX gốc và ảnh bảng/whiteboard thô từ Feishu lưu vào `sources/` hoặc `sources/feishu-raw/` (chỉ đọc, không sửa đè).
   - Ảnh minh họa thực tế đã cắt sạch (BEV/2D, Q&A) đặt vào `assets/haiwai-v1.2/` (hoặc thư mục bộ tương ứng) với tên file gợi nhớ dạng `qa_<số>_<mô_tả>.png|.jpg`.

## 2. Đối chiếu Diff với Bản nền & Delta liền trước

1. Nạp ngữ cảnh qua MCP `context_brief(project_id="bev-docs")` (nếu có) và đọc:
   - Bản nền toàn văn: `versions/haiwai-v1.4/full-spec.md`.
   - Delta gần nhất hiện hành: `versions/haiwai-v1.6/changes.md` (hoặc phiên bản mới nhất trong `versions/`).
2. Lập danh sách diff chi tiết theo đúng số mục quy chuẩn:
   - **Mục bổ sung mới:** luật mới hoàn toàn hoặc case từng nằm ở `海外案例补充` nay được luật hóa vào Spec chính.
   - **Mục sửa đổi / thay thế:** ghi rõ giá trị/ngưỡng/thuộc tính ở **Bản trước → Bản mới** (ví dụ ngưỡng mét, loại `Lane`/`Border`/`Roadedge`/`Stopline`/`RoadMarker`, điều kiện vẽ `Mặt nút giao`).
   - **Case đặc thù theo quốc gia:** tách rõ từng quốc gia (Pháp, Brazil, ...) và tình huống cụ thể.
   - **Mục bãi bỏ / giữ nguyên:** xác nhận rõ mục nào gỡ bỏ và mục nào không đổi.

## 3. Biên soạn Tài liệu Delta (`versions/haiwai-vX.Y/`)

1. Tạo thư mục `versions/haiwai-vX.Y/` gồm 2 file:
   - `changes.md`:
     - Dòng đầu: `# Thay đổi Quy chuẩn Nước ngoài \`V1.Y\` (Delta so với \`V1.(Y-1)\` & Bản nền \`V1.4\`)`
     - Khối blockquote đầu trang: dẫn chiếu `Bản nền`, `Delta liền trước`, `Nguồn cập nhật` (tên trang Feishu, ngày, tác giả), và liên kết quay lại `README.md`, `guides/`.
     - Đủ 3 phần `## 1. Mục bổ sung mới`, `## 2. Mục sửa đổi / thay thế luật` (có bảng đối chiếu), `## 3. Mục bãi bỏ / giữ nguyên`.
     - Luôn giữ cặp thuật ngữ chuẩn **Tiếng Việt + tiếng Anh/Trung gốc** trong ngoặc (vd `Mặt nút giao chữ T` / `丁字路口面`, `Height-varying curb`, `海外停止线`).
   - `README.md`: mục lục tóm tắt ngắn gọn các điểm nổi bật của phiên bản và link tới `changes.md`, bản nền `V1.4` và các sổ tay `guides/` liên quan.

## 4. Vẽ Sơ đồ SVG Tiếng Việt & Kiểm tra Trực quan

1. Khi có quy tắc hình học/topo mới khó hình dung bằng chữ (ví dụ nhập/tách làn, tiểu đảo an toàn, ngắt đơn↔kép, kịch bản chữ T):
   - Tạo sơ đồ vector SVG mới trong `assets/diagrams-vi/` (ví dụ `v17-<slug>.svg`).
   - Bắt buộc khai báo `viewBox="0 0 <width> <height>"` rõ ràng để `scripts/render-diagrams.mjs` tính đúng kích thước render @2x.
   - Dùng nhãn tiếng Việt rõ nghĩa, bảng màu nhất quán theo loại đối tượng (`Lane`, `Border`, `Roadedge`, `Stopline`, `RoadMarker`), tránh đè chữ lên đường vẽ.
2. Render PNG @2x bằng Headless Chrome:
   ```bash
   node scripts/render-diagrams.mjs v17-
   ```
3. **Kiểm tra trực quan ảnh `.png` đã render** trước khi nhúng vào Markdown/PDF; sửa ngay nếu có lỗi tràn chữ, lệch căn hoặc thiếu chú thích.

## 5. Đồng bộ 2 lớp (Human `guides/` & WorkflowHub RAG `contexts/`)

1. **Lớp Human:**
   - Cập nhật đúng mục bị ảnh hưởng trong `guides/00-phim-tat-va-thao-tac-web.md` đến `guides/07-bang-thuoc-tinh-nhanh.md` (gắn nhãn `(V1.Y)` cho các quy tắc mới để người gán nhãn dễ nhận biết).
   - Cập nhật `versions/haiwai-v1.2/qa.md` nếu có tình huống thực tế mới hoặc câu trả lời cũ cần đính chính theo luật mới.
   - Cập nhật bảng tra cứu Mục 1 và bảng phiên bản Mục 2 trong `README.md`.
2. **Lớp WorkflowHub RAG / KG (`contexts/general/2026-12-08/`):**
   - Chỉ sửa đúng các file chuyên đề bị ảnh hưởng trong bộ 10 file SSOT hiện hành (không tạo file trùng lặp với `full-spec.md`, không thêm YAML frontmatter, giữ heading `## ` là khái niệm miền cụ thể).

## 6. Tái xuất bản PDF & Gói AI Knowledge Base (`dist/`)

1. Cập nhật `scripts/build-pdfs.mjs`:
   - Cập nhật `BUILD_DATE`, `outFile` (`BYD-So-tay-Gan-nhan-V1.Y.pdf`), `shortTitle`, `subtitle`, `versionBadge`, và nhãn chương `(V1.Y)`.
2. Cập nhật `scripts/export-ai-kb.mjs`:
   - Cập nhật `BUILD_DATE`, `SPEC_VERSION`, tên file output `V1.Y`, và bổ sung các SVG mới vào `SVG_SECTIONS` (và ảnh Q&A mới vào `QA_PHOTOS` nếu có).
3. Chạy trọn bộ lệnh xuất bản và xác minh sản phẩm trong `dist/`:
   ```bash
   node scripts/render-diagrams.mjs
   node scripts/build-pdfs.mjs
   node scripts/export-ai-kb.mjs
   ```
4. Xác nhận các tệp đầu ra mới được tạo đầy đủ, không lỗi Chrome/asset bị thiếu, rồi chạy đồng bộ dự án trên WorkflowHub (`sync_project` / `Project Full Sync`) để cập nhật RAG & Knowledge Graph.
