# 06. Sổ tay gán nhãn `Slot / StopBlock` — Chỗ đỗ xe & Thanh chặn bánh (300-10 v3.2.1)

> **Nguồn:** Tổng hợp nguyên văn Mục `1.6` (Bảng 6) và Mục `2.1.6` từ bản đặc tả [`300-10 v3.2.1`](full-spec.md).
> **Quay lại phiên bản:** [`README.md`](README.md) | **Giải thích chi tiết `entrance_confusion`:** [`entrance-confusion.md`](../../guides/thuat-ngu/entrance-confusion.md) | **Cổng tra cứu nhanh:** [`guides/README.md`](../../guides/README.md).

---

## 1. Bảng thuộc tính `Slot / StopBlock` (Mục 1.6 — Bảng 6)

| Nội dung gán nhãn | Mô tả | Miền giá trị | Mô tả loại | Hình minh họa & sơ đồ điểm khóa |
| :--- | :--- | :---: | :--- | :--- |
| `slot_id` | ID chỗ đỗ xe | `[0, +∞)` | ID tăng dần bắt đầu từ `0` | — |
| `type` | Loại chỗ đỗ xe | `0` | Chỗ đỗ vuông góc (`垂直车位`) | ![Chỗ đỗ vuông góc](../../assets/300-10/t6_slot_type0_perp.png) |
| `type` | Loại chỗ đỗ xe | `1` | Chỗ đỗ song song (`水平车位`) | ![Chỗ đỗ song song](../../assets/300-10/t6_slot_type1_parallel.png) |
| `type` | Loại chỗ đỗ xe | `2` | Chỗ đỗ chéo (`斜车位`) | ![Chỗ đỗ chéo](../../assets/300-10/t6_slot_type2_angled.png) |
| `type` | Loại chỗ đỗ xe | `3` | Chỗ đỗ cơ khí (`机械车位`) | ![Chỗ đỗ cơ khí](../../assets/300-10/t6_slot_type3_mech.png) |
| `type` | Loại chỗ đỗ xe | `99` | **Chỗ đỗ `ignore`** (hình dạng giống chỗ đỗ xe nhưng không thể đỗ ô tô vào được) | ![Chỗ đỗ ignore](../../assets/300-10/t6_slot_type99_other.png) |
| `points` | Tập điểm chỗ đỗ `[(x, y, z)]` | `[0, +∞)` | Hệ tọa độ ảnh đối với PV; hệ tọa độ thân xe đối với BEV | — |
| `entrance_confusion` | Nhầm lẫn cạnh lối vào | `0` | **Cạnh lối vào rõ ràng:** Xác định chắc chắn duy nhất 1 cạnh lối vào | ![Lối vào rõ ràng](../../assets/300-10/t6_slot_ec0_bev.png) |
| `entrance_confusion` | Nhầm lẫn cạnh lối vào | `1` | **Nhầm lẫn cạnh lối vào:** Không xác định được cạnh đỗ vào duy nhất hoặc tồn tại `≥ 2` cạnh lối vào *(xem thêm [giải thích chi tiết](../../guides/thuat-ngu/entrance-confusion.md))* | ![Sơ đồ nhầm lẫn cạnh lối vào](../../assets/300-10/t6_slot_ec1_diagram.png) |
| `occupy` | Thuộc tính chiếm chỗ | `0` | **Chưa bị chiếm (trống):** Mặc định; chỗ đỗ không bị vật cản chiếm. Nếu chỉ có **xe Ego** đỗ bên trong vẫn gán là `0`. | ![Chỗ đỗ trống](../../assets/300-10/t6_slot_occ0_empty.png) |
| `occupy` | Thuộc tính chiếm chỗ | `1` | **Xe chiếm chỗ:** Xe cơ giới, bao gồm cả xe ba bánh. | ![Xe chiếm chỗ](../../assets/300-10/t6_slot_occ1_car.png) |
| `occupy` | Thuộc tính chiếm chỗ | `2` | **Chiếm chỗ động:** Xe phi cơ giới, người đi bộ, xe đẩy trẻ em, xe đẩy siêu thị và các vật cản động di chuyển được. | ![Xe hai bánh chiếm chỗ](../../assets/300-10/t6_slot_occ2_2wheel.png)<br>![Xe đẩy hàng chiếm chỗ](../../assets/300-10/t6_slot_occ2_cart.png) |
| `occupy` | Thuộc tính chiếm chỗ | `3` | **Chiếm chỗ tĩnh:** Biển/dải cấm đỗ, khóa chỗ đỗ đang mở, cọc tiêu, rào chắn nước... dùng báo hiệu cấm đỗ. | ![Khóa đỗ / cọc tiêu chiếm chỗ tĩnh](../../assets/300-10/t6_slot_occ3_lock_cone.png) |
| `occupy` | Thuộc tính chiếm chỗ | `4` | **Ký hiệu cấm đỗ trên mặt sàn:** Chỗ đỗ có ký hiệu cấm đỗ vẽ trên mặt đường. | ![Chỗ đỗ có ký hiệu cấm đỗ](../../assets/300-10/t6_slot_occ4_mech_pillar.png) |
| `stop_block` | Tọa độ thanh chặn bánh `[(x, y, z)]` | `[0, +∞)` | Chỉ gán thanh chặn bánh **bên trong chỗ đỗ** và phải **gắn kết (bind)** với chỗ đỗ đó (chi tiết 6 quy tắc bên dưới). | ![Thứ tự điểm thanh chặn bánh](../../assets/300-10/t6_stopblock_points.png) |

