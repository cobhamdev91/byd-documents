# Tổng quan phiên bản và bản đồ tài liệu Quy chuẩn gán nhãn BYD

Tài liệu tham chiếu gốc cho người đọc trực quan: `README.md`, `versions/haiwai-v1.2/`, `versions/300-10-v3.2.1/`, `guides/`.

## Phiên bản Quy chuẩn gán nhãn BYD hiện hành và phạm vi áp dụng

Dự án `byd-documents` duy trì hai phiên bản quy chuẩn gán nhãn nhận thức tĩnh BEV/2D của BYD:

- **Quy chuẩn Gán nhãn Thị trường Nước ngoài V1.2 (`haiwai-v1.2`, cập nhật `2026-11-30`) + SOP Nền tảng Web (`2026-12-02`):** Là quy chuẩn ưu tiên hiện hành cho tác vụ gán nhãn đường thị trường nước ngoài trên 5 đối tượng cốt lõi (`Lane`, `Border`, `Roadedge`, `Stopline`, `RoadMarker`) cộng thêm `Goodpolygon`, đánh giá tính hợp lệ task và kiểm duyệt `Warning Tool`.
- **Đặc tả Nhận thức Tĩnh 300-10 bản rút gọn nước ngoài v3.2.1 (`300-10-v3.2.1`, cập nhật `2026-07-07`):** Là phiên bản đặc tả kỹ thuật bổ trợ, cung cấp **mã số thuộc tính (`0..99`)**, quy tắc **remap vạch kép/ba/bốn (`101–106`)** của phía tích hợp dữ liệu, yêu cầu độ chính xác (Phụ lục `4.1`), và chương đầy đủ về **Chỗ đỗ xe & Thanh chặn bánh (`Slot / StopBlock`)** mà bản `V1.2` không có.

## Khác biệt chính giữa Nước ngoài V1.2 và 300-10 v3.2.1

- **Đối tượng Chỗ đỗ xe (`Slot / StopBlock`):** Chỉ có trong `300-10 v3.2.1` (Mục `1.6`, `2.1.6`). Bản `V1.2` không gán `Slot`, chỉ quy định cách đặt `Lane` và `Border` trên đoạn đường có khu đỗ xe dọc lề (Mục `3.4`, `3.7`).
- **Làn dành riêng cho xe buýt & Vịnh xe buýt (`Lane`):** Trong `300-10 v3.2.1`, `type = 5` chỉ áp dụng cho làn xe buýt. Trong `V1.2` (`2026-11-30`), thuộc tính đổi thành `Làn dành riêng cho xe buýt + Vịnh xe buýt` (`公交专用车道+公交港湾`) và áp dụng cho toàn bộ tâm làn tại vịnh xe buýt (Mục `3.3`).
- **Các loại `Lane` đặc thù nước ngoài chỉ có trong `V1.2`:** `Làn tàu điện nước ngoài` (`海外有轨电车车道`), `Làn xe taxi nước ngoài` (`海外出租车道`), `Làn dành riêng cho xe cảnh sát nước ngoài` (`海外警车专用道`), và `Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道` — Mục `3.7` bổ sung kịch bản có chỗ đỗ xe ở V1.2).
- **Các loại `Border` đặc thù chỉ có trong `V1.2`:** `Vạch dẫn hướng xe phi cơ giới - nét đứt` (`非机动车引导线-虚线`), `Vạch dẫn hướng xe phi cơ giới - nét liền` (`非机动车引导线-实线`), `Vạch giảm tốc zíc-zắc nước ngoài` (`海外折线减速线`, `zig-zag markings`).
- **Vạch dừng (`Stopline`) và cảnh báo giảm tốc (`slow_warning`):** Trong `300-10 v3.2.1`, `slow_warning` nằm ở `Stopline type = 2` (vẽ 1 đường tại cạnh đáy tam giác). Trong `V1.2`, `slow_warning` (`减速让行标志`) chuyển sang `RoadMarker`, còn `Stopline` bổ sung `Vạch dừng nước ngoài` (`海外停止线`, gán tại vạch nét đứt gần xe Ego nhất).
- **Ký hiệu mặt đường (`RoadMarker`):** `300-10 v3.2.1` có 28 loại (`0..27, 99`, gồm `24` Khu vực xe phi cơ giới màu đỏ). `V1.2` mở rộng lên 36 loại (thêm Ký hiệu báo trước ngựa vằn, `slow_warning`, Gờ giảm tốc, Ký hiệu người đi bộ, Ký hiệu xe đạp, Ký hiệu giảm tốc nhường đường nước ngoài, Khu vực cấm dừng nước ngoài, Mặt nút giao đặc biệt nước ngoài).
- **Kịch bản mới bổ sung trong `V1.1` và `V1.2`:** Thi công che khuất một phần làn (`3.11.2`), kết nối topo `1→N / N→1 / N→N / N→M` (`3.1.4`), Làn siêu rộng không vạch & chỗ đỗ xe (`3.7`), Làn xe máy Brazil (`3.15`), quy tắc quay đầu cấm xung đột luật (`3.2`), và vòng xuyến chi tiết (`3.5`).

