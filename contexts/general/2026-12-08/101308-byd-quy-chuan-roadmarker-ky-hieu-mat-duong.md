# Quy chuẩn gán nhãn RoadMarker — Ký hiệu mặt đường và Mặt nút giao (V1.2 & 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/05-roadmarker.md`, `versions/haiwai-v1.2/full-spec.md` (Mục `2.5`, `3.1.8`, `3.13`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.8`, `3.9.2`).

## Nhóm RoadMarker dạng Khung chữ nhật xoay (Mũi tên, Ký hiệu cấm, Cảnh báo)

Dùng công cụ **Khung chữ nhật xoay (`Rotated Rectangle`, phím `T`)**; xoay góc bằng `Q`/`W` và tinh chỉnh bằng mũi tên lên/xuống; hướng khung trùng **hướng mũi tên / chiều xe chạy**. *(Ghi chú `300-10 2.1.5`: khi gán `polygon` cho mũi tên, điểm bắt đầu đặt ở góc trên bên trái tính theo hướng mũi tên dọc chiều làn.)*

- **Mũi tên đơn (6 loại):** `Mũi tên đi thẳng` (`直行箭头`, `300-10 = 0`), `Rẽ cong trái hoặc nhập làn trái` (`左弯或向左合流`, `1`), `Rẽ cong phải hoặc nhập làn phải` (`右弯或向右合流`, `2`), `Mũi tên rẽ trái` (`左转箭头`, `3`), `Mũi tên rẽ phải` (`右转箭头`, `4`), `Mũi tên quay đầu` (`掉头箭头`, `5`).
- **Mũi tên tổ hợp (7 loại):** `Đi thẳng + rẽ trái` (`6`), `Đi thẳng + rẽ phải` (`7`), `Đi thẳng + quay đầu` (`8`), `Đi thẳng + rẽ trái + rẽ phải` (`9`), `Đi thẳng + rẽ trái + quay đầu` (`10`), `Rẽ trái + rẽ phải` (`11`), `Rẽ trái + quay đầu` (`12`).
- **Ký hiệu cấm (4 loại):** `Ký hiệu cấm 'X'` (`X禁止符`, `13`, thường đi kèm mũi tên vàng), `Mũi tên cấm rẽ trái` (`14`), `Mũi tên cấm rẽ phải` (`15`), `Mũi tên cấm quay đầu` (`16`).
- **Ký hiệu cảnh báo & tiện ích bổ sung ở V1.2 (5 loại):** `Ký hiệu báo trước vạch qua đường` (`人行横道预告图案`, hình thoi trắng), `Biển/ký hiệu cảnh báo giảm tốc nhường đường` (`slow_warning` / `减速让行标志`, tam giác ngược — bản `300-10` để ở `Stopline type = 2`), `Gờ giảm tốc` (`减速带`, rộng mặt cắt `25–45 cm`, cao `3.5–6.5 cm`, sọc vàng-đen hoặc đỏ-trắng), `Biển/ký hiệu người đi bộ` (`行人标志`), `Biển/ký hiệu xe đạp` (`自行车标志`).
- **Mũi tên & ký hiệu đặc thù nước ngoài dạng khung (3 loại):** `Mũi tên vòng xuyến chếch trái nước ngoài` (`海外左前环岛箭头`, `300-10 = 25`), `Mũi tên vòng xuyến chếch phải nước ngoài` (`海外右前环岛箭头`, `300-10 = 26`), `Ký hiệu giảm tốc nhường đường nước ngoài` (`海外减速让行标志`, chỉ `V1.2`).

## Nhóm RoadMarker dạng Đa giác (Polygon) và Đặc thù nước ngoài

Dùng công cụ **Đa giác (`Polygon`, phím `T`)** vẽ **ngược chiều kim đồng hồ** cho toàn bộ vùng chức năng dạng mặt (`V1.2` tổng cộng `36` loại `RoadMarker`; `300-10` có `28` loại):

