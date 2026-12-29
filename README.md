# Bộ Tài liệu Quy chuẩn Gán nhãn BYD (`byd-documents`)

Kho tài liệu Markdown chuẩn hóa cho dự án gán nhãn dữ liệu nhận thức tĩnh (BEV / 2D) của BYD — tổ chức song song theo **Mục tra cứu nhanh (`guides/`)** để người làm việc tra ngay trên web và theo **Phiên bản đầy đủ (`versions/`)** để bảo toàn nguyên văn từng đặc tả.

---

## 1. Tra cứu nhanh — Tôi đang cần tìm gì?

| Nhu cầu tra cứu | Mở nhanh | Nội dung chính |
| :--- | :--- | :--- |
| **Phím tắt & thao tác trên web** | [`00-phim-tat-va-thao-tac-web.md`](guides/00-phim-tat-va-thao-tac-web.md) | `F3`/`R`, toàn bộ phím tắt, 15 công cụ toolbar, `Settings`/`Warning Tool`, quy trình 11 bước & mẹo vẽ |
| **Bảng thuộc tính tổng hợp (1 trang)** | [`07-bang-thuoc-tinh-nhanh.md`](guides/07-bang-thuoc-tinh-nhanh.md) | Tra nhanh mọi giá trị `type`, `direction`, `color`, `width` của cả `V1.6` và mã số `300-10 v3.2.1` |
| **Đánh giá task lỗi, `Goodpolygon` & QC** | [`06-goodpolygon-va-kiem-duyet.md`](guides/06-goodpolygon-va-kiem-duyet.md) | Tiêu chí task không hợp lệ (`< 150 m`, chồng tầng...), chọn vị trí bắt đầu `(V1.3)`, làn đối diện `≥ 50 m`, khoảng cách `Goodpolygon`, `Warning` |
| **`Lane` — Đường tâm làn** | [`01-lane.md`](guides/01-lane.md) | 14 loại làn, quy tắc topo (`1→N`, `N→1`, `N→N`, `N→M`), tiếp giáp `Stopline`/Mặt nút giao `(V1.4)`, hỗn hợp buýt+xe đạp `(V1.6)`, vịnh buýt, vòng xuyến, làn siêu rộng & chỗ đỗ xe |
| **`Border` — Vạch làn đường** | [`02-border.md`](guides/02-border.md) | 10 loại vạch, hướng 1/2 chiều, màu/độ rộng (`20 cm`), ngắt vạch kép, đơn↔kép (`≥ 3 m` tổ hợp đứt+liền kiểu Pháp `V1.6`), 4 vạch chữ U, che khuất, nút giao chữ T vs thường `(V1.4)`, Brazil |
| **`Roadedge` — Mép đường** | [`03-roadedge.md`](guides/03-roadedge.md) | `Flat_curb` vs `Height-varying curb`, 2 tiểu đảo an toàn gần nút giao `(V1.6)`, suy đoán thẳng & gộp xen kẽ ngắn `(V1.3)`, tuyết, bồn hoa chữ U, ngã rẽ (`≤ 40 cm`), mẹo tránh lỗi cao độ |
| **`Stopline` — Vạch dừng** | [`04-stopline.md`](guides/04-stopline.md) | 4 loại (`Vạch dừng nước ngoài`, đảo tròn kiểu Pháp `V1.6`), phân biệt nét đứt Nhường vs Dừng `(V1.3)`, ngang/nghiêng/bậc thang, làn thủy triều, vạch dừng kép |
| **`RoadMarker` — Ký hiệu mặt đường** | [`05-roadmarker.md`](guides/05-roadmarker.md) | 36 loại ký hiệu, chỉ gán mũi tên cơ giới `(V1.4)`, điểm đầu đường/quỹ đạo `(V1.4)`, 3 cạnh & quy tắc nội bộ Mặt nút giao `(V1.4)`, 10 ca nhập/tách vs 4 ca chữ T `(V1.6)`, vòng xuyến nhỏ `(V1.3)` |
| **`Slot / StopBlock` — Chỗ đỗ xe** *(bản `300-10`)* | [`06-slot-cho-do-xe.md`](versions/300-10-v3.2.1/06-slot-cho-do-xe.md) | 4 điểm cùng chiều kim đồng hồ (cạnh `0-1` lối vào), `entrance_confusion`, `occupy`, thanh chặn bánh |
| **Hỏi – Đáp tình huống thực tế (Q&A)** | [`versions/haiwai-v1.2/qa.md`](versions/haiwai-v1.2/qa.md) | 21 tình huống BEV thực tế đã đồng bộ `V1.6` & Case đặc thù Pháp (hốc vỉa hè, khu đỗ xe `< 6 m`/`≥ 6 m`, giao lộ, nhánh 1 chiều chữ T `V1.6`, làn xe đạp & dải caro, vạch `T'2`, `3.1.7 (5)` vạch dừng kép, `F3` vs `U`, `snap` vs `≤ 40 cm`) |
| **Thuật ngữ dễ nhầm** | [`guides/thuat-ngu/README.md`](guides/thuat-ngu/README.md) | Giải thích trực quan: [Làn thủy triều](guides/thuat-ngu/lan-thuy-trieu.md), [Quan hệ topo](guides/thuat-ngu/quan-he-topo.md), [`entrance_confusion`](guides/thuat-ngu/entrance-confusion.md) |

