---
name: BYD Delta-First Documentation Rule
description: "Bắt buộc áp dụng mô hình Delta-first (từ V1.5 trở đi) và kiến trúc 2 lớp (Human guides/versions vs WorkflowHub RAG contexts/) khi cập nhật tài liệu gán nhãn BYD trong byd-documents."
kind: rule
trigger: always_on
---

# Quy ước Cập nhật Tài liệu BYD (Delta-First & Kiến trúc 2 lớp)

Khi thêm hoặc cập nhật bất kỳ phiên bản quy chuẩn, case bổ sung hay Q&A nào trong dự án `byd-documents` (`bev-docs`), bắt buộc tuân thủ các nguyên tắc sau:

1. **Giữ `V1.4` làm bản nền toàn văn (`baseline`), không nhân bản `full-spec.md`:**
   - Không sao chép lại toàn văn các mục không đổi từ `versions/haiwai-v1.4/full-spec.md` sang phiên bản mới (`V1.5`, `V1.6`, `V1.7`...).
   - Chỉ tạo lại một bản `full-spec.md` mới khi có đợt đại tu cấu trúc lớn (ví dụ `V2.0`).

2. **Mỗi phiên bản mới phải có cặp Delta doc chuẩn trong `versions/haiwai-vX.Y/`:**
   - Tạo `versions/haiwai-vX.Y/changes.md` và `versions/haiwai-vX.Y/README.md` (dẫn chiếu rõ về bản nền `V1.4` và Delta liền trước `V1.(Y-1)`).
   - `changes.md` luôn cấu trúc thành **3 phần rõ ràng**:
     1. **Mục bổ sung mới:** viết đầy đủ nội dung, nguyên văn quy định gốc (nếu có), quy tắc thực hành và sơ đồ SVG minh họa.
     2. **Mục sửa đổi / thay thế luật:** lập bảng đối chiếu **Bản trước → Bản mới** (ghi rõ số Mục, điểm thay đổi và lưu ý thực hành).
     3. **Mục bãi bỏ / giữ nguyên:** liệt kê mục bị gỡ bỏ (nếu có) và xác nhận các mục còn lại giữ nguyên theo bản nền.

3. **Bảo toàn kiến trúc 2 lớp & chống nhiễu RAG/KG:**
   - **Lớp Human (`README.md`, `versions/`, `guides/`, `assets/`):** tối ưu tra cứu trực quan có ảnh BEV và sơ đồ SVG tiếng Việt.
   - **Lớp WorkflowHub RAG/KG (`contexts/general/2026-12-08/`):** chỉ giữ bộ 10 tài liệu chuyên đề Single Source of Truth phản ánh phiên bản hiện hành mới nhất. **Tuyệt đối không** đưa các file `full-spec.md` vào `contexts/` để tránh lặp chunk và xung đột quy định giữa các phiên bản.
   - Không thêm YAML frontmatter vào file trong `contexts/`; giữ tiêu đề `# <Title>` ở dòng đầu và dùng heading `## ` cho các khái niệm miền cụ thể.

4. **Đồng bộ có chọn lọc toàn chuỗi xuất bản:**
   - Chỉ cập nhật đúng các đoạn/mục bị ảnh hưởng trong `guides/00..07`, `versions/haiwai-v1.2/qa.md` (khi có Q&A liên quan), `contexts/general/2026-12-08/`, và bảng phiên bản ở `README.md`.
   - Sau khi sửa nội dung hoặc thêm sơ đồ SVG mới trong `assets/diagrams-vi/`, luôn cập nhật metadata phiên bản/danh mục trong `scripts/build-pdfs.mjs` và `scripts/export-ai-kb.mjs`, rồi chạy lại:
     - `node scripts/render-diagrams.mjs` (nếu có SVG mới/sửa)
     - `node scripts/build-pdfs.mjs`
     - `node scripts/export-ai-kb.mjs`