## Quy tắc hướng điểm hình học của toàn bộ đối tượng BYD

- **`Lane`, `Border`, `Roadedge` (`Polyline`):** Thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn tương ứng.
- **`Stopline` (`Polyline` 2 điểm):** Vẽ 1 đoạn thẳng 2 điểm đầu–cuối, khuyến nghị từ **trái sang phải**, bắt dính vào `Border`.
- **`RoadMarker` đa giác (`Polygon`) và `Goodpolygon`:** Thứ tự điểm bắt buộc **ngược chiều kim đồng hồ**; điểm đầu và điểm cuối của Mặt nút giao **không được trùng nhau**.
- **`RoadMarker` dạng mũi tên (`Rotated Rectangle`):** Hướng khung trùng **hướng mũi tên / chiều xe chạy**.
- **`Slot` chỗ đỗ xe (`300-10 v3.2.1`):** Bắt buộc đúng **4 điểm góc theo chiều kim đồng hồ** (`0 → 1 → 2 → 3`), trong đó cạnh `0-1` luôn là cạnh lối vào.

## Bản đồ file tri thức trong kho tài liệu BYD

- **Tra cứu trực quan có ảnh BEV (cho human):** `README.md`, `guides/00-phim-tat-va-thao-tac-web.md`, `guides/01-lane.md` đến `guides/07-bang-thuoc-tinh-nhanh.md`, `guides/thuat-ngu/`, `versions/haiwai-v1.2/`, `versions/300-10-v3.2.1/`.
- **Kho tri thức tinh gọn cho WorkflowHub RAG & KG:** Toàn bộ 10 tài liệu chuyên đề nằm tại `contexts/general/2026-12-08/` (không trùng lặp với `full-spec.md`).

## Ảnh mẫu BEV nhận diện nhanh 5 đối tượng cốt lõi BYD

- `assets/sop/sop_01_border.png`: BEV khoanh vòng tròn đỏ các vạch sơn `Border` phân làn trên hai chiều đường.
- `assets/sop/sop_01_roadedge.png`: BEV khoanh vòng tròn đỏ các mép đường `Roadedge` ở lề ngoài và dải phân cách giữa.
- `assets/sop/sop_01_lane.png`: BEV minh họa các đường tâm làn `Lane` màu xanh lá chạy chính giữa từng làn kèm mũi tên hướng xe và điểm đỉnh.
- `assets/sop/sop_01_stopline.png`: BEV nút giao ngã tư khoanh vòng tròn đỏ 4 vị trí vạch dừng `Stopline` ngang trước ngựa vằn.
- `assets/sop/sop_01_roadmarker.png`: BEV nút giao đánh đa giác xanh cho `Zebra crossing` (ngựa vằn) và `Intersection Approach` (Mặt nút giao) kèm mũi tên chỉ hướng.