---

## 2. Quy tắc gán nhãn chỗ đỗ xe (`Slot` — Mục 2.1.6.1)

1. **Thứ tự điểm góc *(Cực kỳ quan trọng — tuyệt đối không được sai)*:**
   Đặt điểm tại **các góc trong của vạch kẻ chỗ đỗ**:
   - **a.** Mỗi chỗ đỗ bắt buộc có đúng **4 điểm góc** (không thiếu, không thừa).
   - **b.** Thứ tự các điểm góc `0 → 1 → 2 → 3` sắp xếp **theo chiều kim đồng hồ**. *(Lưu ý phân biệt: `Slot` vẽ **theo chiều kim đồng hồ**, ngược lại với `RoadMarker` và `Goodpolygon` vẽ **ngược chiều kim đồng hồ**.)*
   - **c.** Cạnh nối từ điểm `0` đến điểm `1` (`0-1`) **luôn luôn phải là cạnh lối vào** của chỗ đỗ.
   - **d.** *Mẹo nhanh:* Luôn đi vòng theo chiều kim đồng hồ và bắt đầu bằng đúng cạnh lối vào (`0 → 1`) thì không bao giờ sai thứ tự.

   ![Thứ tự điểm góc chỗ đỗ vuông góc](../../assets/300-10/bev_2_1_6_1_corner_order.png)
   ![Thứ tự điểm góc chỗ đỗ chéo](../../assets/300-10/bev_2_1_6_1_angled_order.png)

2. **Thuộc tính nhầm lẫn cạnh lối vào (`entrance_confusion`):**
   - Trên bản đồ nền lớn không cố định vị trí xe Ego nên có thể xuất hiện nhiều cạnh xe có thể đi vào (tại ngã tư hoặc tiếp giáp nhiều vùng xe đi được mà xung quanh không có vật cản cố định như cột, thanh chặn bánh, tường...). Trường hợp này thống nhất gán **`entrance_confusion = 1`**.
   - Xem ví dụ phân tích trực quan tại [`guides/thuat-ngu/entrance-confusion.md`](../../guides/thuat-ngu/entrance-confusion.md).

3. **Trường hợp bị cắt góc (`truncation`):**
   Khi điểm góc thực tế nằm ngoài khung hình khiến chỗ đỗ bị cắt bớt, gán điểm ngay trên **mép khung hình** *(ảnh trái là hiện trạng gốc, ảnh phải là kết quả sau gán nhãn)*:

   ![Chỗ đỗ bị cắt góc 1](../../assets/300-10/bev_2_1_6_1_trunc_1.png)
   ![Chỗ đỗ bị cắt góc 2](../../assets/300-10/bev_2_1_6_1_trunc_2.png)

4. **Điểm lối vào chỗ đỗ cơ khí (`type = 3`):**
   Các điểm góc lối vào của chỗ đỗ cơ khí được thống nhất gán tại **điểm bắt đầu của hai thanh dẫn hướng / lan can ở hai bên**:

   ![Điểm góc lối vào chỗ đỗ cơ khí 1](../../assets/300-10/bev_2_1_6_1_mech_1.png)
   ![Điểm góc lối vào chỗ đỗ cơ khí 2](../../assets/300-10/bev_2_1_6_1_mech_2.png)

---

## 3. Quy tắc gán nhãn thanh chặn bánh (`stop_block` — Mục 2.1.6.2)

1. Thanh chặn bánh là **thuộc tính phụ thuộc** của chỗ đỗ xe: chỉ gán thanh chặn bánh nằm **bên trong chỗ đỗ** và bắt buộc **gắn kết (bind)** với chỗ đỗ đó.
2. **Thanh chặn liền một khối:** Biểu diễn bằng **2 điểm `[p0, p1]`**.
3. **Gồm 2 cục chặn bánh ghép lại:** Biểu diễn bằng **4 điểm `[p0, p1, p2, p3]`** (`p0, p1` và `p2, p3` mỗi cặp tạo thành 1 cục).
4. **Chỉ có 1 cục chặn bánh ở đuôi chỗ đỗ:** Chỉ gán **`[p0, p1]`**.
5. **Có 2 cục chặn bánh đặt lệch góc/tư thế:** Miễn vẫn có tác dụng chặn bánh thì gán nhãn bình thường.
6. **Thanh dài chạy xuyên qua nhiều chỗ đỗ:** Gán điểm tại vị trí giao cắt với vạch biên từng chỗ đỗ.
7. **Có 2 hàng thanh chặn bánh:** Gán thành **2 bộ**.

![Thứ tự điểm thanh chặn bánh](../../assets/300-10/bev_2_1_6_2_stopblock_pts.png)

### Quy tắc xử lý khi thanh chặn bánh bị mờ hoặc che khuất
Kết hợp kiểm tra các khung hình trước/sau; nếu quan sát được thì bắt buộc gán:
- **Thanh chặn liền bị che khuất:** Nhìn thấy độ dài **vượt quá `1/6`** (đủ nhận diện) → **phải gán**.
- **Cục chặn bánh bị che khuất:** Nhìn thấy độ dài **vượt quá `1/3`** (đủ nhận diện) → **phải gán**.
- **Điểm bị che khuất / bị nhòe:** Tham chiếu theo các thanh chặn cùng quy cách ở lân cận để ước lượng chính xác độ dài và góc nghiêng.
- **Ảnh PV:** Chỉ cần nhìn thấy một trong các thanh chặn bánh phía trước thì đều phải gán nhãn.

