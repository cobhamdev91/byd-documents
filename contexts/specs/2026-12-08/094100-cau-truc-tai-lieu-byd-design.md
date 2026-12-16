# Kiến trúc 2 lớp cho kho tài liệu gán nhãn BYD (Human Markdown và WorkflowHub RAG/KG)

## Kiến trúc 2 lớp của kho tài liệu byd-documents

Kho `byd-documents/` áp dụng kiến trúc 2 lớp phục vụ đồng thời người làm gán nhãn và hệ thống WorkflowHub (Hybrid Search FTS5/LanceDB + Knowledge Graph):

- **Lớp Human (`README.md`, `versions/`, `guides/`, `assets/`, `sources/`):** Tối ưu cho tra cứu trực quan trên Markdown với đầy đủ ảnh BEV, bảng đối chiếu và nguyên văn từng phiên bản (`haiwai-v1.2` + SOP Web, `300-10-v3.2.1`).
- **Lớp WorkflowHub Sync & RAG/KG (`contexts/general/`):** 10 tài liệu chuyên đề dạng Single Source of Truth (không trùng lặp với `full-spec.md`), thuần text tự đứng độc lập, giàu từ khóa song ngữ Việt–Anh–Trung, mọi heading `## ` là khái niệm miền cụ thể để cắt chunk và trích thực thể KG sạch.

## Bản đồ cấu trúc thư mục đích

- `README.md`: Cổng điều hướng 1-click cho người làm gán nhãn.
- `versions/haiwai-v1.4/`: Toàn văn Quy chuẩn Nước ngoài V1.4 (`full-spec.md`, mốc nền baseline hiện hành từ `2026-12-15`) và mục lục tóm tắt nâng cấp (`README.md`).
- `versions/haiwai-v1.2/`: Toàn văn Quy chuẩn Nước ngoài V1.2 (`full-spec.md`), SOP nền tảng web đã tách ảnh (`sop-nen-tang.md`), Q&A thực hành (`qa.md`) và mục lục phiên bản (`README.md`).
- `versions/300-10-v3.2.1/`: Toàn văn 300-10 v3.2.1 (`full-spec.md`), sổ tay chỗ đỗ xe tách riêng (`06-slot-cho-do-xe.md`) và mục lục đối chiếu (`README.md`).
- `guides/`: Bộ sổ tay theo chủ đề (`00-phim-tat-va-thao-tac-web.md`, `01-lane.md`..`05-roadmarker.md`, `06-goodpolygon-va-kiem-duyet.md`, `07-bang-thuoc-tinh-nhanh.md`, `thuat-ngu/`).
- `assets/{300-10,haiwai-v1.2,sop}/`: Toàn bộ hình minh họa tách theo từng bộ (gồm 5 ảnh BEV `sop_01_*.png` cắt sạch từ bảng Feishu gốc).
- `sources/`: Lưu trữ chỉ đọc PDF/DOCX gốc và `sources/feishu-raw/` (3 ảnh bảng/whiteboard Feishu gốc).
- `contexts/general/2026-12-08/`: 10 tài liệu tri thức chuẩn hóa cho WorkflowHub RAG & KG.

## Các quyết định kiến trúc đã chốt

- **Chọn Phương án A (tách `versions/` + `guides/`):** Thay vì đóng gói khép kín trùng lặp theo từng phiên bản (Phương án B) hoặc để phẳng ở gốc (Phương án C), Phương án A giữ nguyên toàn văn từng phiên bản và tập trung tra cứu nhanh vào một nhánh duy nhất.
- **Tách ảnh gộp Feishu trong SOP:** Cắt 5 ảnh BEV từ cột 4 của `sop_01_sheet_doxcnjzEMz.png` nhúng thẳng vào cột 4 bảng Markdown; gỡ ảnh bảng trùng lặp `sop_04_sheet_doxcnUco55.png`; thay `sop_07_whiteboard_doxcnQTKQX.png` bằng sơ đồ Mermaid tiếng Việt; lưu bản gốc vào `sources/feishu-raw/`.
- **Chống nhiễu RAG/KG trong `contexts/`:** Không đưa các file `full-spec.md` dài 600–860 dòng vào `contexts/` để tránh lặp chunk và mâu thuẫn giữa quy định cũ `300-10` với `V1.2/V1.4`; thay 4 file text thô cũ (`2026-11-30`) bằng 10 file chuyên đề Single Source of Truth.
- **Cập nhật theo mô hình Delta-first từ `V1.5` trở đi:** Giữ `versions/haiwai-v1.4/full-spec.md` làm mốc toàn văn nền; các bản cập nhật sau chỉ ghi bổ sung mới, bảng đối chiếu sửa/thay thế và mục bãi bỏ trong `versions/haiwai-vX.Y/changes.md` (không nhân bản lại phần không đổi), sau đó cập nhật đúng mục thay đổi vào `guides/` và `contexts/general/`.
