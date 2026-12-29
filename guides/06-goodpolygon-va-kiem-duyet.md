# 06. Phạm vi hợp lệ, `Goodpolygon` & Kiểm duyệt (QC — V1.5)

> **Nguồn:** Tổng hợp từ [`haiwai-v1.5/changes.md`](../versions/haiwai-v1.5/changes.md) (`Case V1.5`, `2026-12-17`), bản nền [`haiwai-v1.4/full-spec.md`](../versions/haiwai-v1.4/full-spec.md) (`Mục 1`, `3.1.1`, `3.1.2`, `3.1.3`), [`haiwai-v1.2/sop-nen-tang.md`](../versions/haiwai-v1.2/sop-nen-tang.md) (`Mục 2.3.1`, `3.1`, `3.2`, `3.10`).
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md) | [Phím tắt & Thao tác Web](00-phim-tat-va-thao-tac-web.md)

---

## 1. Bước 1: Đánh giá tính hợp lệ của Task (`有效性判定`)

Trước khi bắt tay vào vẽ, **bắt buộc** kiểm tra xem task có rơi vào **bất kỳ tiêu chí không hợp lệ nào** dưới đây hay không. Nếu có → đánh dấu tác vụ **Không hợp lệ (`无效数据`)**, chọn đúng lý do và **nộp (submit) trực tiếp**, không cần gán nhãn.

| STT | Tiêu chí không hợp lệ | Cách kiểm tra nhanh trên web |
| :---: | :--- | :--- |
| 1 | **Phạm vi tác nghiệp liên tục `< 150 m`** *(phổ biến nhất ở dữ liệu nước ngoài; lưu ý bản cũ `300-10` là `< 180 m`)* | Bấm phím **`M`** (Measure Distance) đo chiều dài phần bản đồ nền đám mây điểm tác nghiệp được dọc theo quỹ đạo. Cho phép sai số vài mét; với cua gắt, rẽ trái/phải, quay đầu thì **đo dọc theo cung tròn**. |
| 2 | **Bản đồ nền chồng tầng thẳng đứng** | Bản đồ nền xuất hiện các tuyến đường cắt/chồng nhiều tầng lên nhau (cầu vượt/hầm chồng tầng).<br>![Bản đồ nền chồng tầng](../assets/diagrams-vi/sop-invalid-overpass.svg) |
| 3 | **Quỹ đạo chủ yếu trong bãi đỗ xe** | Xe thu thập đi vào bãi đỗ xe nổi trên mặt đất hoặc hầm đỗ xe ngầm. |
| 4 | **Lệch ánh xạ (`映射偏离`)** | Đối tượng khớp với ảnh BEV nhưng khi bật `2D Focus` / `Alt + 1` chiếu sang ảnh 2D bị lệch vị trí rõ rệt. |
| 5 | **Vạch làn không rõ ràng (`车道线不清晰`)** | Không thể nhận diện đặc trưng các vạch làn then chốt *(chưa chắc chắn thì phản hồi trao đổi trước)*. |
| 6 | **Thiếu đám mây điểm nghiêm trọng (`点云缺失严重`)** | Tỷ lệ thiếu hụt đám mây điểm tại vùng lõi **vượt quá `30%`**. |
| 7 | **Xe thu thập đi ngược chiều (`采集车逆行`)** | Hướng di chuyển của xe thu thập ngược với chiều lưu thông quy định của đường. |
| 8 | **Xe thu thập vi phạm luật giao thông (`采集车违规行驶`, `Case V1.5`)** | Ví dụ mặt đường chỉ cho phép rẽ phải nhưng xe thu thập rẽ trái → **Task không hợp lệ (`任务无效`)**. |
| 9 | **Vấn đề chất lượng nghiêm trọng khác** | Các lỗi đã được thẩm định kỹ thuật xác nhận. |

---

## 2. Bước 2: Xác định Phạm vi gán nhãn & Làn đối diện (`Mục 3.1.1 – 3.1.2`)

### 2.1 Hai điều kiện đồng thời (BẮT BUỘC)
Chỉ gán nhãn đối tượng nằm **đồng thời** trong cả 2 vùng sau:
1. **Vùng bản đồ nền hợp lệ:** Khu vực có **màu xám đậm** trên BEV (độ tin cậy đám mây điểm cao). Vùng màu **xám trắng hoặc đen** là không hợp lệ.

   ![Vùng bản đồ nền hợp lệ và không hợp lệ](../assets/diagrams-vi/spec-scope-valid-area.svg)

