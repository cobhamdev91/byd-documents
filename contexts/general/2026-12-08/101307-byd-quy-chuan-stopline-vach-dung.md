# Quy chuẩn gán nhãn Stopline — Vạch dừng (V1.6 & đối chiếu 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/04-stopline.md`, `versions/haiwai-v1.6/changes.md`, `versions/haiwai-v1.5/changes.md`, `versions/haiwai-v1.4/full-spec.md` (Mục `2.4`, `3.1.7`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.9.1`).

## Thuộc tính Vạch dừng Stopline (V1.2 và mã 300-10 v3.2.1)

Vạch dừng (`Stopline`) là đoạn thẳng `Polyline` gồm **2 điểm đầu–cuối** kẻ ngang trước chiều xe chạy (khuyến nghị vẽ từ trái sang phải bằng phím `L`, bắt dính vào `Border` hai bên), bám chính giữa vệt sơn trên BEV và không vượt ra ngoài vệt sơn trên ảnh 2D.

- **`stopline_id`:** Tự động tăng dần từ `0`.
- **`type` — 4 loại trong `Nước ngoài V1.2`:**
  - **`Vạch giảm tốc nhường đường`** (`减速让行线`, `300-10 = 0` — ảnh: `assets/haiwai-v1.2/p13_01_xref169.png`): Hai vạch nét đứt song song màu trắng kèm ký hiệu tam giác ngược gần đó, đặt tại nút giao yêu cầu giảm tốc nhường xe tuyến chính. Khi có `≥ 2` vạch song song, vẽ tại **vạch đầu tiên theo chiều xe chạy (gần xe Ego nhất)**.
  - **`Vạch dừng`** (`停止线`, `300-10 = 1` — ảnh: `assets/haiwai-v1.2/p13_02_xref170.png`): Vạch dừng tiêu chuẩn (nét liền đơn hoặc kép kèm chữ `停`).
  - **`Vạch dừng nước ngoài`** (`海外停止线`, chỉ `V1.2` — ảnh: `assets/haiwai-v1.2/p14_01_xref174.png`): Đặt tại nút giao hoặc lối ra/vào vòng xuyến, yêu cầu dừng trước vạch. **Quy tắc đặt vị trí:** Gán nhãn tại **vạch nét đứt gần xe Ego nhất**.
  - **`Khác`** (`其他` / `Other`, `300-10 = 99`).
- **Khác biệt ở `300-10 v3.2.1`:** Bản `300-10` có `Stopline type = 2` (`slow_warning` — biển cảnh báo giảm tốc nhường đường, vẽ `1` đường tại cạnh đáy tam giác) và chưa có `Vạch dừng nước ngoài`. Trong `V1.2`, `slow_warning` đã chuyển hẳn sang `RoadMarker`.

## Quy tắc vẽ Stopline dạng ngang, nghiêng, bậc thang, làn thủy triều và vạch dừng kép

- **Vẽ 1 đường duy nhất** cho mỗi vạch dừng thực tế (`3.1.7 (1)`).
- **Vạch dừng ngang và vạch dừng nghiêng (`3.1.7 (3)` — ảnh: `assets/haiwai-v1.2/p46_03_xref364.png`):** Nhiều làn thẳng hàng (dù vuông góc hay nghiêng chéo) vẽ chung **1 đoạn thẳng 2 điểm**.
- **Vạch dừng dạng bậc thang (`3.1.7 (2)` — ảnh: `assets/haiwai-v1.2/p46_02_xref363.png`):** Các làn có vị trí vạch dừng lệch nhau theo chiều dọc → vẽ **mỗi nhóm thẳng hàng một vạch dừng riêng**.
- **Vạch dừng làn thủy triều (`3.1.7 (4)` — ảnh: `assets/haiwai-v1.2/p47_01_xref369.png`, `assets/300-10/bev_2_1_4_4_tidal_1.png`, `assets/300-10/bev_2_1_4_4_tidal_2.png`):** Làn thủy triều gần nút giao có vạch nét đứt hoặc tổ hợp `nét liền + nét đứt` vuông góc chiều xe chạy → **bắt buộc gán là `Stopline`**. Nếu thẳng hàng với vạch dừng thường → vẽ gộp `1` đường; nếu lệch bậc thang → vẽ tách riêng.
- **Kịch bản vạch dừng kép (`双停止线`, `3.1.7 (5)` — ảnh: `assets/haiwai-v1.2/p47_02_xref370.png` — 2 vạch dừng xếp trước–sau: vạch dừng ô tô + vạch dừng xe phi cơ giới / xe cỡ lớn):**
  - **Chỉ gán `Stopline` cho vạch dừng xe cơ giới.**
  - **KHÔNG** gán `Stopline` cho vạch dừng xe phi cơ giới và vạch dừng xe cỡ lớn phía trước.
  - **KHÔNG** gán `Border` giữa hai vạch dừng.
  - Vùng giữa hai vạch dừng gán thành `RoadMarker` loại **`Khu chờ xe phi cơ giới`** (`非机动车等待区` / `Non-motorized vehicle waiting area`).
  - **Phạm vi áp dụng:** Chỉ áp dụng cho cụm **vạch dừng kép xếp trước–sau**; cả 3 tài liệu gốc Feishu (`Spec V1.5`, `SOP`, `Case V1.5`) **không** có điều khoản cấm kéo 1 **vạch dừng đơn** liền mạch sang làn xe phi cơ giới bên cạnh (áp dụng `3.1.7 (1, 3)` theo vệt sơn thực tế).
