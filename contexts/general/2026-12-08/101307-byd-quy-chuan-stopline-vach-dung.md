# Quy chuẩn gán nhãn Stopline — Vạch dừng (V1.2 & đối chiếu 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/04-stopline.md`, `versions/haiwai-v1.2/full-spec.md` (Mục `2.4`, `3.1.7`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.9.1`).

## Thuộc tính Vạch dừng Stopline (V1.2 và mã 300-10 v3.2.1)

Vạch dừng (`Stopline`) là đoạn thẳng `Polyline` gồm **2 điểm đầu–cuối** kẻ ngang trước chiều xe chạy (khuyến nghị vẽ từ trái sang phải bằng phím `L`, bắt dính vào `Border` hai bên), bám chính giữa vệt sơn trên BEV và không vượt ra ngoài vệt sơn trên ảnh 2D.

- **`stopline_id`:** Tự động tăng dần từ `0`.
- **`type` — 4 loại trong `Nước ngoài V1.2`:**
  - **`Vạch giảm tốc nhường đường`** (`减速让行线`, `300-10 = 0`): Hai vạch nét đứt song song màu trắng kèm ký hiệu tam giác ngược gần đó, đặt tại nút giao yêu cầu giảm tốc nhường xe tuyến chính. Khi có `≥ 2` vạch song song, vẽ tại **vạch đầu tiên theo chiều xe chạy (gần xe Ego nhất)**.
  - **`Vạch dừng`** (`停止线`, `300-10 = 1`): Vạch dừng tiêu chuẩn (nét liền đơn hoặc kép kèm chữ `停`).
  - **`Vạch dừng nước ngoài`** (`海外停止线`, chỉ `V1.2`): Đặt tại nút giao hoặc lối ra/vào vòng xuyến, yêu cầu dừng trước vạch. **Quy tắc đặt vị trí:** Gán nhãn tại **vạch nét đứt gần xe Ego nhất**.
  - **`Khác`** (`其他`, `300-10 = 99`).
- **Khác biệt ở `300-10 v3.2.1`:** Bản `300-10` có `Stopline type = 2` (`slow_warning` — biển cảnh báo giảm tốc nhường đường, vẽ `1` đường tại cạnh đáy tam giác) và chưa có `Vạch dừng nước ngoài`. Trong `V1.2`, `slow_warning` đã chuyển hẳn sang `RoadMarker`.

## Quy tắc vẽ Stopline dạng ngang, nghiêng, bậc thang, làn thủy triều và vạch dừng kép

- **Vẽ 1 đường duy nhất** cho mỗi vạch dừng thực tế (`3.1.7 (1)`).
- **Vạch dừng ngang và vạch dừng nghiêng (`3.1.7 (3)`):** Nhiều làn thẳng hàng (dù vuông góc hay nghiêng chéo) vẽ chung **1 đoạn thẳng 2 điểm**.
- **Vạch dừng dạng bậc thang (`3.1.7 (2)`):** Các làn có vị trí vạch dừng lệch nhau theo chiều dọc → vẽ **mỗi nhóm thẳng hàng một vạch dừng riêng**.
- **Vạch dừng làn thủy triều (`3.1.7 (4)`):** Làn thủy triều gần nút giao có vạch nét đứt hoặc tổ hợp `nét liền + nét đứt` vuông góc chiều xe chạy → **bắt buộc gán là `Stopline`**. Nếu thẳng hàng với vạch dừng thường → vẽ gộp `1` đường; nếu lệch bậc thang → vẽ tách riêng.
- **Kịch bản vạch dừng kép (`双停止线`, `3.1.7 (5)` — vạch dừng ô tô + vạch dừng xe phi cơ giới / xe cỡ lớn):**
  - **Chỉ gán `Stopline` cho vạch dừng xe cơ giới.**
  - **KHÔNG** gán `Stopline` cho vạch dừng xe phi cơ giới và vạch dừng xe cỡ lớn.
  - **KHÔNG** gán `Border` giữa hai vạch dừng.
  - Vùng giữa hai vạch dừng gán thành `RoadMarker` loại **`Khu chờ xe phi cơ giới`** (`非机动车等待区`).

## Quan hệ giữa Stopline với Đường tâm làn Lane và Mặt nút giao

- **Ranh giới Mặt nút giao (`3.1.8 (7b)`, `3.13`):** Cạnh đi vào của Mặt nút giao (`路口面`) phải song song và sát khít ngay sau `Stopline` xe cơ giới, **KHÔNG bao gồm `Stopline`**.
- **Vạch dừng bậc thang kết hợp Mặt nút giao (`3.13 (1)`, `V1.1`):** Lấy **vạch dừng gần nút giao nhất** làm cạnh đi vào của Mặt nút giao.
- **Điểm dừng của `Lane` (`3.1.4 (11)`, `Q&A #5`):** `Lane` đi vào nút giao **dừng lại ngay tại `Stopline` xe cơ giới**, không vẽ vượt qua `Stopline` vào khu chờ xe phi cơ giới hay vào trong ngã tư.
- **Ngoại lệ khu chờ ô tô (`3.8`):** Chỉ riêng đường tâm làn của khu chờ ô tô (khu chờ rẽ trái / đi thẳng) đi xuyên qua vạch ngựa vằn và ngắt đoạn kết thúc tại `Stopline` của chính khu chờ ô tô đó.

## Ảnh mẫu BEV các loại Stopline và kịch bản vạch dừng kép

- `assets/haiwai-v1.2/p13_01_xref169.png`, `assets/haiwai-v1.2/p13_02_xref170.png`, `assets/haiwai-v1.2/p14_01_xref174.png`: Phân biệt 3 loại `Vạch giảm tốc nhường đường`, `Vạch dừng` chuẩn và `Vạch dừng nước ngoài` (đặt tại vạch nét đứt gần xe Ego nhất).
- `assets/haiwai-v1.2/p46_02_xref363.png` và `assets/haiwai-v1.2/p46_03_xref364.png`: Vạch dừng dạng bậc thang (tách riêng từng nhóm) vs dạng ngang và dạng nghiêng (vẽ 1 đoạn 2 điểm).
- `assets/haiwai-v1.2/p47_01_xref369.png`, `assets/300-10/bev_2_1_4_4_tidal_1.png`, `assets/300-10/bev_2_1_4_4_tidal_2.png`: Vạch dừng làn thủy triều (thẳng hàng vẽ gộp 1 đường vs lệch bậc thang tách riêng).
- `assets/haiwai-v1.2/p47_02_xref370.png`: Kịch bản vạch dừng kép (ô tô + xe phi cơ giới) với `Stopline` chỉ gán cho ô tô và vùng giữa gán `Khu chờ xe phi cơ giới`.

