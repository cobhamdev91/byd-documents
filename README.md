# Bộ Tài liệu Quy chuẩn Gán nhãn BYD (`byd-documents`)

Kho tài liệu Markdown chuẩn hóa cho dự án gán nhãn dữ liệu nhận thức tĩnh (BEV / 2D) của BYD — tổ chức song song theo **Mục tra cứu nhanh (`guides/`)** để người làm việc tra ngay trên web và theo **Phiên bản đầy đủ (`versions/`)** để bảo toàn nguyên văn từng đặc tả.

---

## 1. Tra cứu nhanh — Tôi đang cần tìm gì?

| Nhu cầu tra cứu | Mở nhanh | Nội dung chính |
| :--- | :--- | :--- |
| **Phím tắt & thao tác trên web** | [`00-phim-tat-va-thao-tac-web.md`](guides/00-phim-tat-va-thao-tac-web.md) | `F3`/`R`, toàn bộ phím tắt, 15 công cụ toolbar, `Settings`/`Warning Tool`, quy trình 11 bước & mẹo vẽ |
| **Bảng thuộc tính tổng hợp (1 trang)** | [`07-bang-thuoc-tinh-nhanh.md`](guides/07-bang-thuoc-tinh-nhanh.md) | Tra nhanh mọi giá trị `type`, `direction`, `color`, `width` của cả `V1.2` và mã số `300-10 v3.2.1` |
| **Đánh giá task lỗi, `Goodpolygon` & QC** | [`06-goodpolygon-va-kiem-duyet.md`](guides/06-goodpolygon-va-kiem-duyet.md) | Tiêu chí task không hợp lệ (`< 150 m`, chồng tầng...), làn đối diện `≥ 50 m`, khoảng cách `Goodpolygon`, `Warning` |
| **`Lane` — Đường tâm làn** | [`01-lane.md`](guides/01-lane.md) | 14 loại làn, quy tắc topo (`1→N`, `N→1`, `N→N`, `N→M`), vịnh buýt `(V1.2)`, vòng xuyến, làn siêu rộng & chỗ đỗ xe |
| **`Border` — Vạch làn đường** | [`02-border.md`](guides/02-border.md) | 10 loại vạch, 1/2 chiều, màu/độ rộng (`20 cm`), ngắt vạch kép, đơn↔kép, 4 vạch chữ U, che khuất, Brazil |
| **`Roadedge` — Mép đường** | [`03-roadedge.md`](guides/03-roadedge.md) | `Flat_curb` vs `Height-varying curb`, tuyết, bồn hoa chữ U, ngã rẽ (`≤ 40 cm`), mẹo tránh lỗi cao độ |
| **`Stopline` — Vạch dừng** | [`04-stopline.md`](guides/04-stopline.md) | 4 loại (`Vạch dừng nước ngoài`), ngang/nghiêng/bậc thang, làn thủy triều, vạch dừng kép |
| **`RoadMarker` — Ký hiệu mặt đường** | [`05-roadmarker.md`](guides/05-roadmarker.md) | 36 loại ký hiệu, hướng khung/ngược kim đồng hồ, 4 loại Mặt nút giao & lỗi hay gặp |
| **`Slot / StopBlock` — Chỗ đỗ xe** *(bản `300-10`)* | [`06-slot-cho-do-xe.md`](versions/300-10-v3.2.1/06-slot-cho-do-xe.md) | 4 điểm cùng chiều kim đồng hồ (cạnh `0-1` lối vào), `entrance_confusion`, `occupy`, thanh chặn bánh |
| **Hỏi – Đáp tình huống thực tế (Q&A)** | [`versions/haiwai-v1.2/qa.md`](versions/haiwai-v1.2/qa.md) | 16 tình huống BEV thực tế (hốc vỉa hè, khu đỗ xe, giao lộ, làn xe đạp tách riêng & dải caro, `F3` vs `U`, `snap` vs `≤ 40 cm`) |
| **Thuật ngữ dễ nhầm** | [`guides/thuat-ngu/README.md`](guides/thuat-ngu/README.md) | Giải thích trực quan: [Làn thủy triều](guides/thuat-ngu/lan-thuy-trieu.md), [Quan hệ topo](guides/thuat-ngu/quan-he-topo.md), [`entrance_confusion`](guides/thuat-ngu/entrance-confusion.md) |