- **Phân biệt Vạch giảm tốc nhường đường và Vạch dừng trên vạch nét đứt (`3.1.7 (6)`, `V1.3`):**
  - Vị trí dừng là **nét đứt** và gần đó có **tam giác ngược giảm tốc nhường đường** → gán **`Vạch giảm tốc nhường đường`** (`减速让行线`), **kể cả khi nút giao có đèn giao thông hoặc biển báo khác**.
  - Vị trí dừng là **nét đứt** và gần đó có **biển báo mang ý nghĩa dừng** (như biển `STOP`) → gán **`Vạch dừng`** (`停止线`), **kể cả khi nút giao không có đèn giao thông**.
- **Bổ sung `Case V1.5–V1.6` (`海外案例补充`):** Vạch dừng nước ngoài trong nút giao / vị trí rẽ hoặc tổ hợp `đứt + liền` → phán đoán theo ngữ nghĩa dừng thực tế, gán **`Vạch dừng nước ngoài`**. **Case đặc thù Pháp (`2026-12-22`):** các vạch trắng `nét liền + nét đứt dày` tỏa quanh đảo sơn tròn ở giữa nút giao → gán **`Vạch dừng nước ngoài`** (`海外停止线`, sơ đồ: `assets/diagrams-vi/v16-safety-islands-and-france-cases.svg`). Case kiểu Úc: vạch nét đứt ngang có ngữ nghĩa nhường đường → `Stopline` (**`Vạch giảm tốc nhường đường`**); vạch nét đứt chia làn dọc liền kề → `Border` (**`Nét đứt`**).

## Quan hệ giữa Stopline với Đường tâm làn Lane và Mặt nút giao

- **Ranh giới Mặt nút giao (`3.1.8 (6.2)`, `3.13`, `V1.4`):** Cạnh đi vào của Mặt nút giao (`路口面` / `Intersection Approach`) phải song song và sát khít ngay sau `Stopline` xe cơ giới, **KHÔNG bao gồm `Stopline`**.
- **Vạch dừng bậc thang kết hợp Mặt nút giao (`3.13 (1)`):** Lấy **vạch dừng gần nút giao nhất** làm cạnh đi vào của Mặt nút giao.
- **Điểm dừng và kéo tề biên của `Lane` (`3.1.4 (11)`, `V1.4` & `Q&A #5`):** `Lane` đi vào nút giao **dừng lại ngay tại `Stopline` xe cơ giới**, không vẽ vượt qua `Stopline` vào khu chờ xe phi cơ giới hay vào trong ngã tư; `Lane` đi ra kéo dài **tề biên** với cạnh thoát của `Mặt nút giao`.
- **Ngoại lệ khu chờ ô tô (`3.8`):** Chỉ riêng đường tâm làn của khu chờ ô tô (khu chờ rẽ trái / đi thẳng) đi xuyên qua vạch ngựa vằn và ngắt đoạn kết thúc tại `Stopline` của chính khu chờ ô tô đó.
