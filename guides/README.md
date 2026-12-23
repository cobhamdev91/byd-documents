# Cổng tra cứu nhanh cho người gán nhãn (`guides/`)

> Toàn bộ sổ tay trong thư mục này được tổ chức **theo từng mục công việc** (tổng hợp từ [`Delta V1.6`](../versions/haiwai-v1.6/changes.md) + [`Delta V1.5`](../versions/haiwai-v1.5/changes.md) + bản nền [`Quy chuẩn Nước ngoài V1.4`](../versions/haiwai-v1.4/full-spec.md), [`SOP Nền tảng Web`](../versions/haiwai-v1.2/sop-nen-tang.md), [`Q&A thực hành`](../versions/haiwai-v1.2/qa.md) và đối chiếu [`300-10 v3.2.1`](../versions/300-10-v3.2.1/full-spec.md)).
> **Quay lại:** [Trang chủ dự án](../README.md)

---

## 1. Thao tác Web, Phím tắt & Kiểm duyệt

| STT | Chủ đề | Nội dung chính | Tài liệu |
| :---: | :--- | :--- | :--- |
| `00` | **Phím tắt & Thao tác Web** | Thiết lập mặc định (`F3` tắt, `R` bật), toàn bộ phím tắt, 15 công cụ toolbar, `Settings`/`Warning Tool`, quy trình 11 bước, mẹo vẽ nhanh | [`00-phim-tat-va-thao-tac-web.md`](00-phim-tat-va-thao-tac-web.md) |
| `06` | **Phạm vi hợp lệ, `Goodpolygon` & QC** | 9 tiêu chí task không hợp lệ (`< 150 m`, chồng tầng, vi phạm luật...), vùng xám đậm BEV, chọn vị trí bắt đầu `(V1.3)`, làn đối diện `≥ 50 m`, khoảng cách `Goodpolygon` (`1/4`, `1/2`), checklist `Warning Tool` | [`06-goodpolygon-va-kiem-duyet.md`](06-goodpolygon-va-kiem-duyet.md) |
| `07` | **Bảng thuộc tính nhanh (1 trang)** | Tra cứu cô đọng toàn bộ thuộc tính của `Lane`, `Border`, `Roadedge`, `Stopline`, `RoadMarker` (`V1.6` + mã `300-10`) và `Slot/StopBlock` | [`07-bang-thuoc-tinh-nhanh.md`](07-bang-thuoc-tinh-nhanh.md) |

---

## 2. Sổ tay theo từng loại đối tượng đường

| STT | Đối tượng | Hình học & Hướng vẽ | Nội dung chính | Tài liệu |
| :---: | :--- | :--- | :--- | :--- |
| `01` | **`Lane`** (Đường tâm làn) | `Polyline`, **khớp hướng xe** | 14 loại làn, topo (`1→N`, `N→1`, `N→N`, `N→M`), tiếp giáp `Stopline`/Mặt nút giao `(V1.4)`, hỗn hợp buýt+xe đạp `(V1.6)`, vịnh buýt, vòng xuyến, làn siêu rộng & chỗ đỗ xe, phím `K` | [`01-lane.md`](01-lane.md) |
| `02` | **`Border`** (Vạch làn đường) | `Polyline`, **khớp hướng xe** | 10 loại vạch, hướng 1/2 chiều, màu/độ rộng (`20 cm`), ngắt vạch kép, đơn↔kép (`≥ 3 m` tổ hợp đứt+liền kiểu Pháp `V1.6`), 4 vạch chữ U, che khuất, nút giao chữ T vs thường `(V1.4)`, Brazil, phím `J`/`Y`/`Shift+R` | [`02-border.md`](02-border.md) |
| `03` | **`Roadedge`** (Mép đường) | `Polyline`, **khớp hướng làn** | `Flat_curb` vs `Height-varying curb`, 2 tiểu đảo an toàn gần nút giao `(V1.6)`, suy đoán thẳng & gộp xen kẽ ngắn `(V1.3)`, tuyết, bồn hoa chữ U, vật cản cố định/tạm, ngã rẽ (`≤ 40 cm`), mẹo lấy cao độ lòng đường + `H` | [`03-roadedge.md`](03-roadedge.md) |
| `04` | **`Stopline`** (Vạch dừng) | `Polyline` (`2 điểm`) | 4 loại (`Vạch dừng nước ngoài`, đảo tròn kiểu Pháp `V1.6`), phân biệt nét đứt Nhường vs Dừng `(V1.3)`, ngang/nghiêng/bậc thang, làn thủy triều, vạch dừng kép, quan hệ với `Lane` & Mặt nút giao | [`04-stopline.md`](04-stopline.md) |
| `05` | **`RoadMarker`** (Ký hiệu mặt đường) | `Rotated Rectangle` / `Polygon` **ngược kim đồng hồ** | 36 loại ký hiệu, chỉ gán mũi tên cơ giới `(V1.4)`, điểm đầu theo hướng đường/quỹ đạo `(V1.4)`, 3 cạnh & quy tắc bên trong Mặt nút giao `(V1.4)`, 10 ca nhập/tách vs 4 ca chữ T `(V1.6)`, vòng xuyến nhỏ `(V1.3)`, phím `Q`/`W` | [`05-roadmarker.md`](05-roadmarker.md) |
| `06*` | **`Slot / StopBlock`** *(chỉ bản 300-10 v3.2.1)* | `4 điểm` **cùng chiều kim đồng hồ** | Chỗ đỗ vuông góc/song song/chéo/cơ khí/`ignore`, `entrance_confusion`, `occupy`, thanh chặn bánh `stop_block` | [`versions/300-10-v3.2.1/06-slot-cho-do-xe.md`](../versions/300-10-v3.2.1/06-slot-cho-do-xe.md) |

---

## 3. Thuật ngữ dễ nhầm & Hỏi – Đáp thực hành

- **Giải thích thuật ngữ dễ nhầm:** [`thuat-ngu/README.md`](thuat-ngu/README.md) — [Làn thủy triều](thuat-ngu/lan-thuy-trieu.md) · [Quan hệ topo](thuat-ngu/quan-he-topo.md) · [Nhầm lẫn cạnh lối vào (`entrance_confusion`)](thuat-ngu/entrance-confusion.md)
- **Hỏi – Đáp tình huống thực tế (Q&A thực hành):** [`versions/haiwai-v1.2/qa.md`](../versions/haiwai-v1.2/qa.md) *(đã đồng bộ `V1.6` & Case đặc thù Pháp)*