---

## 2. Danh mục theo Phiên bản (`versions/`)

| Phiên bản | Ngày cập nhật | Phạm vi & Điểm nổi bật | Tài liệu |
| :--- | :---: | :--- | :--- |
| **Quy chuẩn Nước ngoài `V1.2` + SOP Web** | `2026-11-30` *(SOP `12-02`)* | Quy chuẩn gán nhãn nước ngoài mới nhất (5 đối tượng đường, đánh giá task hợp lệ, làn siêu rộng có chỗ đỗ xe, vịnh buýt gộp loại, vòng xuyến chi tiết, làn xe máy Brazil) + SOP thao tác nền tảng web & Q&A thực hành | [Mục lục V1.2](versions/haiwai-v1.2/README.md) · [Toàn văn](versions/haiwai-v1.2/full-spec.md) · [SOP Web](versions/haiwai-v1.2/sop-nen-tang.md) · [Q&A](versions/haiwai-v1.2/qa.md) |
| **`300-10` Đặc tả Nhận thức Tĩnh `v3.2.1`** | `2026-07-07` | Bản đặc tả rút gọn nước ngoài có **mã số thuộc tính (`0..99`, remap vạch kép `101–106`)** và chương đầy đủ về **Chỗ đỗ xe & Thanh chặn bánh (`Slot / StopBlock`)** | [Mục lục 300-10](versions/300-10-v3.2.1/README.md) · [Toàn văn](versions/300-10-v3.2.1/full-spec.md) · [Sổ tay Slot](versions/300-10-v3.2.1/06-slot-cho-do-xe.md) |

---

## 3. Cấu trúc thư mục dự án

```text
byd-documents/
├── README.md                          # Trang chủ điều hướng (file này)
├── versions/                          # Toàn văn quy chuẩn theo từng phiên bản
│   ├── haiwai-v1.2/                   # Quy chuẩn Nước ngoài V1.2 + SOP nền tảng + Q&A
│   └── 300-10-v3.2.1/                 # Đặc tả 300-10 v3.2.1 + Sổ tay Chỗ đỗ xe (Slot)
├── guides/                            # Sổ tay tra cứu nhanh theo mục cho người gán nhãn
│   ├── README.md                      # Cổng tra cứu nhanh
│   ├── 00-phim-tat-va-thao-tac-web.md # Phím tắt, thanh công cụ & quy trình web
│   ├── 01-lane.md .. 05-roadmarker.md # 5 sổ tay loại đối tượng đường
│   ├── 06-goodpolygon-va-kiem-duyet.md# Task hợp lệ, Goodpolygon & Warning QC
│   ├── 07-bang-thuoc-tinh-nhanh.md    # Bảng thuộc tính tổng hợp 1 trang
│   └── thuat-ngu/                     # Giải thích thuật ngữ dễ nhầm
├── assets/                            # Hình minh họa tách theo từng bộ
│   ├── haiwai-v1.2/                   # 202 ảnh từ PDF Nước ngoài V1.2 & Q&A
│   ├── sop/                           # 25 ảnh giao diện SOP (đã tách riêng 5 hình BEV bảng 1)
│   └── 300-10/                        # 149 ảnh từ PDF 300-10 v3.2.1
└── sources/                           # Tài liệu gốc PDF/DOCX và ảnh bảng Feishu gốc (chỉ lưu trữ)
```

> **Đồng bộ WorkflowHub (RAG / Knowledge Graph):** Bộ tri thức tinh gọn không trùng lặp (10 file chuyên đề theo chuẩn `AGENTS.md`) nằm tại `contexts/general/2026-12-08/` để WorkflowHub tự động sync, index tìm kiếm (`hybrid_search`) và trích xuất Knowledge Graph mà không bị nhiễu bởi dữ liệu lặp.

> **Mở rộng khi có phiên bản mới (ví dụ `V1.3` / `V2.0`):** Tạo thư mục mới trong `versions/<ten-phien-ban>/`, thêm ảnh vào `assets/<ten-phien-ban>/`, lưu PDF gốc vào `sources/`, và cập nhật phần thay đổi vào sổ tay tương ứng trong `guides/` + bản chuyên đề trong `contexts/general/` cùng bảng ở Mục 2 của trang này.

