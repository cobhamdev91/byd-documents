# Quy chuẩn gán nhãn RoadMarker — Ký hiệu mặt đường và Mặt nút giao (V1.2 & 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/05-roadmarker.md`, `versions/haiwai-v1.2/full-spec.md` (Mục `2.5`, `3.1.8`, `3.13`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.8`, `3.9.2`).

## Danh mục 36 loại RoadMarker trong Nước ngoài V1.2 và đối chiếu mã 300-10

`RoadMarker` gồm 2 dạng hình học: **Khung chữ nhật xoay (`Rotated Rectangle`)** cho mũi tên/ký hiệu độc lập và **Đa giác (`Polygon`) vẽ ngược chiều kim đồng hồ** cho vùng chức năng dạng mặt.

- **Nhóm Mũi tên đơn (6 loại — Khung chữ nhật):** `Mũi tên đi thẳng` (`直行箭头`, `300-10 = 0`), `Rẽ cong trái hoặc nhập làn trái` (`左弯或向左合流`, `1`), `Rẽ cong phải hoặc nhập làn phải` (`右弯或向右合流`, `2`), `Mũi tên rẽ trái` (`左转箭头`, `3`), `Mũi tên rẽ phải` (`右转箭头`, `4`), `Mũi tên quay đầu` (`掉头箭头`, `5`).
- **Nhóm Mũi tên tổ hợp (7 loại — Khung chữ nhật):** `Đi thẳng + rẽ trái` (`6`), `Đi thẳng + rẽ phải` (`7`), `Đi thẳng + quay đầu` (`8`), `Đi thẳng + rẽ trái + rẽ phải` (`9`), `Đi thẳng + rẽ trái + quay đầu` (`10`), `Rẽ trái + rẽ phải` (`11`), `Rẽ trái + quay đầu` (`12`).
- **Nhóm Ký hiệu cấm (4 loại — Khung chữ nhật):** `Ký hiệu cấm 'X'` (`X禁止符`, `13`, thường đi kèm mũi tên vàng), `Mũi tên cấm rẽ trái` (`14`), `Mũi tên cấm rẽ phải` (`15`), `Mũi tên cấm quay đầu` (`16`).
- **Nhóm Vùng chức năng phổ thông (7 loại — Đa giác ngược kim đồng hồ):** `Mặt nút giao` (`路口面`, `17`), `Vùng đảo dẫn hướng` (`导流面` / `导流区`, `18`), `Vạch qua đường / ngựa vằn` (`斑马线`, `19`), `Khu vực cấm dừng đỗ` (`禁停区`, `20`, thường là vạch lưới mắt võng), `Khu chờ xe phi cơ giới` (`非机动车等待区`, `21`), `Mặt nút giao chữ T` (`丁字路口面`, `22`, link không cắt nhau — đường phụ chỉ nhập thuận dòng vào đường chính), `Mặt nút giao vòng xuyến` (`环岛路口面`, `23`). *(Riêng `300-10 v3.2.1` có thêm `24` = `Khu vực xe phi cơ giới màu đỏ`.)*
- **Nhóm Ký hiệu cảnh báo & tiện ích bổ sung ở V1.2 (5 loại — Khung chữ nhật):** `Ký hiệu báo trước vạch qua đường` (`人行横道预告图案`, hình thoi trắng), `Biển/ký hiệu cảnh báo giảm tốc nhường đường` (`slow_warning` / `减速让行标志`, tam giác ngược), `Gờ giảm tốc` (`减速带`, rộng mặt cắt `25–45 cm`, cao `3.5–6.5 cm`, sọc vàng-đen hoặc đỏ-trắng), `Biển/ký hiệu người đi bộ` (`行人标志`), `Biển/ký hiệu xe đạp` (`自行车标志`).
- **Nhóm Đặc thù Thị trường Nước ngoài & Khác (7 loại):** `Mũi tên vòng xuyến chếch trái nước ngoài` (`海外左前环岛箭头`, `300-10 = 25`), `Mũi tên vòng xuyến chếch phải nước ngoài` (`海外右前环岛箭头`, `300-10 = 26`), `Đi thẳng nhường rẽ phải nước ngoài` (`海外直行让右转`, `300-10 = 27`, dạng đa giác), `Ký hiệu giảm tốc nhường đường nước ngoài` (`海外减速让行标志`), `Khu vực cấm dừng đỗ nước ngoài` (`海外禁停区`, đường zíc-zắc vàng/trắng ven lề, vẽ đa giác giống `禁停区`), `Mặt nút giao đặc biệt nước ngoài` (`海外特殊路口面`, chỉ có đèn giao thông, thiếu ngựa vằn/vạch dừng, không phải ngã tư/ngã ba thường, tương tự cảnh nhập/tách), và `Khác` (`其他`, `300-10 = 99`).

## Quy tắc điểm bắt đầu, hướng khung và chiều vẽ RoadMarker

