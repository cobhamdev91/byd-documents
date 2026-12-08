# 00. Phím tắt & Hướng dẫn Thao tác Nền tảng Web

> **Nguồn:** Tổng hợp từ [`SOP Nền tảng Web`](../versions/haiwai-v1.2/sop-nen-tang.md) (cập nhật `2026-12-02`).
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md) | [Goodpolygon & Kiểm duyệt](06-goodpolygon-va-kiem-duyet.md)

---

## 1. Hai phím thiết lập BẮT BUỘC trước khi vẽ

| Phím tắt | Tính năng | Trạng thái mặc định | Lý do |
| :---: | :--- | :---: | :--- |
| **`F3`** *(hoặc `Fn + F3`)* | **Bắt dính điểm** (`Point Snapping`) | **TẮT** | Tránh vô tình hút dính đầu mút `Border` vào `Lane`. Chỉ bật tạm khi thực sự cần snap 2 đầu mút với nhau rồi tắt ngay. |
| **`R`** | **Khóa kéo cả đối tượng** (`Disable overall dragging`) | **BẬT** | Chỉ cho phép chỉnh từng điểm kiểm soát, tránh kéo nhầm làm xê dịch nguyên cả đường khi vẽ / tự kiểm tra / QC. |

---

## 2. Bảng phím tắt thường dùng (phân theo ngữ cảnh)

### 2.1 Vẽ, Cắt, Gộp & Sinh đường tự động

| Phím tắt | Công cụ | Cách dùng nhanh |
| :---: | :--- | :--- |
| **`L`** | **Polyline** (Đường gấp khúc) | Vẽ `Border`, `Roadedge`, `Lane`, `Stopline` — nhấp đúp chuột để kết thúc đường |
| **`T`** | **Polygon / Rotated Rectangle** | Chuyển đổi và vẽ đa giác (`RoadMarker`, `Goodpolygon`) hoặc hình chữ nhật xoay (mũi tên) |
| **`E`** | **Edit Mode** (Chế độ sửa) | Chọn đối tượng để chỉnh thuộc tính và hình học |
| **`Y`** | **Split Line** (Ngắt đoạn) | Chọn đường → bấm `Y` → vẽ một nét cắt ngang vị trí cần ngắt |
| **`U`** | **Merge Line** (Gộp đường) | Bấm `U` → kéo chuột trái khoanh chọn các đường cần gộp |
| **`K`** | **Generate Lane** (Tạo `Lane` tự động) | Bấm `K` → giữ `Ctrl` + click (các) `Border` bên **trái** → thả `Ctrl` → giữ `Ctrl` + click (các) `Border` bên **phải** → thả `Ctrl` để tự sinh `Lane` ở giữa |
| **`G`** | **Curve Operation** (Thao tác đường cong) | Chọn loại thao tác đường cong → chọn đối tượng → bấm `G` |
| **`M`** | **Measure Distance** (Đo khoảng cách) | Đo chiều dài/bề rộng trên BEV (ví dụ kiểm tra điều kiện `≥ 150 m`, bề rộng làn `≥ 2.5 m` / `6 m`) |
| **`O`** | **Offset Reference Line** | Tạo đường tham chiếu dịch chuyển |

### 2.2 Chỉnh hình học, Cao độ & Góc xoay

| Phím tắt / Chuột | Chức năng | Tình huống thường dùng |
| :--- | :--- | :--- |
| **`H`** | **Bám cao độ (`Snap elevation`)** | Chỉnh nhanh cao độ cho `Border`, `Roadedge`, `Lane`, `RoadMarker` *(hỗ trợ chọn hàng loạt)* |
| **`J`** | **Tự động căn giữa (`Auto-center`)** | Căn giữa nhanh vệt sơn cho `Border` *(hỗ trợ xử lý hàng loạt, rất tiện sau khi copy `Border`)* |
| **`Shift + R`** | **Đảo ngược chiều đường** | Sửa lỗi ngược thứ tự điểm (đặc biệt khi copy `Border` từ làn đối diện sang) |
| **Chuột phải vào điểm vàng** | **Thêm điểm (`Add point`)** | Chèn thêm điểm kiểm soát lên đường |
| **Chuột phải vào điểm trắng** | **Xóa điểm (`Delete point`)** | Xóa bớt điểm thừa để đường thẳng/mượt, hết zíc-zắc |
| **`Q` / `Alt + Q`** | **Xoay ngược kim đồng hồ** | Chỉnh góc hình chữ nhật xoay của `RoadMarker` |
| **`W` / `Alt + W`** | **Xoay cùng kim đồng hồ** | Chỉnh góc hình chữ nhật xoay của `RoadMarker` *(kết hợp **mũi tên lên/xuống** để tinh chỉnh độ khớp)* |
| **`Ctrl` + kéo chuột phải** | **Xoay bản đồ nền** | Xoay thẳng hướng đường trước khi vẽ `Rotated Rectangle` hoặc vẽ đoạn dài |

