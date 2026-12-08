# Kết quả triển khai tái cấu trúc kho tài liệu BYD và lớp WorkflowHub RAG/KG

Thiết kế kiến trúc: `contexts/specs/2026-12-08/094100-cau-truc-tai-lieu-byd-design.md`.

## Mục tiêu và phạm vi đã hoàn thành

- Hoàn tất chuyển đổi toàn bộ kho `byd-documents/` sang kiến trúc 2 lớp: lớp Human (`README.md`, `versions/`, `guides/`, `assets/`, `sources/`) và lớp WorkflowHub RAG/KG (`contexts/general/2026-12-08/`).
- Bảo toàn 100% nội dung và tài nguyên ảnh của cả hai phiên bản `300-10 v3.2.1` (`149` ảnh) và `Nước ngoài V1.2` (`202` ảnh) + SOP (`20` ảnh gốc + `5` ảnh BEV mới cắt + `3` ảnh raw lưu tại `sources/feishu-raw/`).

## Danh sách file tạo mới và di chuyển chính

- **Cổng điều hướng & Phiên bản:** `README.md`, `versions/haiwai-v1.2/{README,full-spec,sop-nen-tang,qa}.md`, `versions/300-10-v3.2.1/{README,full-spec,06-slot-cho-do-xe}.md`.
- **Sổ tay tra cứu Human:** `guides/{README,00-phim-tat-va-thao-tac-web,01-lane,02-border,03-roadedge,04-stopline,05-roadmarker,06-goodpolygon-va-kiem-duyet,07-bang-thuoc-tinh-nhanh}.md`, `guides/thuat-ngu/`.
- **Kho tri thức WorkflowHub RAG/KG (`contexts/general/2026-12-08/`):** 10 file chuyên đề (`101301`–`101310`) bao phủ tổng quan phiên bản, SOP & phím tắt, phạm vi/Goodpolygon/QC, 5 loại đối tượng đường, Slot `300-10` và 6 tình huống Q&A; đã gỡ 4 file text thô cũ ngày `2026-11-30`.
- **Tài nguyên ảnh SOP tách mới:** `assets/sop/sop_01_{border,roadedge,lane,stopline,roadmarker}.png`.

## Quyết định vận hành và kiểm chứng

- Chuẩn hóa xuống dòng LF (`\n`) toàn bộ tài liệu; xác minh tự động 0 ảnh gãy (`484/484`), 0 link/anchor gãy (`183/183`), 0 tham chiếu đường dẫn cũ.
- Giữ nguyên `AGENTS.md` và chưa chạy `git commit` cho tới khi người dùng yêu cầu.
