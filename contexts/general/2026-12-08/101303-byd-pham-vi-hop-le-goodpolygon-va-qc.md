# Đánh giá tính hợp lệ dữ liệu, Phạm vi gán nhãn, Goodpolygon và Kiểm duyệt Warning (V1.5 & SOP)

Nguồn gốc: `versions/haiwai-v1.5/changes.md`, `versions/haiwai-v1.4/full-spec.md` (Mục `1`, `3.1.1`, `3.1.2`, `3.1.3`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `2.3.1`, `3.1`, `3.10`), `versions/300-10-v3.2.1/full-spec.md` (Mục `4.1`, `5`), và `guides/06-goodpolygon-va-kiem-duyet.md`.

## Tiêu chí đánh dấu Task không hợp lệ trước khi gán nhãn

Nếu tồn tại **bất kỳ một trong 9 điều kiện** sau, đánh dấu tác vụ là **Dữ liệu không hợp lệ (`无效数据` / `Invalid Scenario`)**, chọn đúng lý do tương ứng và nộp trực tiếp (không gán nhãn):

- **Phạm vi tác nghiệp liên tục ngắn hơn ngưỡng tối thiểu:**
  - Theo **`Nước ngoài V1.2` + SOP (`< 150 m`):** Lý do không hợp lệ phổ biến nhất ở dữ liệu nước ngoài. Dùng phím `M` (`Measure Distance`) đo chiều dài phần bản đồ nền point cloud tác nghiệp được dọc quỹ đạo (cho phép sai số vài mét; với cua gắt, rẽ trái/phải, quay đầu thì đo dọc theo cung tròn).
  - Đối chiếu **`300-10 v3.2.1` (Mục `5`):** Ngưỡng chiều dài liên tục là **`≥ 180 m`** (tạm không áp dụng ràng buộc này cho cua gắt, rẽ trái/phải, quay đầu).
- **Bản đồ nền chồng tầng theo phương thẳng đứng:** Xuất hiện các tuyến đường cắt nhau / chồng nhiều tầng (cầu vượt, hầm) trên bản đồ nền (ảnh mẫu: `assets/sop/sop_08_img_doxcnYKdPs.png`).
- **Quỹ đạo thu thập phần lớn trong bãi đỗ xe:** Bao gồm cả bãi đỗ xe nổi trên mặt đất và hầm đỗ xe ngầm.
- **Lệch ánh xạ (`映射偏离` / `Mapping drift`):** Kết quả gán khớp với ảnh BEV nhưng khi chiếu ngược sang ảnh 2D bị lệch vị trí rõ rệt.
- **Vạch làn không rõ ràng (`车道线不清晰`):** Không nhận diện được đặc trưng các vạch làn then chốt (gặp ca chưa chắc chắn cần phản hồi trao đổi).
- **Thiếu hụt đám mây điểm nghiêm trọng (`点云缺失严重`):** Tỷ lệ thiếu point cloud tại vùng lõi **vượt quá `30%`**.
- **Xe thu thập đi ngược chiều (`采集车逆行`):** Hướng di chuyển của xe thu thập ngược chiều quy định của đường.
- **Xe thu thập vi phạm luật giao thông (`采集车违规行驶`, `Case V1.5`):** Ví dụ mặt đường chỉ cho rẽ phải nhưng xe thu thập rẽ trái → đánh dấu task không hợp lệ (`任务无效`).
- **Vấn đề chất lượng nghiêm trọng khác** đã được thẩm định kỹ thuật xác nhận.

## Điều kiện vùng bản đồ nền hợp lệ và vùng đường hợp lệ

Một đối tượng chỉ được gán nhãn khi thỏa mãn **đồng thời 2 điều kiện**:

- **Vùng bản đồ nền hợp lệ (`有效底图区域`):** Khu vực có **màu xám đậm** trên BEV (độ tin cậy point cloud cao). Khu vực màu **xám trắng hoặc đen** (point cloud kém hoặc không có) là vùng không hợp lệ (ảnh mẫu: `assets/haiwai-v1.2/p27_01_xref246.png`).
- **Vùng đường hợp lệ (`有效道路区域`):** Khu vực nằm **giữa mép trong của hai dải cách ly vật lý hai bên đường** (hộ lan, lan can, dải cây xanh, bụi cây hoặc tổ hợp hộ lan + bụi cây). Đối tượng ngoài dải cách ly vật lý không cần gán (ảnh mẫu: `assets/haiwai-v1.2/p28_01_xref249.png`).