2. **Vùng đường hợp lệ:** Khu vực nằm bên trong **mép trong của hai dải cách ly vật lý hai bên** (hộ lan, dải cây xanh, bụi cây...). Ngoài dải cách ly vật lý thì **không** gán.

   ![Vùng đường hợp lệ bên trong cách ly vật lý](../assets/diagrams-vi/spec-scope-valid-area.svg)

### 2.2 Quy tắc xử lý làn đối diện (chiều không có quỹ đạo)

| Loại ngăn cách giữa hai chiều | Đặc trưng làn đối diện **Rõ ràng** | Đặc trưng làn đối diện **Không rõ ràng** |
| :--- | :--- | :--- |
| **Cách ly bằng vạch kẻ** *(đa số là rõ)* | **Gán nhãn** (phần nằm trong vùng hợp lệ) và bao gồm trong `Goodpolygon` | **Không gán**, dùng `Goodpolygon` **loại trừ** |
| **Cách ly cứng vật lý** (dải phân cách, lan can) | **Gán nhãn**, dùng `Goodpolygon` **bao gồm** phạm vi làn đối diện | **Không gán**, dùng `Goodpolygon` **loại trừ** |

- **Trường hợp rõ / mờ xen kẽ ngắt quãng — Ngưỡng `50 m`:**
  - Từng đoạn rõ ràng liên tục **`≥ 50 m`** → **gán nhãn** đoạn đó và dùng `Goodpolygon` bao gồm phần đã gán.
  - Từng đoạn rõ ràng liên tục **`< 50 m`** → **không gán** đoạn đó.
  - Nếu **tất cả** các đoạn rõ đều `< 50 m` → bỏ toàn bộ làn đối diện và loại trừ bằng `Goodpolygon`.

### 2.3 Chọn vị trí bắt đầu gán nhãn & Bảng lõi 6 lớp đối tượng (`Mục 3.1.3`, `V1.3`)

- **Chọn vị trí bắt đầu / kết thúc (`3.1.3 (1)`, `V1.3`):** Vì đám mây điểm tại đầu bắt đầu và đầu kết thúc quỹ đạo thường không đầy đủ, được phép **bỏ qua phần rìa thiếu dữ liệu** và chọn vị trí bắt đầu gán nhãn có yếu tố đầy đủ, bằng phẳng nhất. Khi đó hai cạnh đầu–cuối của `Goodpolygon` về cơ bản **vuông góc với hướng lưu thông của đường**.
- **Loại trừ bổ sung theo `海外案例补充` (`Case V1.5`):** **Không gán nhãn và loại trừ bằng `Goodpolygon`** đối với: (1) làn đối diện tổng thể mờ không rõ (`对向整体模糊`); (2) vùng mép đường đứt đoạn nghiêm trọng khó suy đoán bù (`断续严重`); (3) vùng bản đồ nền bị méo/vặn xoắn (`点云底图扭曲`).
- **6 lớp đối tượng lõi (`3.1.3 (2)` — khôi phục từ Feishu Sheet V1.4):**
  - `Border` (`Polyline`): hướng vẽ, chính xác, snap, cao độ, ngắt đoạn; thuộc tính `direction`, `type`, `color`, `width`.
  - `Roadedge` (`Polyline`): hướng vẽ, chính xác, snap, cao độ, ngắt đoạn; thuộc tính `type`.
  - `Lane` (`Polyline`): hướng vẽ, vị trí, snap, cao độ, ngắt đoạn; thuộc tính `direction`, `type`.
  - `Stopline` (`Polyline`): vị trí, chính xác; thuộc tính `type`.
  - `RoadMarker (Polygon)`: ngược kim đồng hồ, chính xác; gồm 7 loại mặt + `Khác`.
  - `RoadMarker (Rotated Rectangle)`: ngược kim đồng hồ, hướng khung, chính xác; gồm nhóm mũi tên & ký hiệu mặt đất.

---

## 3. Bước 3: Quy tắc vẽ `Goodpolygon` (`SOP Mục 3.10`)

