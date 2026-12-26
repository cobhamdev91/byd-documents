# 07. Bảng tra cứu thuộc tính nhanh (1 trang)

> **Mục đích:** Tra nhanh toàn bộ tên thuộc tính và miền giá trị của tất cả đối tượng trên cùng một trang, kèm đối chiếu giữa **`Nước ngoài V1.6`** (hiện hành) và mã số của **`300-10 v3.2.1`**.
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md)

---

## 1. `Lane` — Đường tâm làn (`Polyline`, khớp hướng xe chạy)

| Thuộc tính | Giá trị (`Nước ngoài V1.6`) | Mã `300-10 v3.2.1` | Ghi chú nhận diện nhanh |
| :--- | :--- | :---: | :--- |
| `direction` | `Một chiều` (`单向`) / `Hai chiều` (`双向`) | `0` / `1` | Một chiều = `0`, Hai chiều = `1` |
| `type` | **Làn thường** (`普通车道`) | `0` | Mặc định cho làn cơ giới |
| `type` | **Làn thủy triều** (`潮汐车道`) | `1` | 2 cặp vạch đứt kép vàng; đổi chiều theo giờ ([chi tiết](thuat-ngu/lan-thuy-trieu.md)) |
| `type` | **Làn biến đổi** (`可变车道`) | `2` | Có chữ *"可变车道"* hoặc vạch răng cưa tại nút giao |
| `type` | **Làn khẩn cấp** (`应急车道`) | `3` | **Cấm nối topo** với mọi loại làn khác |
| `type` | **Làn xe phi cơ giới** (`非机动车道`) | `4` | Xe đạp / xe máy; **cấm nối topo** với làn cơ giới |
| `type` | **Làn dành riêng cho xe buýt + Vịnh xe buýt `(V1.2 / V1.6)`** (`公交专用车道+公交港湾`) | `5` *(chỉ làn buýt)* | 2 vạch đứt vàng / chữ `BUS` / biển xanh buýt **+ làn hỗn hợp buýt & phi cơ giới (`3.1.4 (17)` `V1.6`) + toàn bộ vịnh xe buýt** |
| `type` | **Làn chờ** (`等待车道`) | `6` | Khu chờ rẽ trái / đi thẳng / rẽ phải tại nút giao |
| `type` | **Làn khu vực không vạch** (`无线区域车道`) | `7` | Đường nối trong vùng không vạch của kịch bản `N → M`, **`1 → N` và `N → 1` `(V1.5)`** |
| `type` | **Làn khu vực không vạch trước trạm thu phí** (`收费站前无线区域车道`) | `8` | Đoạn không vạch dẫn vào/ra trạm thu phí |
| `type` | **Làn tàu điện (nước ngoài)** (`海外有轨电车车道`) | — *(chỉ V1.2)* | Chỉ gán khi có **cách ly vật lý** với làn cơ giới |
| `type` | **Làn xe taxi (nước ngoài)** (`海外出租车道`) | — *(chỉ V1.2)* | Dành riêng cho taxi |
| `type` | **Làn dành riêng cho xe cảnh sát (nước ngoài)** (`海外警车专用道`) | — *(chỉ V1.2)* | Dành riêng cho xe cảnh sát |
| `type` | **Làn siêu rộng không vạch (nước ngoài)** (`海外无线超宽车道`) | — *(chỉ V1.2+)* | Áp dụng Mục `3.7 (V1.5)` cho khu vực không vạch **`≥ 6 m`** *(dưới `< 6 m` đổi sang `Làn thường`, kể cả kịch bản có chỗ đỗ tổng `< 6 m`)* |
| `type` | **Khác** (`其他`) | `99` | Không thuộc các loại trên |

---

## 2. `Border` — Vạch làn đường (`Polyline`, khớp hướng xe chạy)

