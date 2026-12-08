# Quy chuẩn gán nhãn Slot và StopBlock — Chỗ đỗ xe và Thanh chặn bánh (300-10 v3.2.1)

Phạm vi phiên bản: Chỉ áp dụng cho **300-10 v3.2.1** (Mục `1.6` và `2.1.6`; không có trong bản `Nước ngoài V1.2`). Tài liệu trực quan có ảnh BEV: `versions/300-10-v3.2.1/06-slot-cho-do-xe.md`, `guides/thuat-ngu/entrance-confusion.md`.

## Thuộc tính Chỗ đỗ xe Slot và Thanh chặn bánh StopBlock

- **`slot_id`:** ID chỗ đỗ tăng dần từ `0`.
- **`type` (Loại chỗ đỗ xe):**
  - `0` = Chỗ đỗ vuông góc (`垂直车位`).
  - `1` = Chỗ đỗ song song (`水平车位`).
  - `2` = Chỗ đỗ chéo (`斜车位`).
  - `3` = Chỗ đỗ cơ khí (`机械车位`) — điểm góc lối vào thống nhất gán tại **điểm bắt đầu của hai thanh dẫn hướng / lan can ở hai bên**.
  - `99` = Chỗ đỗ `ignore` (hình dạng giống ô đỗ xe nhưng không thể đỗ ô tô vào được).
- **`points`:** Đúng **4 điểm góc `0 → 1 → 2 → 3` theo chiều kim đồng hồ** đặt tại **góc trong của vạch kẻ chỗ đỗ**; cạnh `0-1` **luôn là cạnh lối vào** (lưu ý ngược chiều với `RoadMarker` và `Goodpolygon` vốn vẽ ngược chiều kim đồng hồ). Khi ô đỗ bị cắt góc ngoài khung hình (`truncation`), gán điểm ngay trên mép khung hình.
- **`occupy` (Thuộc tính chiếm chỗ):**
  - `0` = Trống / chưa bị chiếm (mặc định; nếu chỉ có **xe Ego** đỗ bên trong vẫn gán `0`).
  - `1` = Xe cơ giới chiếm chỗ (bao gồm cả **xe ba bánh**).
  - `2` = Chiếm chỗ động (xe phi cơ giới, người đi bộ, xe đẩy trẻ em, xe đẩy siêu thị và vật cản động di chuyển được).
  - `3` = Chiếm chỗ tĩnh (biển/dải cấm đỗ, khóa chỗ đỗ đang mở, cọc tiêu, rào chắn nước).
  - `4` = Ký hiệu cấm đỗ vẽ trên mặt sàn.

## Thuộc tính Nhầm lẫn cạnh lối vào entrance_confusion

- **Cơ chế xác định (`entrance_confusion`):** Trên bản đồ BEV lớn không cố định vị trí xe Ego, một cạnh hở tiếp giáp trực tiếp vùng xe đi được và không bị vật cản cố định chắn gọi là **cạnh lối vào khả dĩ** (cạnh màu đỏ trong sơ đồ spec); cạnh bị chắn bởi tường, cột, thanh chặn bánh hoặc giáp ô đỗ khác là cạnh không vào được (cạnh màu xanh lá).
- **`entrance_confusion = 0` (Cạnh lối vào rõ ràng):** Ô đỗ chỉ có **đúng 1 cạnh lối vào khả dĩ**.
- **`entrance_confusion = 1` (Nhầm lẫn cạnh lối vào):** Ô đỗ có **`≥ 2` cạnh lối vào khả dĩ** (ví dụ cụm 2×2 ô đỗ giữa bãi trống không có cột hay thanh chặn bánh nên có thể đỗ từ nhiều phía) hoặc không xác định được cạnh vào duy nhất.
- **Quy tắc thao tác bắt buộc khi `entrance_confusion = 1`:** **VẪN BẮT BUỘC đánh đủ 4 điểm góc `0 → 1 → 2 → 3` theo chiều kim đồng hồ** bằng cách chọn 1 cạnh lối vào khả dĩ hợp lý làm cạnh `0-1` rồi gắn cờ `entrance_confusion = 1`.
- **Phân biệt vật cản cố định vs vật cản tạm:** Vật cản **cố định** (cột, tường, thanh chặn bánh gắn ở cạnh) biến cạnh đó thành cạnh không vào được (có thể chuyển ô về `entrance_confusion = 0` nếu chỉ còn 1 cạnh mở). Vật cản **tạm / chiếm chỗ** bên trong ô (xe đang đỗ, cọc tiêu di động, biển cấm đỗ, xe đẩy) **không** đổi `entrance_confusion`, mà gán bằng thuộc tính `occupy`.

