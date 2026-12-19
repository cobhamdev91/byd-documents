# Tổng quan phiên bản và bản đồ tài liệu Quy chuẩn gán nhãn BYD

Tài liệu tham chiếu gốc cho người đọc trực quan: `README.md`, `versions/haiwai-v1.5/` (Delta hiện hành), `versions/haiwai-v1.4/` (bản nền), `versions/haiwai-v1.2/`, `versions/300-10-v3.2.1/`, `guides/`.

## Phiên bản Quy chuẩn gán nhãn BYD hiện hành và phạm vi áp dụng

Dự án `byd-documents` duy trì các phiên bản quy chuẩn gán nhãn nhận thức tĩnh BEV/2D của BYD:

- **Quy chuẩn Gán nhãn Thị trường Nước ngoài V1.5 (`haiwai-v1.5`, cập nhật `2026-12-16` + Case bổ sung `V1.5` `2026-12-17`, xây theo chuẩn Delta trên bản nền `V1.4` `2026-12-15`) + SOP Nền tảng Web (`2026-12-09`):** Quy chuẩn ưu tiên hiện hành cho tác vụ gán nhãn đường thị trường nước ngoài trên 5 đối tượng cốt lõi (`Lane`, `Border`, `Roadedge`, `Stopline`, `RoadMarker`) cộng thêm `Goodpolygon`, đánh giá tính hợp lệ task và kiểm duyệt `Warning Tool`. Bản nền `V1.4` nằm tại `versions/haiwai-v1.4/` và bản lịch sử `V1.2` nằm tại `versions/haiwai-v1.2/`.
- **Đặc tả Nhận thức Tĩnh 300-10 bản rút gọn nước ngoài v3.2.1 (`300-10-v3.2.1`, cập nhật `2026-07-07`):** Phiên bản đặc tả kỹ thuật bổ trợ, cung cấp **mã số thuộc tính (`0..99`)**, quy tắc **remap vạch kép/ba/bốn (`101–106`)** và các xử lý phía tích hợp dữ liệu, yêu cầu độ chính xác nghiệm thu (Phụ lục `4.1`), và chương đầy đủ về **Chỗ đỗ xe & Thanh chặn bánh (`Slot / StopBlock`)** mà bản `V1.2/V1.4` không có.

## Khác biệt chính giữa Nước ngoài V1.4 và 300-10 v3.2.1