Mỗi tác vụ có **tối đa MỘT `Goodpolygon`** duy nhất. Dữ liệu nằm bên trong và cắt qua khung này là dữ liệu hợp lệ do người gán nhãn đảm bảo độ chính xác.

- **Công cụ & hướng vẽ:** Công cụ **`Polygon` (`T`)**, vẽ **ngược chiều kim đồng hồ**.
- **Quy tắc khoảng cách bắt buộc:**

| Vị trí cạnh của `Goodpolygon` | Yêu cầu chính xác |
| :--- | :--- |
| **Hai đầu vuông góc với hướng đường** *(kể cả chỗ khuyết/hõm)* | • **PHẢI cắt qua** `Border`, `Roadedge` và `Lane`.<br>• **KHÔNG ĐƯỢC cắt qua** bất kỳ phần tử `RoadMarker` nào. |
| **Hai cạnh song song hướng đường — với `Border` / `Lane`** | Đặt **ra ngoài `Border` khoảng `1/4` bề rộng làn**. |
| **Hai cạnh song song hướng đường — với `Roadedge`** | Đặt **ra ngoài `Roadedge` khoảng `1/2` bề rộng làn**. |
| **Hai cạnh song song hướng đường — với `RoadMarker`** | Đặt **sát cạnh ngay bên ngoài**, tuyệt đối **không cắt qua** `RoadMarker`. |

![Quy tắc khoảng cách và chiều vẽ Goodpolygon ngược chiều kim đồng hồ](../assets/diagrams-vi/goodpolygon-margins.svg)

---

## 4. Bước 4: Checklist kiểm duyệt (`Warning Tool`) & Trước khi nộp

Trước khi nhấn nộp (submit), rà soát đủ 6 bước sau:

1. **Rà soát `Warning Tool`** (bảng bên phải màn hình):
   - Sửa lần lượt từng mục cảnh báo.
   - Đúng lỗi và đã sửa xong → bấm **`Confirm`**.
   - Kiểm tra xác nhận là cảnh báo giả → bấm **`Ignore`**.
   - Bấm **`Refresh`** cho tới khi **0 cảnh báo chưa xử lý** (bắt buộc 100% cảnh báo đã xác nhận).
2. **Kiểm tra chiếu ngược 2D (`2D Focus` / `Alt + 1`):** Bảo đảm không có lỗi cao độ (nhất là `Roadedge` dạng tàu lượn, và các điểm của `RoadMarker` / Mặt nút giao).
3. **Kiểm tra hướng điểm:**
   - `Border`, `Roadedge`, `Lane` → **khớp hướng xe chạy** (dùng `Shift + R` nếu ngược).
   - `RoadMarker` đa giác & `Goodpolygon` → **ngược chiều kim đồng hồ**; điểm đầu và điểm cuối của Mặt nút giao **không trùng nhau**.
   - *(Riêng bản 300-10 v3.2.1)* `Slot` chỗ đỗ xe → **4 điểm theo chiều kim đồng hồ**, cạnh `0-1` là lối vào.
4. **Kiểm tra ngắt đoạn & bắt dính (`snap`):**
   - Đã ngắt `Border` (`Y`) tại mọi điểm đổi thuộc tính / đổi đơn↔kép / đỉnh chữ U và snap đầu–cuối.
   - Đã nối chặt (`snap`) mọi điểm tách/nhập topo của `Lane` (góc kẹp `< 45°`).
   - Tại ngã rẽ có 2 `Roadedge` ngược chiều nhau → đã ngắt đôi ở giữa với khe hở **`≤ 40 cm`**.
5. **Kiểm tra `Goodpolygon`:** Tối đa 1 khung, ngược kim đồng hồ, không cắt `RoadMarker`.
6. **Xác nhận không bỏ sót đối tượng tiền gán nhãn lỗi** còn sót bên trong `Goodpolygon`.

> **Tiêu chuẩn KPI độ chính xác nghiệm thu (tham chiếu `300-10 v3.2.1` Phụ lục `4.1`):** Phần tử trọng yếu đạt **`≥ 99.5%`**, phần tử không trọng yếu đạt **`≥ 98%`**, tỷ lệ đạt chuẩn bàn giao tổng thể của nhà cung cấp đạt **`≥ 98%`**.