| Thuộc tính | Giá trị (`Nước ngoài V1.6`) | Mã `300-10 v3.2.1` | Ghi chú nhận diện nhanh |
| :--- | :--- | :---: | :--- |
| `direction` | `Một chiều` (`单向`) / `Hai chiều` (`双向`) | `0` / `1` | Vạch đơn chia 2 chiều hoặc vạch kép cách `< 50 cm` chia 2 chiều → `Hai chiều`; **`V1.6 (2.2.1)`:** vạch `Hai chiều` bắt buộc vẽ **thứ tự điểm khớp hướng quỹ đạo xe thu thập** |
| `type` | **Nét đứt** (`虚线`) | `0` | Cho phép chuyển làn / vượt vạch |
| `type` | **Nét liền** (`实线`) | `1` | Kể cả biên đảo dẫn hướng *(không cần ngắt sang loại khác)* |
| `type` | **Vạch dẫn hướng nút giao** (`路口引导线`) | `2` | Kéo dài vạch làn xuyên qua ngã tư tới làn mới |
| `type` | **Vạch khu chờ tại nút giao** (`路口待行区线`) | `3` | Khu chờ rẽ trái / đi thẳng / rẽ phải |
| `type` | **Vạch giảm tốc dọc** (`纵向减速线`) | `4` | Cặp vạch nét đứt hình thoi dọc hai bên làn trên cao tốc |
| `type` | **Vạch cũ / vạch bỏ qua** (`旧线（忽略线）`) | `5` | Vết vạch cũ, cào xước, vạch cũ khi thi công |
| `type` | **Vạch dẫn hướng xe phi cơ giới - nét đứt** (`非机动车引导线-虚线`) | — *(chỉ V1.2)* | Biên làn phi cơ giới qua nút giao dạng nét đứt |
| `type` | **Vạch dẫn hướng xe phi cơ giới - nét liền** (`非机动车引导线-实线`) | — *(chỉ V1.2)* | Biên làn phi cơ giới qua nút giao dạng nét liền |
| `type` | **Vạch giảm tốc zíc-zắc nước ngoài** (`海外折线减速线`) | — *(chỉ V1.2)* | Vẽ **đường thẳng** dọc ranh giới 2 bên trái/phải |
| `type` | **Khác** (`其他`) | `99` | *(300-10 remap tích hợp: `101` trái liền–phải đứt, `102` trái đứt–phải liền, `103` hai liền, `104` hai đứt `< 30 cm`; `105/106` vạch ba/bốn `< 25 cm` → nét liền)* |
| `color` | Trắng / Vàng / Đỏ / Xanh dương / Xanh lá / Không nhận diện | `0` / `1` / `2` / `3` / `4` / `99` | Bị khu cấm dừng đè kín → gán theo màu khu cấm dừng |
| `width` | **Nét mảnh** (`< 20 cm`) / **Nét dày** (`> 20 cm`) | `0` / `1` | Căn theo độ rộng vệt sơn thực tế |

---

## 3. `Roadedge` — Mép đường (`Polyline`, khớp hướng làn cùng phía)

| Thuộc tính | Giá trị (`Nước ngoài V1.6`) | Mã `300-10 v3.2.1` | Ghi chú nhận diện nhanh |
| :--- | :--- | :---: | :--- |
| `type` | **Mép đường phẳng** (`平路沿` / `Flat_curb`) | `0` | Không lệch cao độ đột ngột, đổi vật liệu **không nên đè qua** (nhựa ↔ đất/cỏ). Nhựa ↔ xi măng đi qua được → **không** gán |
| `type` | **Mép đường có thay đổi cao độ** (`高度变化路沿` / `Height-varying curb`) | `1` | Bó vỉa cao, hàng rào, hộ lan, tường bê tông, cọc phân làn, rào chắn nước, bục điều tiết; **lẫn cao/phẳng cự ly ngắn (`V1.3`)** hoặc **2 tiểu đảo ngoại biên có cao độ lên xuống (`3.1.6 (3b)` `V1.6`)** → gộp liền 1 khối loại này |
| `type` | **Khác** (`其他`) | `99` | Không xếp được vào 2 loại trên |

---

## 4. `Stopline` — Vạch dừng (`Polyline` 2 điểm)

| Thuộc tính | Giá trị (`Nước ngoài V1.6`) | Mã `300-10 v3.2.1` | Ghi chú nhận diện nhanh |
| :--- | :--- | :---: | :--- |
| `type` | **Vạch giảm tốc nhường đường** (`减速让行线`) | `0` | 2 vạch nét đứt trắng + tam giác ngược gần đó (`V1.3`: vẫn gán kể cả khi nút giao có đèn/biển khác; *kiểu Úc:* vạch ngang nhường → `Stopline`, vạch dọc → `Border`) |
| `type` | **Vạch dừng** (`停止线`) | `1` | Vạch liền trắng tiêu chuẩn, hoặc **nét đứt có biển mang ý nghĩa dừng** như `STOP` kể cả không có đèn (`V1.3`) |
| `type` | **Vạch dừng nước ngoài** (`海外停止线`) | — *(chỉ V1.2)* | Gán tại **vạch nét đứt gần xe Ego nhất** |
| `type` | *(Đã chuyển sang `RoadMarker` ở V1.2)* | `2` (`slow_warning`) | Chỉ ở `300-10 v3.2.1`: vẽ 1 đường tại cạnh đáy tam giác |
| `type` | **Khác** (`其他`) | `99` | Không thuộc các loại trên |

---

## 5. `RoadMarker` — Ký hiệu mặt đường (`Rotated Rectangle` / `Polygon` ngược kim đồng hồ)

