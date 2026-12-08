# Quy trình tác nghiệp nền tảng Web và phím tắt gán nhãn BYD (Overseas SOP)

Nguồn gốc: `versions/haiwai-v1.2/sop-nen-tang.md` và `guides/00-phim-tat-va-thao-tac-web.md` (cập nhật `2026-12-02`).

## Cài đặt nền tảng web bắt buộc trước khi gán nhãn

- **Phím `F3` (hoặc `Fn + F3`) — Bắt dính điểm (`Point Snapping`):** Bắt buộc để **MẶC ĐỊNH TẮT** khi vẽ để tránh vô tình hút nhầm đầu mút giữa `Border` và `Lane`; chỉ bật tạm khi cần snap đầu–cuối 2 đường tại điểm đổi thuộc tính hoặc nối topo, xong tắt ngay.
- **Phím `R` — Khóa kéo toàn bộ đối tượng (`Disable overall dragging`):** Bắt buộc để **MẶC ĐỊNH BẬT** khi vẽ, tự kiểm tra và QC; khi bật chỉ chỉnh được từng điểm kiểm soát, ngăn làm xê dịch toàn bộ đường.
- **Settings Tool (bảng bên phải):** Giữ thiết lập mặc định; khi gán nhãn hiển thị chính theo **Màu sắc (`Color`)** kết hợp **Cường độ phản xạ (`Intensity`)** để nhìn rõ vạch sơn; dùng **`Hide Text`** để ẩn nhãn chữ thuộc tính trên khung nhìn 2D/3D khi cần thoáng màn hình.
- **Giao diện 6 khu vực trên nền tảng web:** Khu ảnh đa góc nhìn 7 camera (`front-wide` và `front-narrow` dùng nhiều nhất), Bảng phần tử (`Element panel`), Khung nhìn chính BEV (`BEV main view`), Thanh công cụ gán nhãn phía trên (`Annotation toolbar`), Bảng thiết lập bên phải (`Settings Tool`, `Warning Tool`), và Thanh điều hướng khung hình (`Frame navigation bar`).

## Phím tắt vẽ, chỉnh sửa hình học, cao độ và điều hướng trên web

- **Phím vẽ & cắt/gộp:** `L` = `Polyline` (vẽ `Border`, `Roadedge`, `Lane`, `Stopline`, nhấp đúp kết thúc); `T` = chuyển đổi & vẽ `Polygon` / `Rotated Rectangle` (`RoadMarker`, `Goodpolygon`); `E` = `Edit Mode` (chọn sửa thuộc tính); `Y` = `Split Line` (chọn đường → `Y` → vẽ nét cắt ngang); `U` = `Merge Line` (`U` → khoanh chuột trái gộp đường); `K` = `Generate Lane` (tự động sinh `Lane` giữa 2 bên `Border`); `G` = `Curve Operation` (chọn kiểu → chọn đối tượng → `G`); `M` = `Measure Distance` (đo dài/rộng trên BEV); `O` = `Offset Reference Line`.
- **Cách dùng `Generate Lane` (`K`):** Bấm `K` → giữ `Ctrl` + click trái chọn (các) `Border` bên **trái** làn → thả `Ctrl` → giữ `Ctrl` + click trái chọn (các) `Border` bên **phải** làn → thả `Ctrl` lần 2 để tự sinh `Lane` chính giữa. Mẹo: **chưa vội ngắt nhỏ `Border` biên** trong lúc sinh `Lane` bằng `K`.
- **Phím chỉnh cao độ, căn giữa & đảo chiều:** `H` = Bám cao độ (`Snap elevation`, dùng hàng loạt cho `Border`, `Roadedge`, `Lane`, `RoadMarker`); `J` = Tự động căn giữa vệt sơn (`Auto-center` cho `Border`, hỗ trợ hàng loạt); `Shift + R` = Đảo ngược chiều đường (`Reverse line direction`, dùng ngay khi copy `Border` từ làn ngược chiều).
- **Phím chỉnh điểm & xoay khung:** Chuột phải vào **điểm vàng** = Thêm điểm (`Add point`); Chuột phải vào **điểm trắng** = Xóa điểm (`Delete point`); `Q` / `Alt + Q` = Xoay ngược chiều kim đồng hồ (`RoadMarker`); `W` / `Alt + W` = Xoay cùng chiều kim đồng hồ (`RoadMarker`); Phím **mũi tên lên/xuống** = Tinh chỉnh độ khớp `Rotated Rectangle`; `Ctrl` + kéo chuột phải = Xoay bản đồ nền (`Rotate the base map`).
- **Phím hoàn tác, xem khung hình & ẩn/hiện lớp:** `Esc` = Hoàn tác **1 điểm** đang vẽ; `Ctrl + Z` = Hoàn tác **toàn bộ đối tượng** đang vẽ; `A` / `D` = Khung hình trước / tiếp theo; `Z` = Ẩn/hiện nhãn trên **3D (BEV)**; `Alt + \`` = Ẩn/hiện nhãn trên **2D**; `Alt + 1` = Hiện/ẩn thuộc tính đối tượng chiếu ngược trên ảnh 2D; `S` = Mở khung đánh dấu lỗi QC.
- **Công cụ không phím tắt trên thanh toolbar:** `Box Select` (chọn khung nhiều đối tượng), `2D Focus` (bật/tắt chiếu ngược vector lên ảnh 2D), `Batch Edit` (ít dùng), `Missing-annotation Note`, `Highlight Associated Lines of Selected` (chỉ dùng tác vụ DB).