- **Vùng chức năng phổ thông (7 loại):**
  - `Mặt nút giao` / `Mặt nút giao thường` (`路口面` / `普通路口面` / `Intersection Approach` / `Regular intersection approach`, `300-10 = 17`).
  - `Vùng đảo dẫn hướng` (`导流面` / `导流区` / `Channelization Surface`, `300-10 = 18`).
  - `Vạch qua đường / ngựa vằn` (`斑马线` / `Zebra crossing`, `300-10 = 19`).
  - `Khu vực cấm dừng đỗ` (`禁停区` / `No parking zone` / `No-Parking Zone`, `300-10 = 20`, thường là vạch lưới mắt võng).
  - `Khu chờ xe phi cơ giới` (`非机动车等待区` / `Non-motorized vehicle waiting area`, `300-10 = 21`).
  - `Mặt nút giao chữ T` (`丁字路口面` / `T-junction facing`, `300-10 = 22` — ảnh: `assets/haiwai-v1.2/p21_01_xref218.png`): link không cắt nhau, đường phụ chỉ nhập thuận dòng vào đường chính.
  - `Mặt nút giao vòng xuyến` (`环岛路口面` / `Roundabout intersection`, `300-10 = 23` — ảnh: `assets/haiwai-v1.2/p21_02_xref219.png`).
- **Vùng dạng mặt đặc thù nước ngoài & khác (4 loại):**
  - `Đi thẳng nhường rẽ phải nước ngoài` (`海外直行让右转` / `Overseas straight-going yield to right-turn`, `300-10 = 27`).
  - `Khu vực cấm dừng đỗ nước ngoài` (`海外禁停区`, chỉ `V1.2`): đường zíc-zắc vàng/trắng ven lề, vẽ đa giác giống `禁停区`.
  - `Mặt nút giao đặc biệt nước ngoài` (`海外特殊路口面`, chỉ `V1.2` — ảnh: `assets/haiwai-v1.2/p26_02_xref241.png`): chỉ có đèn giao thông, thiếu ngựa vằn/vạch dừng, không phải ngã tư/ngã ba thường, tương tự cảnh nhập/tách.
  - `Khác` (`其他` / `Other`, `300-10 = 99`). *(Riêng `300-10 v3.2.1` có thêm mã `24` = `Khu vực xe phi cơ giới màu đỏ`.)*

## Quy tắc điểm bắt đầu, hướng khung và chiều vẽ RoadMarker