- **Chiều dài đoạn đường hợp lệ (Validity):** `V1.4` yêu cầu phạm vi tác nghiệp liên tục **`≥ 150 m`** (đo theo cung khi cua/rẽ/quay đầu). `300-10 v3.2.1` (Mục `5`) yêu cầu **`≥ 180 m`** (tạm không áp dụng ràng buộc này cho cảnh cua gắt, rẽ trái/phải, quay đầu).
- **Đối tượng Chỗ đỗ xe (`Slot / StopBlock`):** Chỉ có trong `300-10 v3.2.1` (Mục `1.6`, `2.1.6`). Bản `V1.4` không gán `Slot`, chỉ quy định cách đặt `Lane` và `Border` trên đoạn đường có khu đỗ xe dọc lề (Mục `3.4`, `3.7`).
- **Làn dành riêng cho xe buýt & Vịnh xe buýt (`Lane`):** Trong `300-10 v3.2.1`, `type = 5` chỉ áp dụng cho làn xe buýt. Từ `V1.2` đến `V1.4`, thuộc tính đổi thành `Làn dành riêng cho xe buýt + Vịnh xe buýt` (`公交专用车道+公交港湾`) và áp dụng cho toàn bộ tâm làn tại vịnh xe buýt (Mục `3.3`).
- **Các loại `Lane` đặc thù nước ngoài chỉ có trong `V1.2–V1.4`:** `Làn tàu điện nước ngoài` (`海外有轨电车车道`), `Làn xe taxi nước ngoài` (`海外出租车道`), `Làn dành riêng cho xe cảnh sát nước ngoài` (`海外警车专用道`), và `Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道` — Mục `3.7` bổ sung kịch bản có chỗ đỗ xe).
- **Làn siêu rộng không vạch (`3.7` V1.5 vs `2.7` 300-10):** `V1.5` đổi đoạn không vạch **`< 6 m`** (cả 2 chiều, 1 chiều và chỗ đỗ tổng `< 6 m`) sang **`Làn thường`**, chỉ đoạn **`≥ 6 m`** mới gán `Làn siêu rộng không vạch` (chia đều `≥ 3 m`/làn); `300-10` dùng ngưỡng `5 m–6 m` (1 làn) và `6 m ≤ W ≤ 7.5 m` (2 làn, mỗi làn `> 3 m`).
- **2 vạch qua đường (ngựa vằn) không có topo (`3.12` V1.4 vs `2.1.1 (12)` 300-10):** `V1.4` **KHÔNG** gán Mặt nút giao, `Lane` vẽ xuyên qua liên tục (nếu 2 vạch cách nhau `> 7 m` và có vạch làn giữa → xử lý như 2 kịch bản 1 vạch độc lập). Ngược lại, `300-10` **bắt buộc gán cả 2 vạch + vùng giữa thành Mặt nút giao và ngắt đoạn `Lane`**.
- **Đường cấp thấp (`3.10.1` V1.4 vs `2.10` 300-10):** Khi đường rộng `> 6 m`, `V1.4` gán **2 làn một chiều** và đường nhánh **không nối topo**; còn `300-10` gán **2 làn hai chiều** và đường nhánh **phải nối topo** (`< 6 m` topo nhập làn; `> 6 m` cả nhập và tách làn).
- **Các loại `Border` đặc thù chỉ có trong `V1.2–V1.4`:** `Vạch dẫn hướng xe phi cơ giới - nét đứt` (`非机动车引导线-虚线`), `Vạch dẫn hướng xe phi cơ giới - nét liền` (`非机动车引导线-实线`), `Vạch giảm tốc zíc-zắc nước ngoài` (`海外折线减速线`, `zig-zag markings`).
- **Vạch dừng (`Stopline`) và cảnh báo giảm tốc (`slow_warning`):** Trong `300-10 v3.2.1`, `slow_warning` nằm ở `Stopline type = 2` (vẽ 1 đường tại cạnh đáy tam giác). Trong `V1.4`, `slow_warning` (`减速让行标志`) chuyển sang `RoadMarker`, còn `Stopline` bổ sung `Vạch dừng nước ngoài` (`海外停止线`, gán tại vạch nét đứt gần xe Ego nhất) và quy tắc phân biệt nét đứt Nhường vs Dừng (`3.1.7 (6)`).
- **Ký hiệu mặt đường (`RoadMarker`):** `300-10 v3.2.1` có 28 loại (`0..27, 99`, gồm `24` Khu vực xe phi cơ giới màu đỏ). `V1.4` giữ 36 loại mở rộng và bổ sung quy tắc chỉ gán mũi tên xe cơ giới (`3.1.8 (1)`), phân tách điểm đầu góc trên trái giữa `Đảo dẫn hướng / Khu cấm dừng đỗ` (theo hướng đường thực tế) với `Mặt nút giao` (theo hướng quỹ đạo đi vào).
- **Kịch bản mới bổ sung từ `V1.1` đến `V1.4`:** Thi công che khuất một phần làn (`3.11.2`), kết nối topo `1→N / N→1 / N→N / N→M` (`3.1.4`), Làn siêu rộng không vạch & chỗ đỗ xe (`3.7`), Làn xe máy Brazil (`3.15`), quy tắc quay đầu cấm xung đột luật (`3.2`), vòng xuyến chi tiết & vòng xuyến nhỏ nước ngoài (`3.5`), chọn vị trí bắt đầu & bảng lõi 6 lớp (`3.1.3`), suy đoán/gộp `Roadedge` (`3.1.6`), phân biệt `Stopline` nét đứt (`3.1.7 (6)`), tiếp giáp `Lane`–`Mặt nút giao` (`3.1.4 (11)`), phạm vi 3 nhóm cạnh & quy tắc nội bộ `Mặt nút giao chữ T` vs `Mặt nút giao thường` (`3.1.8 (6)`, `3.13`).