---

## 2. Danh mục theo Phiên bản (`versions/`)

| Phiên bản | Ngày cập nhật | Phạm vi & Điểm nổi bật | Tài liệu |
| :--- | :---: | :--- | :--- |
| **Quy chuẩn Nước ngoài `V1.6` *(Hiện hành — Delta)* + SOP `12-28` + Case Pháp/Brazil/Châu Âu `12-29`** | `2026-12-29` *(Spec `V1.6` chính thức)* | Cập nhật Delta trên nền `V1.4` + `V1.5`: (1) `2.2.1` **`Border` hai chiều** lấy thứ tự điểm khớp hướng quỹ đạo xe thu thập; (2) `3.1.4 (17)` làn hỗn hợp **xe buýt + phi cơ giới** → `Làn dành riêng cho xe buýt`; (3) `3.1.6 (3)` **2 tiểu đảo an toàn bó vỉa cao** (phẳng → tách 2 đảo + 1 `Zebra`; cao độ lên xuống → gộp 1 khối `Height-varying curb`); (4) `3.13` **10 sơ đồ nhập/tách thường** *(gồm nhánh phụ 1 chiều)* → KHÔNG vẽ Mặt nút giao vs **4 sơ đồ chữ T** *(bắt buộc nhánh phụ 2 chiều)*; (5) SOP `12-28` đồng bộ đỉnh `0` `3.8.3/3.8.4` & bật `自动加密`; (6) Case **Pháp / Brazil / Châu Âu S-Curve (`12-29`)**: vạch làn khẩn cấp có khe hở định kỳ nối liền 1 dây, nút giao đặc biệt không vẽ mặt & ngắt rời làn rẽ trái/nhánh vào, cụm 3 vạch đứt ngang sau `Stopline` (`Zebra` 1–2 + `Border` dẫn hướng xe đạp vạch 3) | [Mục lục V1.6](versions/haiwai-v1.6/README.md) · [Thay đổi Delta](versions/haiwai-v1.6/changes.md) · [Delta V1.5](versions/haiwai-v1.5/changes.md) · [Bản nền V1.4](versions/haiwai-v1.4/full-spec.md) |
| **Quy chuẩn Nước ngoài `V1.5` *(Delta liền trước)* + Case `V1.5`** | `2026-12-17` *(Spec `12-16`)* | Cập nhật Delta trên bản nền `V1.4`: (1) `3.1.4 (10)` mở rộng `Làn khu vực không vạch` cho **`1→N` và `N→1`**; (2) `3.7` đoạn không vạch **`< 6 m`** (kể cả chỗ đỗ tổng `< 6 m`) đổi sang **`Làn thường`**; (3) Case `V1.5` (khu cấm dừng tròn, đảo viền kép, ngã ba 3 nhánh 1 chiều → thường, vòng xuyến siêu lớn không vẽ `Lane`) | [Mục lục V1.5](versions/haiwai-v1.5/README.md) · [Thay đổi Delta](versions/haiwai-v1.5/changes.md) · [Bản nền V1.4](versions/haiwai-v1.4/full-spec.md) |
| **Quy chuẩn Nước ngoài `V1.4` *(Bản nền toàn văn)* + SOP Web** | `2026-12-15` *(SOP `12-09`)* | Toàn văn Feishu Wiki bản nền: bổ sung **`V1.3`** (chọn vị trí bắt đầu & bảng lõi `3.1.3`, suy đoán/gộp `Roadedge` `3.1.6`, phân biệt `Stopline` nét đứt `3.1.7`, vòng xuyến nhỏ nước ngoài `3.5`) và **`V1.4`** (mũi tên chỉ cơ giới & đổi đỉnh đầu Đảo dẫn hướng/Cấm dừng theo hướng đường `3.1.8`, tiếp giáp `Lane`–Mặt nút giao `3.1.4 (11)`, phạm vi 3 nhóm cạnh & quy tắc nội bộ `Mặt nút giao chữ T` vs `Thường` `3.13`) | [Mục lục V1.4](versions/haiwai-v1.4/README.md) · [Toàn văn](versions/haiwai-v1.4/full-spec.md) · [SOP Web](versions/haiwai-v1.2/sop-nen-tang.md) · [Q&A](versions/haiwai-v1.2/qa.md) |
| **Quy chuẩn Nước ngoài `V1.2` + SOP Web** *(Lịch sử)* | `2026-11-30` *(SOP `12-02`)* | Bản PDF 83 trang gốc `V1.2` (5 đối tượng đường, đánh giá task hợp lệ, làn siêu rộng có chỗ đỗ xe, vịnh buýt gộp loại, vòng xuyến chi tiết, làn xe máy Brazil) + SOP thao tác nền tảng web & Q&A thực hành | [Mục lục V1.2](versions/haiwai-v1.2/README.md) · [Toàn văn](versions/haiwai-v1.2/full-spec.md) · [SOP Web](versions/haiwai-v1.2/sop-nen-tang.md) · [Q&A](versions/haiwai-v1.2/qa.md) |
| **`300-10` Đặc tả Nhận thức Tĩnh `v3.2.1`** | `2026-07-07` | Bản đặc tả rút gọn nước ngoài có **mã số thuộc tính (`0..99`, remap vạch kép `101–106`)** và chương đầy đủ về **Chỗ đỗ xe & Thanh chặn bánh (`Slot / StopBlock`)** | [Mục lục 300-10](versions/300-10-v3.2.1/README.md) · [Toàn văn](versions/300-10-v3.2.1/full-spec.md) · [Sổ tay Slot](versions/300-10-v3.2.1/06-slot-cho-do-xe.md) |