## Quy tắc gán nhãn làn đối diện và ngưỡng đoạn rõ 50 mét

Việc gán làn đối diện (chiều không có quỹ đạo) phụ thuộc vào mức độ rõ ràng của đặc trưng trên bản đồ nền hợp lệ:

- **Cách ly bằng vạch kẻ (`标线隔离`):** Rõ ràng → gán nhãn và bao gồm trong `Goodpolygon`; không rõ → không gán, loại trừ bằng `Goodpolygon` (thực tế đa số cách ly vạch kẻ đều rõ nên thường phải gán).
- **Cách ly cứng vật lý (`物理硬隔离`):** Rõ ràng → gán nhãn, dùng `Goodpolygon` bao gồm; không rõ → không gán, dùng `Goodpolygon` loại trừ.
- **Rõ và mờ xen kẽ ngắt quãng — Ngưỡng `50 m`:** Từng đoạn rõ liên tục **`≥ 50 m`** → gán nhãn đoạn đó và dùng `Goodpolygon` bao gồm; từng đoạn rõ liên tục **`< 50 m`** → không gán; nếu mọi đoạn rõ đều `< 50 m` → bỏ toàn bộ làn đối diện và dùng `Goodpolygon` loại trừ.

## Quy tắc khoảng cách vẽ Goodpolygon

Mỗi tác vụ có **tối đa MỘT `Goodpolygon`** duy nhất, vẽ bằng công cụ `Polygon` (`T`) theo **chiều ngược kim đồng hồ**:

- **Hai đầu vuông góc hướng đường (kể cả chỗ khuyết/hõm):** Phải **cắt qua** `Border`, `Roadedge` và `Lane`, nhưng **KHÔNG được cắt qua** bất kỳ phần tử `RoadMarker` nào.
- **Hai cạnh song song hướng đường đối với `Border` và `Lane`:** Đặt **ra ngoài `Border` khoảng `1/4` bề rộng làn**.
- **Hai cạnh song song hướng đường đối với `Roadedge`:** Đặt **ra ngoài `Roadedge` khoảng `1/2` bề rộng làn**.
- **Hai cạnh song song hướng đường đối với `RoadMarker`:** Đặt **sát cạnh ngay bên ngoài**, tuyệt đối không cắt qua `RoadMarker`.
- **Chọn vị trí bắt đầu gán nhãn (`Mục 3.1.3 (1)`, `V1.3`):** Điểm đầu và điểm cuối quỹ đạo thường có point cloud không đầy đủ, nên được phép bỏ qua một phần vùng đường thiếu dữ liệu ở rìa để bắt đầu gán nhãn tại vị trí bằng phẳng, yếu tố đầy đủ hơn. Hai cạnh đầu–cuối của `Goodpolygon` khi đó về cơ bản **vuông góc với hướng lưu thông của đường**.
- **Loại trừ bổ sung (`海外案例补充`):** Không gán và loại trừ bằng `Goodpolygon` đối với làn đối diện tổng thể mờ (`对向整体模糊`), vùng mép đường đứt đoạn nghiêm trọng khó suy đoán bù (`断续严重`), và vùng bản đồ nền bị méo/vặn xoắn (`点云底图扭曲`).

## Quy trình kiểm duyệt Warning Tool và tiêu chuẩn chất lượng QC

- Mở `Warning Tool` ở bảng bên phải (đóng vai trò QC checklist bắt buộc — ảnh: `assets/sop/sop_05_img_OjZodMQgjo.png`).
- Kiểm tra lần lượt từng mục cảnh báo: lỗi thật đã sửa xong → bấm **`Confirm`**; cảnh báo giả (`false alarm`) → bấm **`Ignore`**.
- Bấm **`Refresh`** để xác nhận không còn cảnh báo nào chưa xử lý. **Chỉ được nộp (submit) sau khi 100% cảnh báo đã được xác nhận.**
- Kiểm tra chéo chiếu ngược 2D (`2D Focus` / `Alt + 1`) để loại trừ lỗi cao độ bất thường trên `Roadedge` và `RoadMarker`.
- **Tiêu chuẩn KPI độ chính xác nghiệm thu (tham chiếu `300-10 v3.2.1` Phụ lục `4.1`):** Phần tử trọng yếu đạt **`≥ 99.5%`**, phần tử không trọng yếu đạt **`≥ 98%`**, và tỷ lệ đạt chuẩn tổng thể bàn giao nhà cung cấp đạt **`≥ 98%`**.