### 2.3 Hoàn tác, Điều hướng khung hình & Ẩn/Hiện lớp

| Phím tắt | Chức năng | Ghi chú |
| :---: | :--- | :--- |
| **`Esc`** | Hoàn tác **1 điểm** vừa chấm | Dùng khi đang vẽ dở |
| **`Ctrl + Z`** | Hoàn tác **toàn bộ đối tượng** | Dùng khi đang vẽ dở hoặc vừa thao tác xong |
| **`A` / `D`** | Khung hình **trước** / **tiếp theo** | Phát/nhảy từng frame kiểm tra ảnh camera 2D |
| **`Z`** | Ẩn/hiện kết quả gán nhãn trên **3D (BEV)** | Quan sát nền đám mây điểm sạch |
| **`Alt + \``** | Ẩn/hiện kết quả gán nhãn trên **2D** | Quan sát ảnh camera 2D sạch |
| **`Alt + 1`** | Hiện/ẩn thuộc tính đối tượng chiếu ngược trên ảnh 2D | Rà nhanh thuộc tính và lỗi lệch 2D |
| **`S`** | Mở khung đánh dấu QC (lỗi thuộc tính) | Dành cho nhân sự QC / review |

---

## 3. Giao diện nền tảng & Thanh công cụ

### 3.1 Tổng quan 6 khu vực trên màn hình web

![Tổng quan giao diện nền tảng gán nhãn](../assets/sop/sop_02_img_LI1ed7WUMo.png)

1. **Multi-view image area (7 góc camera):** `front-wide` (trước góc rộng) và `front-narrow` (trước góc hẹp) là hai góc dùng nhiều nhất.
2. **Element panel:** Bật/tắt hiển thị từng lớp đối tượng.
3. **BEV main view:** Khu vực tác nghiệp chính.
4. **Annotation toolbar:** Thanh công cụ vẽ & chỉnh sửa phía trên.
5. **Right Settings Panel:** Gồm **Settings Tool** và **Warning Tool** (QC checklist).
6. **Frame navigation bar:** Điều hướng / phát khung hình (`A` / `D`).

### 3.2 Thanh công cụ phía trên (15 nút từ trái sang phải)

![Thanh công cụ phía trên](../assets/sop/sop_03_img_doxcngNl4z.png)

1. **Box Select** *(chọn nhiều đối tượng)* · 2. **Batch Edit** *(ít dùng)* · 3. **Edit Mode (`E`)** · 4. **Polygon (`T`)** · 5. **Polyline (`L`)** · 6. **Rotated Rectangle (`T`)** · 7. **Missing-annotation Note** · 8. **Split Line (`Y`)** · 9. **Merge Line (`U`)** · 10. **Generate Lane (`K`)** · 11. **Curve Operation (`G`)** · 12. **Measure Distance (`M`)** · 13. **2D Focus** *(bật/tắt chiếu ngược vector lên ảnh 2D)* · 14. **Offset Reference Line (`O`)** · 15. **Highlight Associated Lines** *(chỉ dùng tác vụ DB)*.

### 3.3 Bảng thiết lập bên phải (`Settings Tool` & `Warning Tool`)