---

## 3. Cấu trúc thư mục dự án

```text
byd-documents/
├── README.md                          # Trang chủ điều hướng (file này)
├── versions/                          # Quy chuẩn theo từng phiên bản (Delta-first từ V1.5)
│   ├── haiwai-v1.6/                   # Quy chuẩn Nước ngoài V1.6 (Delta hiện hành, 2026-12-22/23)
│   ├── haiwai-v1.5/                   # Quy chuẩn Nước ngoài V1.5 (Delta liền trước, 2026-12-16/17)
│   ├── haiwai-v1.4/                   # Quy chuẩn Nước ngoài V1.4 (bản nền toàn văn từ Feishu Wiki)
│   ├── haiwai-v1.2/                   # Quy chuẩn Nước ngoài V1.2 (lịch sử) + SOP nền tảng + Q&A
│   └── 300-10-v3.2.1/                 # Đặc tả 300-10 v3.2.1 + Sổ tay Chỗ đỗ xe (Slot)
├── guides/                            # Sổ tay tra cứu nhanh theo mục cho người gán nhãn
│   ├── README.md                      # Cổng tra cứu nhanh
│   ├── 00-phim-tat-va-thao-tac-web.md # Phím tắt, thanh công cụ & quy trình web
│   ├── 01-lane.md .. 05-roadmarker.md # 5 sổ tay loại đối tượng đường
│   ├── 06-goodpolygon-va-kiem-duyet.md# Task hợp lệ, Goodpolygon & Warning QC
│   ├── 07-bang-thuoc-tinh-nhanh.md    # Bảng thuộc tính tổng hợp 1 trang
│   └── thuat-ngu/                     # Giải thích thuật ngữ dễ nhầm
├── assets/                            # Hình minh họa tách theo từng bộ
│   ├── diagrams-vi/                   # Sơ đồ vector SVG tiếng Việt (tracked Git) & PNG @2x
│   ├── haiwai-v1.2/                   # Ảnh từ PDF Nước ngoài V1.2 & Q&A thực hành
│   ├── sop/                           # 25 ảnh giao diện SOP (đã tách riêng 5 hình BEV bảng 1)
│   └── 300-10/                        # 149 ảnh từ PDF 300-10 v3.2.1
└── sources/                           # Tài liệu gốc PDF/DOCX và ảnh bảng Feishu gốc (chỉ lưu trữ)
```

> **Đồng bộ WorkflowHub (RAG / Knowledge Graph):** Bộ tri thức tinh gọn không trùng lặp (10 file chuyên đề theo chuẩn `AGENTS.md`) nằm tại `contexts/general/2026-12-08/` để WorkflowHub tự động sync, index tìm kiếm (`hybrid_search`) và trích xuất Knowledge Graph mà không bị nhiễu bởi dữ liệu lặp.

> **Mở rộng khi có phiên bản mới (Delta-first từ `V1.5` trở đi):** Tạo `versions/haiwai-vX.Y/changes.md` + `README.md` — **chỉ viết mục bổ sung mới và bảng đối chiếu mục sửa/thay thế** (không chép lại phần không đổi của bản nền `V1.4`), sau đó chỉ cập nhật đúng đoạn thay đổi vào `guides/`, `contexts/general/` cùng bảng ở Mục 2 và chạy `node scripts/export-ai-kb.mjs`.