- **Mũi tên chỉ hướng:** Khung chữ nhật (`Rotated Rectangle`), hướng khung trùng hướng mũi tên.
- **Ký hiệu xe đạp & người đi bộ:** Khung chữ nhật — xe đạp theo hướng làn; người đi bộ theo hướng quay mặt của hình người.
- **Gờ giảm tốc:** Khung chữ nhật — cắt ngang làn một chiều theo hướng làn đó; cắt ngang đường hai chiều theo hướng quỹ đạo đi qua.
- **Vạch qua đường (ngựa vằn — `Zebra crossing` — ảnh: `assets/haiwai-v1.2/p50_01_xref382.png`, `assets/sop/sop_16_img_Q8qwdAFiOo.png`):** Đa giác, vẽ **ngược chiều kim đồng hồ**, **điểm `0` và điểm `1` (cạnh đầu tiên) bắt buộc song song với các vạch sọc / chiều lưu thông của làn đường**. Tuân thủ "thấy gì vẽ nấy", không suy diễn phần thiếu.
- **Vùng đảo dẫn hướng (`Channelization Surface` — ảnh: `assets/haiwai-v1.2/p50_03_xref384.png`, `assets/sop/sop_17_img_M1rkdj4Blo.png`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` ở góc trên bên trái theo hướng quỹ đạo đi qua**; vẽ bám mép ngoài để bao trọn hoàn toàn vệt sơn vạch biên; chỗ kết thúc chữ V không có vạch biên thì bám chéo sát đặc trưng.
- **Khu vực cấm dừng đỗ (`No-Parking Zone` — ảnh: `assets/sop/sop_18_img_SWCIdIdFao.png`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` ở góc trên bên trái theo hướng quỹ đạo đi qua**.

## Quy tắc vẽ Mặt nút giao và các trường hợp không gán Mặt nút giao

- **Mặt nút giao (`Intersection Approach` — ảnh đúng: `assets/haiwai-v1.2/p52_02_xref393.png`, `assets/haiwai-v1.2/p52_03_xref394.png`, `assets/sop/sop_19_img_R2bEdRhsuo.png`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` ở góc trên bên trái theo hướng quỹ đạo đi qua**, **điểm đầu và điểm cuối không được trùng nhau**:
  - Bao gồm các vạch qua đường (`zebra crossing`) và khu chờ xe phi cơ giới, nhưng **KHÔNG bao gồm `Stopline`**.
  - Cạnh đi vào song song và sát khít ngay sau `Stopline` (với vạch dừng bậc thang, vẽ tại **vạch dừng gần nút giao nhất**).
  - Không giao cắt với `Goodpolygon` hay `Roadedge` (trừ dải cách ly cứng giữa 2 chiều — kéo thẳng qua bằng 2 điểm).
  - Có mảng lớn màu xám không có point cloud → vẽ vòng tránh ra ngoài.
  - Kiểm tra ánh xạ 2D đảm bảo không có điểm cao độ bất thường.
  - **4 lỗi sai SOP thường gặp cần tránh** (`assets/sop/sop_20_img_doxcnBjO8z.png`..`sop_23_img_Fc37dgQyao.png`): vẽ cùng chiều kim đồng hồ, trùng điểm đầu–cuối, vẽ cách quá xa `Stopline`, vẽ thừa Mặt nút giao tại cảnh không rẽ trái/phải.
- **Các kịch bản phân loại và ngoại lệ Mặt nút giao (`Mục 3.5`, `3.10.4`, `3.12`, `3.13`, `4`):**
  - **Không thể rẽ trái/rẽ phải (`V1.2 Mục 3.12, 3.13`):** Kể cả có đèn giao thông và `1` hoặc `2` vạch ngựa vằn không topo → **KHÔNG gán Mặt nút giao** và không ngắt `Lane` (nếu `2` vạch ngựa vằn cách nhau `> 7 m` có vạch làn giữa → xử lý như 2 cảnh 1 vạch độc lập). *(Đối chiếu `300-10 2.1.1 (12)`: cảnh `2` vạch ngựa vằn không topo bản cũ gán cả 2 vạch + vùng giữa thành Mặt nút giao và ngắt `Lane`.)*
  - **Vòng xuyến:** Mặt nút giao **vào** vòng xuyến và **ra** vòng xuyến phải **vẽ tách riêng** (`Mặt nút giao vòng xuyến`). Riêng **vòng xuyến nhỏ đặc biệt nước ngoài (`海外特殊小环岛`)** gán thành `Mặt nút giao thường`.
  - **Đường cấp thấp (`3.10.4`):** Ngã ba xe Ego có rẽ và đủ point cloud → gán `Mặt nút giao thường`; chỗ mở/ngã rẽ nhỏ xe Ego đi thẳng và nhánh thiếu point cloud → **không gán Mặt nút giao**.
  - **Lối vào khu dân cư/khuôn viên:** Chắc chắn là chữ T → gán `Mặt nút giao chữ T`; không phải chữ T → không gán. Đường chính–phụ tách bằng khu dẫn hướng → phạm vi Mặt nút giao chữ T có thể lấy khu dẫn hướng làm biên.
  - **Làn xe máy Brazil (`3.15`):** **Không** gán các ký hiệu `RoadMarker` nằm bên trong làn xe máy Brazil.
  - **Khu vực dẫn hướng trong vòng xuyến (`3.5.4a`) & trạm thu phí (`3.6.5`):** Gán trung thực; `Lane` không được vẽ đè lên khu vực dẫn hướng.