- **Mũi tên chỉ hướng:** Khung chữ nhật (`Rotated Rectangle`), hướng khung trùng hướng mũi tên.
- **Ký hiệu xe đạp & người đi bộ:** Khung chữ nhật — xe đạp theo hướng làn; người đi bộ theo hướng quay mặt của hình người.
- **Gờ giảm tốc:** Khung chữ nhật — cắt ngang làn một chiều theo hướng làn đó; cắt ngang đường hai chiều theo hướng quỹ đạo đi qua.
- **Vạch qua đường (ngựa vằn — `Zebra crossing`):** Đa giác, vẽ **ngược chiều kim đồng hồ**, **điểm `0` và điểm `1` (cạnh đầu tiên) bắt buộc song song với các vạch sọc / chiều lưu thông của làn đường**. Tuân thủ "thấy gì vẽ nấy", không suy diễn phần thiếu.
- **Vùng đảo dẫn hướng (`Channelization Surface`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` ở góc trên bên trái theo hướng quỹ đạo đi qua**; vẽ bám mép ngoài để bao trọn hoàn toàn vệt sơn vạch biên; chỗ kết thúc chữ V không có vạch biên thì bám chéo sát đặc trưng.
- **Khu vực cấm dừng đỗ (`No-Parking Zone`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` ở góc trên bên trái theo hướng quỹ đạo đi qua**.

## Quy tắc vẽ Mặt nút giao và các trường hợp không gán Mặt nút giao

- **Mặt nút giao (`Intersection Approach`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` ở góc trên bên trái theo hướng quỹ đạo đi qua**, **điểm đầu và điểm cuối không được trùng nhau**:
  - Bao gồm các vạch qua đường (`zebra crossing`) và khu chờ xe phi cơ giới, nhưng **KHÔNG bao gồm `Stopline`**.
  - Cạnh đi vào song song và sát khít ngay sau `Stopline` (với vạch dừng bậc thang, vẽ tại **vạch dừng gần nút giao nhất**).
  - Không giao cắt với `Goodpolygon` hay `Roadedge` (trừ dải cách ly cứng giữa 2 chiều — kéo thẳng qua bằng 2 điểm).
  - Có mảng lớn màu xám không có point cloud → vẽ vòng tránh ra ngoài.
  - Kiểm tra ánh xạ 2D đảm bảo không có điểm cao độ bất thường.
- **Các kịch bản phân loại và ngoại lệ Mặt nút giao (`Mục 3.5`, `3.10.4`, `3.12`, `3.13`, `4`):**
  - **Không thể rẽ trái/rẽ phải** (kể cả có đèn giao thông và 1 hoặc 2 vạch ngựa vằn không topo) → **KHÔNG gán Mặt nút giao** và không ngắt `Lane`.
  - **Vòng xuyến:** Mặt nút giao **vào** vòng xuyến và **ra** vòng xuyến phải **vẽ tách riêng** (`Mặt nút giao vòng xuyến`). Riêng **vòng xuyến nhỏ đặc biệt nước ngoài (`海外特殊小环岛`)** gán thành `Mặt nút giao thường`.
  - **Đường cấp thấp (`3.10.4`):** Ngã ba xe Ego có rẽ và đủ point cloud → gán `Mặt nút giao thường`; chỗ mở/ngã rẽ nhỏ xe Ego đi thẳng và nhánh thiếu point cloud → **không gán Mặt nút giao**.
  - **Lối vào khu dân cư/khuôn viên:** Chắc chắn là chữ T → gán `Mặt nút giao chữ T`; không phải chữ T → không gán. Đường chính–phụ tách bằng khu dẫn hướng → phạm vi Mặt nút giao chữ T có thể lấy khu dẫn hướng làm biên.
  - **Làn xe máy Brazil (`3.15`):** **Không** gán các ký hiệu `RoadMarker` nằm bên trong làn xe máy Brazil.
  - **Khu vực dẫn hướng trong vòng xuyến (`3.5.4a`) & trạm thu phí (`3.6.5`):** Gán trung thực; `Lane` không được vẽ đè lên khu vực dẫn hướng.

## Ảnh mẫu BEV các vùng RoadMarker và 4 lỗi sai thường gặp ở Mặt nút giao

- `assets/haiwai-v1.2/p50_01_xref382.png` và `assets/sop/sop_16_img_Q8qwdAFiOo.png`: Cách vẽ vạch ngựa vằn (`Zebra crossing`) ngược kim đồng hồ với cạnh `0-1` song song các vạch sọc/chiều làn.
- `assets/haiwai-v1.2/p50_03_xref384.png`, `assets/sop/sop_17_img_M1rkdj4Blo.png`, `assets/sop/sop_18_img_SWCIdIdFao.png`: Cách đặt điểm `0` ở góc trên trái theo quỹ đạo cho `Vùng đảo dẫn hướng` và `Khu vực cấm dừng đỗ`.
- `assets/haiwai-v1.2/p21_01_xref218.png`, `assets/haiwai-v1.2/p21_02_xref219.png`, `assets/haiwai-v1.2/p26_02_xref241.png`: Phân biệt `Mặt nút giao chữ T`, `Mặt nút giao vòng xuyến` (vào/ra tách riêng) và `Mặt nút giao đặc biệt nước ngoài`.
- `assets/haiwai-v1.2/p52_02_xref393.png`, `assets/haiwai-v1.2/p52_03_xref394.png`, `assets/sop/sop_19_img_R2bEdRhsuo.png`: Vẽ Mặt nút giao đúng (vòng tránh mảng xám mất point cloud, kéo thẳng 2 điểm qua dải phân cách cứng).
- `assets/sop/sop_20_img_doxcnBjO8z.png`, `assets/sop/sop_21_img_J17DdvFF9o.png`, `assets/sop/sop_22_img_Hsn6dSAAXo.png`, `assets/sop/sop_23_img_Fc37dgQyao.png`: 4 ví dụ lỗi sai SOP ở Mặt nút giao (vẽ cùng chiều kim đồng hồ, trùng điểm đầu–cuối, vẽ cách quá xa `Stopline`, vẽ thừa Mặt nút giao tại đoạn không thể rẽ trái/phải).