## Quy tắc gán nhãn Thanh chặn bánh stop_block

- Thanh chặn bánh (`stop_block`) là thuộc tính phụ thuộc của chỗ đỗ: chỉ gán thanh chặn nằm **bên trong chỗ đỗ** và bắt buộc **gắn kết (bind)** với chỗ đỗ đó.
- **Thanh chặn liền 1 khối:** Biểu diễn bằng **2 điểm `[p0, p1]`**.
- **2 cục chặn bánh ghép lại:** Biểu diễn bằng **4 điểm `[p0, p1, p2, p3]`** (`p0, p1` và `p2, p3` mỗi cặp là 1 cục).
- **Chỉ có 1 cục chặn bánh ở đuôi ô đỗ:** Gán **`[p0, p1]`**.
- **2 cục chặn bánh bị lệch góc/tư thế:** Miễn còn tác dụng chặn bánh thì vẫn gán bình thường.
- **Thanh dài xuyên nhiều chỗ đỗ:** Gán điểm tại vị trí giao cắt với vạch biên từng ô đỗ.
- **Có 2 hàng thanh chặn bánh:** Gán thành **2 bộ**.
- **Ngưỡng che khuất thanh chặn bánh:**
  - Thanh chặn liền bị che: nhìn thấy độ dài **`> 1/6`** ở bất kỳ khung hình nào → **bắt buộc gán**.
  - Cục chặn bánh bị che: nhìn thấy độ dài **`> 1/3`** ở bất kỳ khung hình nào → **bắt buộc gán**.
  - Điểm bị che hoặc nhòe: tham chiếu thanh chặn cùng quy cách lân cận để ước lượng độ dài và góc nghiêng. Trên ảnh PV, nhìn thấy 1 trong các thanh chặn bánh phía trước đều phải gán.

## Ảnh mẫu BEV chỗ đỗ xe Slot, entrance_confusion và StopBlock (300-10)

- `assets/300-10/bev_2_1_6_1_corner_order.png` và `assets/300-10/bev_2_1_6_1_angled_order.png`: Thứ tự 4 điểm góc `0 → 1 → 2 → 3` theo chiều kim đồng hồ (cạnh `0-1` là lối vào) cho chỗ đỗ vuông góc và chỗ đỗ chéo.
- `assets/300-10/t6_slot_ec0_bev.png` và `assets/300-10/t6_slot_ec1_diagram.png`: So sánh `entrance_confusion = 0` (1 cạnh đỏ duy nhất) và sơ đồ 4 kịch bản `entrance_confusion = 1` (`≥ 2` cạnh đỏ khả dĩ vs cạnh xanh lá bị cột/tường/thanh chặn khóa).
- `assets/300-10/bev_2_1_6_1_trunc_1.png`, `assets/300-10/bev_2_1_6_1_trunc_2.png`, `assets/300-10/bev_2_1_6_1_mech_1.png`, `assets/300-10/bev_2_1_6_1_mech_2.png`: Chỗ đỗ bị cắt góc ngoài khung hình (`truncation`) và vị trí điểm lối vào chỗ đỗ cơ khí tại đầu thanh dẫn hướng.
- `assets/300-10/t6_stopblock_points.png` và `assets/300-10/bev_2_1_6_2_stopblock_pts.png`: Quy ước thứ tự điểm `[p0, p1]` và `[p0, p1, p2, p3]` cho thanh chặn bánh liền khối và 2 cục chặn bánh ghép.