## Các cập nhật trọng tâm từ V1.2 lên V1.3, V1.4 và V1.5

- **Cập nhật V1.3 (`2026-12-02`):** (1) `3.1.3` chọn vị trí bắt đầu/kết thúc bằng phẳng bỏ rìa thiếu point cloud (`Goodpolygon` vuông góc hướng đường) & bảng lõi 6 lớp đối tượng; (2) `3.1.6 (8, 12)` `Roadedge` đường thẳng bị che từng phần được kéo thẳng qua, và mép cao/phẳng xen kẽ ngắn gán liền `Height-varying curb`; (3) `3.1.7 (6)` phân biệt vạch dừng nét đứt gần tam giác ngược (`Vạch giảm tốc nhường đường`, kể cả có đèn) với nét đứt gần biển dừng `STOP` (`Vạch dừng`, kể cả không có đèn); (4) `3.5 (1.4)` vòng xuyến nhỏ đặc biệt nước ngoài (2 ví dụ) gán thành `Mặt nút giao thường`.
- **Cập nhật V1.4 (`2026-12-15`):** (1) `3.1.8 (1)` chỉ gán mũi tên xe cơ giới, bỏ mũi tên xe phi cơ giới; (2) `3.1.8 (4, 5)` đổi điểm đầu góc trên bên trái của `Đảo dẫn hướng` và `Khu vực cấm dừng đỗ` sang theo **hướng lưu thông thực tế của đường**; (3) `3.1.8 (6)` chi tiết hóa phạm vi 3 nhóm cạnh `Mặt nút giao` (cạnh vào sát `Stopline`, cạnh ra tề biên vạch làn đầu tiên, cạnh trung gian bám `Roadedge` không cắt hoặc kéo thẳng tránh mảng xám); (4) `3.1.4 (11)` `Lane` đi vào dừng tại `Stopline`, `Lane` đi ra kéo tề biên `Mặt nút giao`; (5) `3.13` `Mặt nút giao chữ T` không ngắt `Border`/`Lane` liên tục, `Mặt nút giao thường` chỉ gán `Border` thuộc 4 loại dẫn hướng/khu chờ và không gán `Lane` trừ `Làn khu chờ`; nhấn mạnh tách riêng `Mặt nút giao vòng xuyến` vào/ra.
- **Cập nhật V1.5 (`2026-12-16`, Case bổ sung `V1.0–V1.5` đến `2026-12-17`):** (1) `3.1.4 (10)` mở rộng gán `Làn khu vực không vạch` (`无线区域车道`) cho cả kịch bản **`1 → N` và `N → 1`** (không chỉ `N → M`); (2) `3.7` đổi đoạn không vạch **`< 6 m`** (2 chiều, 1 chiều và kịch bản chỗ đỗ xe tổng `< 6 m`) sang **`Làn thường`** (`普通车道`), chỉ giữ `Làn siêu rộng không vạch` cho `≥ 6 m`; (3) `海外案例补充`: xe thu thập vi phạm luật giao thông → task không hợp lệ; loại trừ vùng méo/mờ bằng `Goodpolygon`; ngưỡng `≥ 3` cột cảnh báo góc cua `Roadedge`; trùng ký hiệu làn & làn phi cơ giới 2 chiều vẽ 1 `Lane` `Hai chiều`; `Zebra` 2 chiều có 2 kết cấu thì vẽ 2 đa giác; hướng khung mũi tên nhập làn theo chiều làn; khu cấm dừng tròn (`禁停区`), đảo dẫn hướng viền kép, bỏ khung tam giác ngoài người đi bộ/xe đạp, ngã ba 3 nhánh 1 chiều → `Mặt nút giao thường`, nút giao chữ nhất cấm rẽ/lối tòa nhà → không vẽ Mặt nút giao, vòng xuyến siêu lớn không vạch → **không vẽ `Lane`**; đồng thời làm rõ `3.1.7 (5)` chỉ áp dụng cho **vạch dừng kép xếp trước–sau**.