| Công cụ | Cài đặt & Cách dùng khuyến nghị | Giao diện |
| :--- | :--- | :---: |
| **Settings Tool** | Giữ mặc định; khi gán nhãn chủ yếu hiển thị theo **Màu sắc (`Color`)** kết hợp **Cường độ phản xạ (`Intensity`)** để nhìn rõ vạch sơn. Có thể bật **`Hide Text`** để ẩn nhãn chữ thuộc tính trên 2D/3D cho thoáng mắt. | ![Settings Tool](../assets/sop/sop_06_img_VOqPdgbLMo.png) |
| **Warning Tool** | Danh sách kiểm tra QC bắt buộc trước khi nộp:<br>1. Mở `Warning` xem từng cảnh báo.<br>2. Lỗi thật → sửa xong bấm **`Confirm`**; cảnh báo giả → bấm **`Ignore`**.<br>3. Bấm **`Refresh`** — **chỉ nộp khi toàn bộ cảnh báo đã xác nhận hết**. | ![Warning Tool](../assets/sop/sop_05_img_OjZodMQgjo.png) |

---

## 4. Quy trình tác nghiệp chuẩn (11 bước)

```mermaid
flowchart TD
    S(["Bắt đầu"]) --> A1["1. Xem lướt toàn task - Xác nhận tính hợp lệ (>= 150m)"]
    A1 --> A2["2. Xác định phạm vi gán nhãn"]
    A2 --> A3["3. Lọc tiền gán nhãn - Giữ phần tốt, xóa phần rối"]
    A3 --> A4["4. Thiết lập mặc định - TẮT F3, BẬT R"]

    A4 --> B1["5. Vẽ Border (L / J / H)"]
    B1 --> B2["6. Vẽ Roadedge (mẹo lấy cao độ trong lòng đường + H)"]
    B2 --> B3["7. Vẽ Lane (dùng K trước khi ngắt nhỏ Border)"]
    B3 --> B4["8. Rà soát cả chiều - Ngắt đoạn Border tại điểm đổi thuộc tính (Y)"]
    B4 --> B5["9. Lặp lại bước 5-8 cho các chiều còn lại"]

    B5 --> C1["10. Vẽ RoadMarker -> Stopline -> Mặt nút giao -> Goodpolygon"]
    C1 --> C2["11. Rà toàn bản đồ & xử lý hết Warning -> Nộp"]
```

---

## 5. Mẹo thao tác nhanh & Tránh 5 lỗi hay gặp nhất trên web

1. **Mẹo tránh lỗi cao độ "tàu lượn" trên `Roadedge`:**
   - Khi vẽ mới hoặc sửa lỗi cao độ hàng loạt: vẽ (hoặc dời tạm) `Roadedge` **lùi vào trong lòng mặt đường nhựa bên cạnh** → bấm **`H`** để bám chuẩn cao độ mặt đất → sau đó mới **dời ngang ra đúng mép bó vỉa/lan can**. *(Chi tiết có ảnh tại [`03-roadedge.md`](03-roadedge.md#5-mẹo-thao-tác-trên-web-sop--đối-chiếu-300-10-v321)).*
2. **Mẹo sinh `Lane` nhanh bằng phím `K`:**
   - **Đừng vội ngắt nhỏ `Border`** trước khi tạo `Lane`. Để `Border` liền mạch → dùng **`K`** sinh hàng loạt `Lane` → xong rồi mới quay lại ngắt đoạn `Border` bằng phím **`Y`** ở Bước 8.
3. **Copy `Border` từ làn ngược chiều:**
   - Rất hay quên đảo hướng → bấm ngay **`Shift + R`** rồi dùng **`J`** (căn giữa) và **`H`** (bám cao độ), và nhớ **đổi lại thuộc tính**.
4. **Vẽ nhóm mũi tên `RoadMarker` nhanh:**
   - Giữ `Ctrl` + chuột phải xoay bản đồ nền cho thẳng → vẽ chuẩn 1 mũi tên (`T`) → **copy & paste** sang các làn bên cạnh → bấm **`H`** bám cao độ → tinh chỉnh góc bằng **`Q`/`W`** và phím mũi tên lên/xuống.
5. **Thứ tự vẽ `Roadedge` vs `Lane`:**
   - Nếu `Roadedge` đồng thời là biên của `Lane` → **vẽ `Roadedge` trước** rồi mới làm `Lane`.