## Quy trình tác nghiệp gán nhãn 11 bước khuyến nghị trên nền tảng web

1. Xem lướt toàn bộ task, xác nhận tính hợp lệ dữ liệu (dùng `M` đo ngưỡng `≥ 150 m`).
2. Xác định phạm vi gán nhãn (vùng bản đồ nền hợp lệ, vùng đường hợp lệ, quyết định làn đối diện).
3. Đánh giá dữ liệu tiền gán nhãn (`pre-annotation`): giữ phần dùng được, xóa phần rối/lệch.
4. Cài đặt nền tảng: **TẮT `F3`** (bắt dính điểm) và **BẬT `R`** (khóa kéo cả đối tượng).
5. Vẽ và chỉnh `Border` (kết hợp `L`, `J`, `H`; đặt điểm rơi vào đúng vệt sơn, xóa điểm thừa tránh zíc-zắc; rà ảnh 2D).
6. Vẽ `Roadedge` (trọng tâm kiểm soát cao độ; nếu `Roadedge` đồng thời là biên của `Lane` thì bắt buộc vẽ `Roadedge` trước `Lane`).
7. Vẽ `Lane` (dùng `K` hoặc `L`, kiểm tra topo và thuộc tính `type`).
8. Rà soát tổng thể chiều đường đang làm và dùng `Y` ngắt đoạn `Border` tại mọi vị trí bắt buộc phải ngắt.
9. Lặp lại Bước 5–8 cho các chiều đường còn lại.
10. Vẽ `RoadMarker` → `Stopline` → Mặt nút giao (`Intersection Approach`) → `Goodpolygon`.
11. Rà soát toàn bản đồ trên 2D/3D và xử lý 100% mục trong `Warning Tool` → nộp (submit).

## Mẹo kỹ thuật xử lý lỗi cao độ Roadedge và thao tác nhanh trên web

- **Tránh lỗi cao độ "tàu lượn" (`roller-coaster`) trên `Roadedge`:** Khi vẽ mới hoặc sửa lỗi cao độ hàng loạt trên `Roadedge`, vẽ (hoặc dời tạm) đường `Roadedge` **lùi vào trong lòng mặt đường nhựa bên cạnh trước** → bấm **`H`** để bám chuẩn cao độ mặt đất → sau đó mới **dời ngang ra đúng vị trí chân mép bó vỉa/lan can**. Nếu chỉ lỗi `1` điểm đơn lẻ thì chỉnh tay điểm đó.
- **Sao chép `Border` tạo `Roadedge`:** Có thể copy `Border` đồng dạng → paste → dời ra sát mép đường → bấm `H` bám cao độ → kiểm tra từng frame 2D.
- **Vẽ nhanh nhóm mũi tên `RoadMarker`:** Giữ `Ctrl` + chuột phải xoay bản đồ nền cho thẳng → vẽ 1 mũi tên (`T`) → copy & paste sang ngang → bấm `H` bám cao độ → tinh chỉnh góc bằng `Q`/`W` và mũi tên lên/xuống.

## Ảnh chụp giao diện nền tảng web và công cụ gán nhãn SOP

- `assets/sop/sop_02_img_LI1ed7WUMo.png`: Toàn cảnh giao diện nền tảng web gồm 6 vùng (7 camera 2D, Element panel, BEV chính, thanh toolbar trên, bảng Settings/Warning phải, thanh frame dưới).
- `assets/sop/sop_03_img_doxcngNl4z.png`: Thanh công cụ phía trên với đầy đủ 15 biểu tượng từ `Box Select` đến `Highlight Associated Lines`.
- `assets/sop/sop_05_img_OjZodMQgjo.png`: Bảng `Warning Tool` hiển thị cảnh báo lỗi (ví dụ `Overlap`) kèm nút `Refresh` ở góc trên phải để kiểm tra trước khi nộp.
- `assets/sop/sop_06_img_VOqPdgbLMo.png`: Bảng `Settings Tool` (`Rendering settings`) minh họa nút chọn `Render Type: Color / Intensity` và công tắc `Hide Text` ở góc nhìn 2D.

