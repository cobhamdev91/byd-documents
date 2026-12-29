# Quy trình Tác nghiệp Gán nhãn Thị trường Nước ngoài — Overseas Annotation SOP

> **Tài liệu gốc:** [Overseas Annotation SOP (Feishu Wiki)](https://kcnx67wcj2zy.feishu.cn/wiki/SmyVw5gL0iltwZk9mnRc8ub7nCh) — Tác giả: `chenlijun` (cập nhật ngày `2026-12-28`, đồng bộ đỉnh `0` mục `3.8.3`/`3.8.4` theo `V1.4` & bổ sung `2.3.2` tự động làm dày điểm `自动加密`).
> **Thư mục hình minh họa:** [`assets/sop/`](../../assets/sop/) (25 ảnh sạch, đã tách riêng 5 hình BEV từ bảng gốc Feishu; ảnh bảng/sơ đồ gốc lưu đối chiếu tại [`sources/feishu-raw/`](../../sources/feishu-raw/)).
> **Tài liệu đi kèm:** [`full-spec.md`](full-spec.md) | [`qa.md`](qa.md) | [Phím tắt & Thao tác Web](../../guides/00-phim-tat-va-thao-tac-web.md) | [Cổng tra cứu nhanh](../../guides/README.md).

---

## 1. Phạm vi công việc (Scope of Work)

Danh mục kiểm tra nội dung cho dự án gán nhãn vạch làn (`Border`): chi tiết quy chuẩn xem tại tài liệu [`full-spec.md`](full-spec.md) (*Quy chuẩn Gán nhãn Thị trường Nước ngoài V1.2*).

| Nhãn (`Label`) | Hình học (`Geometry`) | Nội dung cốt lõi (`Core Content`) | Minh họa (vòng tròn đỏ) |
| :--- | :--- | :--- | :---: |
| **`Border`** | Đường (`Polyline`) | **Hình học:** thứ tự điểm (hướng vẽ), bắt dính (`snapping`), cao độ (`elevation`), ngắt đoạn (`break`).<br>**Thuộc tính:** hướng (`Một chiều / Hai chiều`), loại (`type`), màu sắc (`color`), độ rộng (`width`). | ![Minh họa Border](../../assets/diagrams-vi/sop-elem-border.svg) |
| **`Roadedge`** | Đường (`Polyline`) | **Hình học:** thứ tự điểm (hướng vẽ), bắt dính (`snapping`), cao độ (`elevation`), ngắt đoạn (`break`).<br>**Thuộc tính:** loại (`type` — tất cả các loại mép đường). | ![Minh họa Roadedge](../../assets/diagrams-vi/sop-elem-roadedge.svg) |
| **`Lane`** | Đường (`Polyline`) | **Hình học:** thứ tự điểm (hướng vẽ), bắt dính (`snapping`), cao độ (`elevation`), ngắt đoạn (`break`).<br>**Thuộc tính:** hướng (`Một chiều / Hai chiều`), loại (`type`). | ![Minh họa Lane](../../assets/diagrams-vi/sop-elem-lane.svg) |
| **`Stopline`** | Đường (`Polyline`) | **Hình học:** vị trí, bắt dính vào `Border`.<br>**Thuộc tính:** loại (`type`). | ![Minh họa Stopline](../../assets/diagrams-vi/sop-elem-stopline.svg) |
| **`RoadMarker`** | Đa giác (`Polygon` — dạng mặt) | **Hình học:** thứ tự điểm (**ngược chiều kim đồng hồ**).<br>**Loại (`Type`):** Mặt nút giao (`Intersection Approach`), Vùng đảo dẫn hướng (`Channelization Surface`), Vạch qua đường (`Zebra crossing`), Khu cấm dừng (`No parking zone`), Khu chờ xe phi cơ giới (`Non-motorized vehicle waiting area`), Mặt nút giao chữ T (`T-junction facing`), Mặt nút giao vòng xuyến (`Roundabout intersection`), Đi thẳng nhường rẽ phải nước ngoài (`Overseas straight-going yield to right-turn`), Khác (`Other`). | ![Minh họa RoadMarker](../../assets/diagrams-vi/sop-elem-roadmarker.svg) |

---

## 2. Thiết lập cơ bản trên nền tảng (Platform Basic Settings)

### 2.1 Tổng quan giao diện nền tảng (Platform Interface Overview)

![Tổng quan giao diện nền tảng gán nhãn](../../assets/diagrams-vi/sop-platform-overview.svg)

1. **Khu vực ảnh đa góc nhìn (`Multi-view image area`):** Gồm 7 góc camera; `front-wide` (trước góc rộng) và `front-narrow` (trước góc hẹp) là hai góc dùng thường xuyên nhất.
2. **Bảng quản lý phần tử (`Element panel`):** Bật/tắt hiển thị trực quan của các phần tử gán nhãn.
3. **Khung nhìn chính BEV (`BEV main view`):** Khu vực tác nghiệp chính.
4. **Thanh công cụ gán nhãn (`Annotation toolbar`):** Chứa các công cụ vẽ và chỉnh sửa thường dùng.
5. **Bảng thiết lập nền tảng:** Cài đặt, cảnh báo (`Warning`), đánh dấu kiểm tra/nghiệm thu, v.v.
6. **Thanh điều hướng khung hình (`Frame navigation bar`):** Phát từng khung hình hoặc nhảy khung hình.

---

### 2.2 Thanh công cụ phía trên (Top Toolbar)

![Thanh công cụ phía trên](../../assets/diagrams-vi/sop-top-toolbar.svg)

| STT | Công cụ (`Toolbar`) | Phím tắt | Chức năng & Cách sử dụng |
| :---: | :--- | :---: | :--- |
| 1 | **Box Select** (Chọn khung) | — | Chọn một hoặc nhiều đối tượng |
| 2 | **Batch Edit** (Sửa hàng loạt) | — | Tạm thời bỏ qua; ít dùng |
| 3 | **Edit Mode** (Chế độ sửa) | `E` | Ở chế độ sửa, chọn đối tượng để chỉnh thuộc tính |
| 4 | **Polygon** (Đa giác) | `T` | Dùng vẽ Vạch qua đường (`Zebra crossing`), Mặt nút giao (`Intersection Approach`) và `Goodpolygon` |
| 5 | **Polyline** (Đường gấp khúc) | `L` | Dùng vẽ `Lane`, `Border`, `Roadedge` và `Stopline` |
| 6 | **Rotated Rectangle** (Hình chữ nhật xoay) | `T` | Khung mặc định ngang/dọc, do đó:<br>1. Giữ `CTRL` + kéo chuột phải để xoay bản đồ nền rồi vẽ.<br>2. Dùng `Q` và `W` chỉnh góc (`Q` xoay ngược kim đồng hồ, `W` xoay cùng kim đồng hồ).<br>3. Dùng phím mũi tên lên/xuống để tinh chỉnh độ khớp. |
| 7 | **Missing-annotation Note** (Ghi chú thiếu nhãn) | — | — |
| 8 | **Split Line** (Cắt/Ngắt đường) | `Y` | Chọn đường, bấm `Y`, sau đó vẽ một đường cắt ngang tại vị trí muốn ngắt |
| 9 | **Merge Line** (Gộp đường) | `U` | Bấm `U`, sau đó kéo chuột trái khoanh chọn các đường cần gộp |
| 10 | **Generate Lane** (Tạo `Lane` tự động) | `K` | 1. Bấm `K`.<br>2. Giữ `Ctrl` + click trái chọn (các) `Border` bên **trái** làn (có thể chọn nhiều `Border`, thả `Ctrl` khi xong).<br>3. Giữ `Ctrl` + click trái chọn (các) `Border` bên **phải** làn (có thể chọn nhiều `Border`, thả `Ctrl` khi xong).<br>4. Khi thả `Ctrl` lần thứ 2, hệ thống tự động sinh đường `Lane` nằm chính giữa hai bên `Border`. |
| 11 | **Curve Operation** (Thao tác đường cong) | `G` | 1. Chọn loại thao tác đường cong trước.<br>2. Chọn đối tượng cần xử lý.<br>3. Bấm `G`. |
| 12 | **Measure Distance** (Đo khoảng cách) | `M` | Đo chiều dài/bề rộng trên BEV |
| 13 | **2D Focus** | — | Bật/tắt hiển thị các vector gán nhãn chiếu ngược lên ảnh 2D |
| 14 | **Offset Reference Line** (Đường tham chiếu dịch chuyển) | `O` | — |
| 15 | **Highlight Associated Lines of Selected** | — | Chỉ dùng trong tác vụ DB; tạm bỏ qua |

---

### 2.3 Bảng thiết lập bên phải (Right Settings Panel)

#### 2.3.1 Công cụ Cảnh báo (`Warning Tool`)

Công cụ `Warning` đóng vai trò như một **danh sách kiểm tra chất lượng (QC checklist)**; bắt buộc phải rà soát từng mục một.

![Công cụ Warning Tool](../../assets/diagrams-vi/sop-warning-tool.svg)

1. Mở `Warning tool` để hiện danh sách các mục cảnh báo cụ thể.
2. Kiểm tra và sửa lần lượt từng mục. Nếu đúng là lỗi thật và đã sửa xong, bấm **`Confirm`**; nếu kiểm tra thấy là cảnh báo giả (false alarm), bấm **`Ignore`**.
3. Bấm **`Refresh`** để kiểm tra còn cảnh báo nào chưa xác nhận không. **Chỉ được nộp (submit) dữ liệu sau khi toàn bộ các mục cảnh báo đã được xác nhận.**

#### 2.3.2 Công cụ Cài đặt (`Settings Tool` — cập nhật `2026-12-28`)

1. Giữ nguyên thiết lập mặc định; khi gán nhãn, chọn kiểu hiển thị theo **màu sắc (`Color`)** *(có thể kết hợp cường độ phản xạ `Intensity` để hỗ trợ)*.
2. **Bật tính năng tự động làm dày điểm (`开启自动加密功能`)** khi tác nghiệp.
3. **Cấu hình hiển thị nhãn (`标签展示配置`):** Mode 1 = `id + nhãn` (`id+标签`) · Mode 2 = `id + nhãn + nội dung thuộc tính` (`id+标签+属性内容`); có thể dùng **`Hide Text`** để ẩn chữ khi cần thoáng màn hình.

![Công cụ Settings Tool](../../assets/diagrams-vi/sop-settings-tool.svg)

---

### 2.4 Phím tắt thường dùng (Common Shortcuts)

| Phím tắt | Chức năng | Tình huống thường dùng |
| :--- | :--- | :--- |
| **`H`** | Điều chỉnh cao độ (`Snap elevation`) | Chỉnh cao độ cho `Border`, `Roadedge`, `Lane`, `RoadMarker` |
| **`J`** | Tự động căn giữa (`Auto-center`) | Căn giữa nhanh vạch sơn cho `Border` (hỗ trợ xử lý hàng loạt) |
| **`Shift + R`** | Đảo ngược chiều đường (`Reverse line direction`) | Khi vẽ `Border` hoặc copy `Border` từ làn ngược chiều sang |
| **Click phải vào điểm vàng** | Thêm điểm (`Add point`) | Chèn thêm điểm mới lên đường |
| **Click phải vào điểm trắng** | Xóa điểm (`Delete point`) | Xóa một điểm trên đường |
| **`Q` / `ALT + Q`** | Xoay ngược chiều kim đồng hồ | Chỉnh góc hình học của `RoadMarker` |
| **`W` / `ALT + W`** | Xoay cùng chiều kim đồng hồ | Chỉnh góc hình học của `RoadMarker` |
| **`CTRL` + chuột phải** | Xoay bản đồ nền (`Rotate the base map`) | Xoay hướng bản đồ nền trước khi vẽ để thao tác thuận tiện hơn |
| **`T`** | Chuyển công cụ (`Switch tool`) | Chuyển đổi giữa các công cụ vẽ (`Polygon` / `Rotated Rectangle`) |
| **`Ctrl + Z`** | Hoàn tác 1 bước | Khi đang vẽ: hoàn tác **toàn bộ đối tượng** |
| **`ESC`** | Hoàn tác 1 bước | Khi đang vẽ: hoàn tác **1 điểm** vừa chấm |
| **`ALT + 1`** | Hiện/ẩn thuộc tính đối tượng trên ảnh | Bật/tắt hiển thị vector chiếu ngược trên ảnh 2D |
| **`S`** | Mở khung đánh dấu QC (lỗi thuộc tính) | Dành cho nhân sự QC / review |
| **`A`** | Phát lại: khung hình trước (`previous frame`) | Điều hướng khung hình |
| **`D`** | Phát lại: khung hình tiếp theo (`next frame`) | Điều hướng khung hình |
| **`F3`** *(hoặc `Fn + F3`)* | **Bắt dính điểm (`Point Snapping`)** — tự động hút và gộp 2 đỉnh khi kéo lại gần nhau | **Mặc định TẮT** khi vẽ; chỉ bật khi cần snap đầu–cuối của 2 đường với nhau |
| **`R`** | **Khóa kéo toàn bộ đối tượng (`Disable overall dragging`)** | **Mặc định BẬT** khi vẽ/tự kiểm tra/QC — khi bật chỉ chỉnh được vị trí từng điểm kiểm soát, tránh làm xê dịch cả đường |
| **`Z`** | Ẩn kết quả gán nhãn trên khung nhìn **3D** | Quan sát nền point cloud sạch |
| **`Alt + \``** | Ẩn kết quả gán nhãn trên khung nhìn **2D** | Quan sát ảnh camera 2D sạch |

---

## 3. Quy trình Gán nhãn Phần tử & Kịch bản (Element & Scenario Annotation SOP)

**Quy trình tác nghiệp khuyến nghị:**

1. Xem lướt toàn bộ task, xác nhận tính hợp lệ →
2. Xác định phạm vi gán nhãn →
3. Đánh giá dữ liệu tiền gán nhãn (`pre-annotation`): giữ phần dùng được, xóa phần lộn xộn →
4. Thiết lập nền tảng: **tắt bắt dính điểm (`F3`)**, **bật khóa kéo toàn bộ đối tượng (`R`)** →
5. Gán `Border` (đảm bảo hình học & thuộc tính) →
6. Gán `Roadedge` (tập trung kiểm soát cao độ) →
7. Gán `Lane` (tập trung topo & loại làn) →
8. Rà soát tổng thể chiều đang làm, kiểm tra vị trí cần ngắt `Border` →
9. Lặp lại các bước trên cho các chiều đường còn lại →
10. Vẽ `RoadMarker` → `Stopline` → Mặt nút giao (`Intersection Approach`) → `Goodpolygon` →
11. Rà soát toàn bản đồ và xử lý hết các mục `Warning` → Kết thúc.

```mermaid
flowchart TD
    S(["Bắt đầu"]) --> A1["1. Xem lướt toàn bộ task - Xác nhận tính hợp lệ"]
    A1 --> A2["2. Xác định phạm vi gán nhãn"]
    A2 --> A3["3. Đánh giá tiền gán nhãn - Giữ phần tốt, xóa phần lỗi"]
    A3 --> A4["4. Cài đặt nền tảng - TẮT bắt dính F3, BẬT khóa kéo R"]

    A4 --> B1["5. Gán Border - Hình học và thuộc tính"]
    B1 --> B2["6. Gán Roadedge - Trọng tâm cao độ"]
    B2 --> B3["7. Gán Lane - Trọng tâm topo và loại làn"]
    B3 --> B4["8. Rà soát chiều này - Ngắt đoạn Border bằng phím Y"]
    B4 --> B5["9. Lặp lại bước 5-8 cho các chiều đường còn lại"]

    B5 --> C1["10a. Vẽ RoadMarker"]
    C1 --> C2["10b. Vẽ Stopline"]
    C2 --> C3["10c. Vẽ Mặt nút giao"]
    C3 --> C4["10d. Vẽ Goodpolygon"]
    C4 --> C5["11. Rà soát toàn bản đồ và xử lý hết Warning"]
    C5 --> E(["Kết thúc / Nộp"])
```

---

### 3.1 Kiểm tra tính hợp lệ của tác vụ (Task Validity Check)

| Kịch bản không hợp lệ (`Invalid Scenario`) | Hình minh họa | Mô tả chi tiết |
| :--- | :--- | :--- |
| **Phạm vi tác nghiệp liên tục ngắn hơn `150 m`** *(hiện là trường hợp không hợp lệ phổ biến nhất trong gán nhãn nước ngoài)* | — | Dùng công cụ đo (`M`) đo chiều dài phần bản đồ nền đám mây điểm tác nghiệp được (dọc theo quỹ đạo). Ngưỡng `150 m` không cần quá cứng nhắc, cho phép sai số vài mét. *Lưu ý:* Với cua gắt, rẽ trái/phải và quay đầu, đo dọc theo cung tròn. |
| **Bản đồ nền có khu vực chồng tầng theo phương thẳng đứng (nhiều tầng)** | ![Bản đồ nền chồng tầng](../../assets/diagrams-vi/sop-invalid-overpass.svg) | Bản đồ nền không được chứa các tuyến đường cắt/chồng tầng lên nhau. |
| **Đi vào bãi đỗ xe** | — | Xe thu thập đi vào bãi đỗ xe nổi hoặc hầm đỗ xe ngầm trong quá trình thu thập. |
| **Các kịch bản khác** | — | Xem thêm danh mục đầy đủ tại Mục 1 của [`full-spec.md`](full-spec.md). |

---

### 3.2 Xác định phạm vi gán nhãn (Define the Annotation Scope)

1. **Vùng bản đồ nền hợp lệ** (khu vực có đám mây điểm và độ tin cậy cao).
2. **Vùng đường hợp lệ** (nằm trong phạm vi mặt đường).
3. **Xác định chiều không có quỹ đạo** (làn đối diện) có cần gán nhãn hay không.

---

### 3.3 Thiết lập nền tảng & Xóa dữ liệu lỗi (Platform Configuration & Invalid Data Deletion)

> - Kiểm tra các phần tử tiền gán nhãn (`pre-annotated`) bên trong `Goodpolygon` được giữ lại: **xóa các đường bị rối/lệch**, **giữ lại các đường dùng được**.
> - Chọn một chiều đường để bắt đầu làm. Trong khi làm, đảm bảo **"Khóa kéo toàn bộ đối tượng" (`R`) đang BẬT** và **"Bắt dính điểm" (`F3` / `Fn + F3`) đang TẮT** để tránh vô tình làm hỏng dữ liệu.

---

### 3.4 Vẽ `Border` (Border Drawing)

> 1. Đi theo hướng quỹ đạo để kiểm tra và chỉnh sửa `Border` trên đoạn đường; hoặc dùng công cụ `Polyline` (phím **`L`**) để vẽ `Border` và nhấp đúp để kết thúc. Gán thuộc tính `Border` ngay sau khi vẽ xong từng đường.
> 2. Dùng **"Tự động căn giữa" (`J`)** và **"Bám cao độ" (`H`)** khi cần chỉnh nhanh (hỗ trợ chọn hàng loạt).
> 3. Sau khi hoàn tất `Border` của một chiều, kiểm tra nhanh trên khung nhìn 2D để đảm bảo không có lỗi khớp 2D.

#### 3.4.1 Phương pháp vẽ (`Drawing Methods`)

1. **Kết hợp 3 cách vẽ `Border` tùy đặc thù kịch bản và thói quen:**
   - **Cách 1:** Kiểm tra kết quả tiền gán nhãn — giữ lại phần dùng được, xóa và vẽ lại phần không dùng được.
   - **Cách 2:** Vẽ từng `Border` từ đầu đến cuối theo hướng xe chạy *(nhược điểm: phải chỉnh tỷ lệ zoom, có thể tốn thời gian)*.
   - **Cách 3:** Vẽ `1` `Border` rồi **copy** sang các đường còn lại *(nhược điểm: với đường không song song cần chỉnh thủ công)*. Kết hợp dùng **"Tự động căn giữa" (`J`)**; các điểm hình học của đường copy sẽ sáng nổi — **nhớ sửa lại thuộc tính**.
2. **Khi đặt điểm hình học cho `Border`:** Đặt điểm rơi vào đúng **vệt sơn** nhiều nhất có thể để tránh vẽ lệch; giữ đường thật **mượt**, không lắc qua lắc lại (zíc-zắc).

| Mô tả | Hình minh họa |
| :--- | :--- |
| **Vạch nét đứt:** đặt điểm hình học rơi vào đúng các vệt sơn nhiều nhất có thể | ![Đặt điểm lên vệt sơn nét đứt](../../assets/diagrams-vi/sop-border-points-and-zigzag.svg) |
| **Ví dụ sai:** `Border` bị lượn zíc-zắc qua lại.<br>**Cách sửa:** xóa bớt một số điểm hình học để đường thẳng mượt hơn | ![Ví dụ sai Border bị zíc-zắc](../../assets/diagrams-vi/sop-border-points-and-zigzag.svg) |

#### 3.4.2 Yêu cầu ngắt đoạn (`Split Requirements`)

1. Phải ngắt `Border` tại vị trí thay đổi thuộc tính: **hướng, loại, màu sắc, độ rộng**.
2. Ngắt tại vị trí thay đổi số lượng vạch (ví dụ vạch kép chuyển thành vạch đơn).
3. **Cua chữ U (`U-shaped bend`):** Phải ngắt đoạn tại đỉnh vòng cua chữ U.
4. **Không cần ngắt đoạn** tại vị trí vạch nét liền chuyển sang vạch biên đảo dẫn hướng (`channelization line`); thuộc tính vẫn giữ là **Nét liền (`Solid Line`)**.

#### 3.4.3 Các lỗi thường gặp (`Common Errors`)

##### 3.4.3.1 Lỗi cao độ (`Elevation Error`)
*(Mục này trong tài liệu gốc chỉ để đánh số `1）` làm đầu mục.)*

##### 3.4.3.2 Lỗi ngược thứ tự điểm `Border` (`Border Point-Order Error`)
Vẽ từng điểm thường ít sai, nhưng rất dễ sai khi **copy `Border` từ làn ngược chiều sang làn này**. Dùng phím **`Shift + R`** để đảo ngược chiều đường.

![Ví dụ lỗi ngược chiều điểm Border](../../assets/diagrams-vi/sop-border-order-dir-snap.svg)

##### 3.4.3.3 Thuộc tính hướng của `Border` (`Border Attribute — Direction`)
Chú ý kỹ `Border` phân tách hai chiều xe chạy để phán đoán chính xác là **Một chiều (`One-way`)** hay **Hai chiều (`Bidirectional`)**.

![Phân biệt hướng One-way và Bidirectional](../../assets/diagrams-vi/sop-border-order-dir-snap.svg)

##### 3.4.3.4 Lỗi bắt dính — Thiết lập mặc định đúng (`Snapping Issues — Set the Defaults Properly`)
1. Chú ý **bắt dính điểm đầu/cuối** của hai đoạn đường tại vị trí đổi loại `Border`.

   ![Bắt dính đầu cuối tại điểm đổi loại Border](../../assets/diagrams-vi/sop-border-order-dir-snap.svg)

2. **Cách xử lý chuẩn:**
   - Phím **`F3`** *(hoặc `Fn + F3`)* bật/tắt bắt dính điểm. Khi bật, kéo đầu mút sẽ tự động hút vào đầu mút đường khác gần đó. Do đó **mặc định TẮT khi vẽ** để tránh vô tình hút nhầm giữa `Border` và `Lane`; chỉ bấm `F3` khi thực sự cần snap.
   - Phím **`R`** khóa kéo cả đối tượng. Nếu tắt bảo vệ này, kéo đường đang chọn sẽ làm dịch chuyển nguyên cả đường. Do đó **mặc định BẬT khi vẽ** — đặc biệt khi tự kiểm tra, QC và review; chỉ tắt tạm khi cần dời cả đường rồi bật lại ngay.

---

### 3.5 Vẽ `Roadedge` (Roadedge Drawing)

> Sau khi hoàn tất `Border`, bắt đầu vẽ `Roadedge` cho chiều đường này. Thông thường cạnh `Roadedge` có `Border` đồng dạng: có thể trực tiếp **`[copy Border → paste → dời cả đường ra vị trí hợp lý → tự động bám cao độ (H) → kiểm tra và tinh chỉnh từng khung hình]`**, hoặc vẽ mới bằng công cụ `Polyline` (`L`).

- **Công cụ hình học:** `Polyline` (`L`).
- **Thuộc tính:** `Flat curb` (Mép đường phẳng) / `Height-varying curb` (Mép đường có thay đổi cao độ).
- **Vấn đề cốt lõi:** **Lỗi cao độ (`elevation errors`)** là lỗi trọng tâm nhất của `Roadedge`.
  - **Khi vẽ lần đầu:** Vẽ đường **nằm lùi vào trong mặt đường nhựa bên cạnh trước** → bấm **`H`** để tự động bám đúng cao độ mặt đất → sau đó mới **dời ngang ra đúng vị trí mép đường thực tế**.

    ![Mẹo vẽ Roadedge trong lòng đường để lấy cao độ rồi dời ra mép](../../assets/diagrams-vi/sop-roadedge-elevation-trick.svg)

    *Lý do:* `Roadedge` thường có độ cao (bó vỉa/lan can), trong khi yêu cầu là bám sát chân tiếp giáp mặt đất. Nếu vẽ thẳng ngay lên mép bó vỉa, điểm hình học dễ bám lên phần nhô cao gây gợn sóng cao độ.
  - **Khi chỉnh sửa lỗi cao độ:**
    - Lỗi cao độ tại **1 điểm đơn lẻ**: chỉnh thủ công điểm đó.
    - Lỗi cao độ **hàng loạt (lỗi cao độ hệ thống)**: dời ngang `Roadedge` vào lòng đường, bấm `H` bám lại cao độ, cao độ chuẩn rồi mới dời trả về đúng mép đường.

    *Lý do:* Tọa độ XY đã khớp nhưng vị trí khớp lại có chênh lệch cao độ; do lỗi bắt dính cao độ, đường có thể xuất hiện lỗi cao độ gợn sóng dạng tàu lượn siêu tốc (`roller-coaster`).

    ![Lỗi cao độ tàu lượn trên Roadedge](../../assets/diagrams-vi/sop-roadedge-elevation-trick.svg)

- **Lưu ý thứ tự vẽ:**
  1. Nếu `Roadedge` đồng thời là biên của `Lane` → **vẽ `Roadedge` trước**, rồi mới làm `Lane`.
  2. Nếu `Roadedge` không phải biên của `Lane` → thứ tự giữa `Roadedge` và `Lane` không quan trọng.

---

### 3.6 Vẽ `Lane` (Lane Drawing)

> 1. Sau khi xong `Border` và `Roadedge`, bắt đầu làm `Lane` (đường tâm làn):
>    - **a.** Nếu đoạn đường thẳng và dữ liệu tiền gán nhãn tốt: tái sử dụng bằng cách dời cả đường vào giữa làn rồi bấm `H` bám cao độ; xong cả chiều thì rà soát lỗi thiếu/sai và thuộc tính `Lane`.
>    - **b.** Nếu đoạn đường phức tạp và dữ liệu tiền gán nhãn rối: xóa đi và dùng công cụ **Tạo `Lane` hàng loạt (`Generate Lane`, phím `K`)**. *Mẹo:* Để dùng phím `K` hiệu quả nhất, **chưa vội ngắt nhỏ các `Border` biên trong lúc đang tạo `Lane`**.
> 2. Sau khi sinh `Lane`, kiểm tra toàn bộ vị trí cần **kết nối topo** hoặc **ngắt đoạn** để chỉnh sửa.

#### 3.6.1 Phương pháp vẽ (`Drawing Methods`)
- Tái sử dụng kết quả tiền gán nhãn, kiểm tra và sửa lại.
- Dùng phím **`K`** (`Generate Lane`) để sinh hàng loạt `Lane` từ `Border` trái/phải.
- Vẽ thủ công bằng công cụ `Polyline` (`L`).
- Với đoạn đường thẳng dài: **copy 1 `Border`**, dời vào chính giữa làn, rồi **đổi thuộc tính thành `Lane`**.

#### 3.6.2 Yêu cầu hình học (`Geometry Requirements`)
1. Các đường `Lane` không được cắt nhau *(trừ trường hợp giao cắt topo `N → M` theo spec)*.
2. Mỗi `Lane` phải nằm **chính giữa** làn đường của nó.
3. Tại vị trí thay đổi số làn, phải tạo kết nối **topo** tương ứng.

#### 3.6.3 Yêu cầu ngắt đoạn (`Split Requirements`)
1. Vị trí đổi thuộc tính làn: `type`, `direction`.
2. Vị trí thay đổi topo làn: `1 tách nhiều` hoặc `nhiều gộp 1`.

---

### 3.7 Xác nhận tổng thể `Border`, `Roadedge` & `Lane` (Overall Confirmation)

> 1. Sau khi vẽ xong toàn bộ `Border`, `Roadedge` và `Lane` của một chiều, rà soát tổng thể các `Border` và **ngắt đoạn (`Y`)** tại tất cả các vị trí bắt buộc phải ngắt.
> 2. Lặp lại các bước `3.4 – 3.6` cho các chiều đường còn lại.

---

### 3.8 Vẽ `RoadMarker` (RoadMarker Drawing)

> Sau khi hoàn tất `Border`, `Roadedge` và `Lane` cho mọi chiều đường, bắt đầu vẽ các phần tử `RoadMarker` trong phạm vi *(trừ Mặt nút giao + Vạch dừng)*. Sau khi vẽ xong, **bắt buộc kiểm tra lại độ chính xác cao độ**.

- **Công cụ vẽ:** `Polygon` hoặc `Rotated Rectangle` (hình chữ nhật xoay).
- **Quy tắc chung:** Mọi `RoadMarker` đều vẽ **ngược chiều kim đồng hồ**. Các đối tượng vẽ bằng hình chữ nhật xoay có mũi tên chỉ hướng phải **hướng theo chiều xe chạy**.

#### 3.8.1 Nhóm Mũi tên (`Arrow Types`)
- **Công cụ:** `Rotated Rectangle` (hình chữ nhật xoay).
- **Cách vẽ nhanh:** Vẽ trước 1 mũi tên → copy và dán sang ngang → bấm **`H`** đảm bảo đúng cao độ → chỉnh kích thước và góc xoay (`Q`/`W`) cho từng khung.

#### 3.8.2 Vẽ Vạch qua đường (`Zebra Crossing Drawing`)
- **Công cụ:** `Polygon`.
- **Yêu cầu:**
  1. **Điểm `0` và điểm `1`** phải **song song với các vạch sọc của vạch ngựa vằn**, vẽ **ngược chiều kim đồng hồ**.
  2. Tuân thủ nguyên tắc **"thấy gì vẽ nấy"** — không tự suy diễn phần bị thiếu; tránh vẽ nghiêng lệch.

![Vẽ vạch qua đường ngựa vằn](../../assets/diagrams-vi/sop-roadmarker-polygons.svg)

#### 3.8.3 Vẽ Vùng đảo dẫn hướng (`Channelization Surface Drawing` — đồng bộ `2026-12-23`)
- **Công cụ:** `Polygon`.
- **Yêu cầu:** Đặt **điểm `0` tại góc trên bên trái tương đối theo hướng lưu thông thực tế của đường** *(cập nhật đồng bộ `V1.4` ngày `2026-12-23`)*, vẽ **ngược chiều kim đồng hồ**; vẽ bám theo **mép ngoài của vạch dẫn hướng** để mặt đa giác bao trọn vạch sơn.

![Vẽ vùng đảo dẫn hướng](../../assets/diagrams-vi/sop-roadmarker-polygons.svg)

#### 3.8.4 Khu vực cấm dừng đỗ (`No-Parking Zone` — đồng bộ `2026-12-23`)
- **Công cụ:** `Polygon`.
- **Yêu cầu:** Vẽ **ngược chiều kim đồng hồ**, đặt **điểm `0` ở góc trên bên trái tương đối theo hướng lưu thông thực tế của đường** *(lưu ý: nếu khu cấm dừng nằm trên làn đối diện đi xuống, góc trên bên trái theo hướng làn đó sẽ nằm ở góc dưới-phải trên màn hình BEV)*; gặp trường hợp đặc biệt cần kịp thời báo cáo.

![Vẽ khu vực cấm dừng đỗ](../../assets/diagrams-vi/sop-roadmarker-polygons.svg)

---

### 3.9 Vẽ Mặt nút giao & Vạch dừng (Intersection Approach & Stopline Drawing)

#### 3.9.1 Vẽ Vạch dừng (`Stopline Drawing`)
- **Công cụ:** `Polyline` (phím **`L`**).
- **Yêu cầu hình học:**
  1. Không bắt buộc hướng vẽ nghiêm ngặt; thông thường vẽ từ **trái sang phải**.
  2. Khi có 2 vạch trở lên *(như vạch giảm tốc nhường đường / vạch dừng nước ngoài)*, vẽ **vạch đầu tiên theo chiều xe chạy** (vạch gần xe Ego nhất).

#### 3.9.2 Vẽ Mặt nút giao (`Intersection Approach Drawing`)
- **Công cụ:** `Polygon`.
- **Yêu cầu:**
  - Vẽ **ngược chiều kim đồng hồ**, **điểm `0` ở góc trên bên trái theo hướng quỹ đạo đi qua**.
  - Phải **bao gồm các vạch qua đường (`zebra crossing`) và khu chờ xe phi cơ giới**, nhưng **KHÔNG bao gồm `Stopline`**.
  - **Điểm đầu và điểm cuối không được trùng nhau.**

![Ví dụ Mặt nút giao vẽ đúng](../../assets/diagrams-vi/sop-intersection-ok-vs-errors.svg)

- **Các loại kịch bản Mặt nút giao:**
  - **Mặt nút giao thường (`Regular intersection approach`):** Từ 2 tuyến đường khác chiều trở lên giao nhau tại một khu vực, xe có thể đổi đường và đổi hướng.
  - **Mặt nút giao vòng xuyến (`Roundabout intersection`).**
  - **Mặt nút giao chữ T (`T-junction facing`).**
- **Lưu ý lỗi phổ biến:** Tại các cảnh **không được phép rẽ trái/rẽ phải**, kể cả có đèn giao thông và vạch ngựa vằn cũng **không gán Mặt nút giao**.

| Loại lỗi (`Error Category`) | Hình minh họa |
| :--- | :--- |
| **Lỗi thứ tự điểm:** vẽ nhầm theo chiều kim đồng hồ | ![Lỗi vẽ cùng chiều kim đồng hồ](../../assets/diagrams-vi/sop-intersection-ok-vs-errors.svg) |
| **Điểm đầu và điểm cuối trùng nhau** | ![Lỗi trùng điểm đầu cuối](../../assets/diagrams-vi/sop-intersection-ok-vs-errors.svg) |
| **Mặt nút giao không khít:** vẽ cách quá xa `Stopline` | ![Lỗi mặt nút giao xa Stopline](../../assets/diagrams-vi/sop-intersection-ok-vs-errors.svg) |
| **Vẽ thừa Mặt nút giao:** Tại cảnh không thể rẽ trái/rẽ phải thì không cần Mặt nút giao và không cần ngắt `Lane` — vẽ `Lane` xuyên thẳng qua vạch ngựa vằn | ![Lỗi vẽ thừa mặt nút giao](../../assets/diagrams-vi/sop-intersection-ok-vs-errors.svg) |

---

### 3.10 `Goodpolygon` (Khung phạm vi hợp lệ)

Mỗi tác vụ có **tối đa MỘT `Goodpolygon`** (khung phạm vi hợp lệ). Nói đơn giản, khung này bao quanh kết quả gán nhãn; dữ liệu nằm bên trong và cắt qua khung là dữ liệu hợp lệ được đảm bảo độ chính xác bởi người gán nhãn.

1. **Công cụ vẽ:** `Polygon`, vẽ **ngược chiều kim đồng hồ**.
2. **Yêu cầu khoảng cách vẽ:**
   - **a. Hai đầu vuông góc với hướng đường (kể cả vị trí khuyết/hõm):** Phải **cắt qua** `Border`, `Roadedge` và `Lane`, và **KHÔNG được cắt qua bất kỳ phần tử `RoadMarker` nào**.
   - **b. Hai cạnh song song với hướng đường:**
     - **i.** Đối với `Border` / `Lane`: đặt **ra ngoài `Border` khoảng `1/4` bề rộng làn**;
     - **ii.** Đối với `Roadedge`: đặt **ra ngoài `Roadedge` khoảng `1/2` bề rộng làn**;
     - **iii.** Đối với `RoadMarker`: đặt **sát cạnh ngay bên ngoài, không cắt qua**.