## Yêu cầu độ chính xác nghiệm thu (KPI Phụ lục 4.1 — 300-10 v3.2.1)

Ở khâu nghiệm thu và hồi lưu dữ liệu huấn luyện/đánh giá thuật toán (tham chiếu `300规范中的元素分类及标注要求` trong `300-10 v3.2.1` Phụ lục `4.1`):

- **Phần tử trọng yếu (`critical elements`):** Tỷ lệ đạt chuẩn bắt buộc **`≥ 99.5%`** (`Số phần tử trọng yếu đúng / Tổng số phần tử trọng yếu`).
- **Phần tử không trọng yếu (`non-critical elements`):** Tỷ lệ đạt chuẩn bắt buộc **`≥ 98%`** (`Số phần tử không trọng yếu đúng / Tổng số phần tử không trọng yếu`).
- **Bàn giao tổng thể nhà cung cấp:** Tỷ lệ đạt chuẩn của toàn bộ phần tử phải đạt **`≥ 98%`** (`Số phần tử gán đúng / Tổng số phần tử`). Nếu phát hiện lỗi khi nghiệm thu/hồi lưu, nhà cung cấp phải sửa lỗi (`rework`) và chỉ đưa vào hồi lưu sau khi kiểm tra đạt chuẩn.

## Quy tắc hướng điểm hình học của toàn bộ đối tượng BYD

- **`Lane`, `Border`, `Roadedge` (`Polyline`):** Thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn tương ứng.
- **`Stopline` (`Polyline` 2 điểm):** Vẽ 1 đoạn thẳng 2 điểm đầu–cuối, khuyến nghị từ **trái sang phải**, bắt dính vào `Border`.
- **`RoadMarker` đa giác (`Polygon`) và `Goodpolygon`:** Thứ tự điểm bắt buộc **ngược chiều kim đồng hồ**; điểm đầu và điểm cuối của Mặt nút giao (`Intersection Approach`) **không được trùng nhau**. Với **`Đảo dẫn hướng` & `Khu vực cấm dừng đỗ`**, điểm đầu góc trên trái tính theo **hướng lưu thông thực tế của đường** (`V1.4`); với **`Mặt nút giao`**, điểm đầu góc trên trái vẫn tính theo **hướng quỹ đạo đi vào nút giao**.
- **`RoadMarker` dạng mũi tên (`Rotated Rectangle`):** Hướng khung trùng **hướng mũi tên / chiều xe chạy**.
- **`Slot` chỗ đỗ xe (`300-10 v3.2.1`):** Bắt buộc đúng **4 điểm góc theo chiều kim đồng hồ** (`0 → 1 → 2 → 3`), trong đó cạnh `0-1` luôn là cạnh lối vào.

## Bản đồ file tri thức trong kho tài liệu BYD

- **Tra cứu trực quan có ảnh BEV (cho người làm gán nhãn):** `README.md`, `guides/00-phim-tat-va-thao-tac-web.md`, `guides/01-lane.md` đến `guides/07-bang-thuoc-tinh-nhanh.md`, `guides/thuat-ngu/`, `versions/haiwai-v1.4/`, `versions/haiwai-v1.2/`, `versions/300-10-v3.2.1/`.
- **Kho tri thức tinh gọn cho WorkflowHub RAG & KG:** Toàn bộ 10 tài liệu chuyên đề nằm tại `contexts/general/2026-12-08/` (không trùng lặp với `full-spec.md`).