| Nhóm | Hình học | Danh sách giá trị (`V1.2` + mã `300-10`) |
| :--- | :---: | :--- |
| **Mũi tên đơn (6)** | Khung chữ nhật | `0` Đi thẳng · `1` Rẽ cong/nhập trái · `2` Rẽ cong/nhập phải · `3` Rẽ trái · `4` Rẽ phải · `5` Quay đầu |
| **Mũi tên tổ hợp (7)** | Khung chữ nhật | `6` Thẳng+trái · `7` Thẳng+phải · `8` Thẳng+quay đầu · `9` Thẳng+trái+phải · `10` Thẳng+trái+quay đầu · `11` Trái+phải · `12` Trái+quay đầu |
| **Ký hiệu cấm (4)** | Khung chữ nhật | `13` Ký hiệu cấm `'X'` · `14` Cấm rẽ trái · `15` Cấm rẽ phải · `16` Cấm quay đầu |
| **Vùng chức năng (10)** | Đa giác *(ngược kim đồng hồ)* | `17` Mặt nút giao · `18` Vùng đảo dẫn hướng · `19` Vạch qua đường (ngựa vằn) · `20` Khu cấm dừng đỗ · `21` Khu chờ xe phi cơ giới · `22` Mặt nút giao chữ T · `23` Mặt nút giao vòng xuyến · `24` Khu phi cơ giới màu đỏ *(300-10)* · `27` Đi thẳng nhường rẽ phải *(V1.2: nước ngoài)* · Mặt nút giao đặc biệt nước ngoài *(V1.2)* |
| **Ký hiệu cảnh báo & tiện ích (V1.2)** | Khung chữ nhật | Báo trước ngựa vằn (hình thoi) · Cảnh báo giảm tốc nhường đường (`slow_warning`) · Gờ giảm tốc (`25–45 cm`) · Ký hiệu người đi bộ · Ký hiệu xe đạp |
| **Đặc thù nước ngoài khác** | Khung / Đa giác | `25` Mũi tên vòng xuyến chếch trái · `26` Mũi tên vòng xuyến chếch phải · Ký hiệu giảm tốc nhường đường nước ngoài · Khu cấm dừng nước ngoài (zíc-zắc ven lề) |
| **Khác** | — | `99` Khác (`其他`) |

> *Cập nhật `2026-12-14`, `V1.4`, `Case V1.5` & `V1.6`:* **Không** vẽ khung `Biển/ký hiệu xe đạp` bên trong `Khu chờ xe phi cơ giới`; **chỉ gán mũi tên chỉ hướng xe cơ giới** (`3.1.8 (1)`); đỉnh `0` của `Đảo dẫn hướng` & `Khu cấm dừng đỗ` lấy theo **hướng lưu thông thực tế của đường**, còn `Mặt nút giao` giữ theo **hướng quỹ đạo đi vào nút giao** (`3.1.8 (4, 5, 6)`). Mũi tên nhập làn trái/phải đặt hướng khung **theo chiều làn**; bỏ khung tam giác ngoài người đi bộ/xe đạp. **`Mặt nút giao chữ T` (`3.13 V1.6`):** bắt buộc **nhánh phụ 2 chiều** (vào được & ra được); nhánh phụ 1 chiều là nhập/tách thường → **KHÔNG vẽ Mặt nút giao**.

---

## 6. `Slot / StopBlock` — Chỗ đỗ xe *(chỉ có trong `300-10 v3.2.1`)*

Chi tiết đầy đủ & ảnh minh họa xem tại [`versions/300-10-v3.2.1/06-slot-cho-do-xe.md`](../versions/300-10-v3.2.1/06-slot-cho-do-xe.md).

| Thuộc tính | Giá trị | Ý nghĩa nhanh |
| :--- | :---: | :--- |
| `points` | 4 điểm **theo chiều kim đồng hồ** | Bắt buộc cạnh `0-1` là cạnh lối vào; đặt tại góc trong vạch kẻ |
| `type` | `0` / `1` / `2` / `3` / `99` | Vuông góc / Song song / Chéo / Cơ khí / `ignore` (giống ô đỗ nhưng không đỗ ô tô được) |
| `entrance_confusion` | `0` / `1` | `0`: Lối vào rõ ràng (1 cạnh) · `1`: Nhầm lẫn (`≥ 2` cạnh vào được — [chi tiết](thuat-ngu/entrance-confusion.md)) |
| `occupy` | `0` / `1` / `2` / `3` / `4` | Trống (gồm cả chỉ có xe Ego) / Xe cơ giới (gồm 3 bánh) / Chiếm chỗ động (2 bánh, người, xe đẩy) / Chiếm chỗ tĩnh (khóa đỗ, cọc tiêu) / Ký hiệu cấm đỗ mặt sàn |
| `stop_block` | `[p0, p1]` hoặc `[p0, p1, p2, p3]` | Liền khối = 2 điểm · 2 cục ghép = 4 điểm · 1 cục đơn = 2 điểm; chỉ gán bên trong và bind với `slot` |

