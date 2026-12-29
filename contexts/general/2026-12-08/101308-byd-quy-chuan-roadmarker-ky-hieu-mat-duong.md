# Quy chuẩn gán nhãn RoadMarker — Ký hiệu mặt đường và Mặt nút giao (V1.6 & 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/05-roadmarker.md`, `versions/haiwai-v1.6/changes.md`, `versions/haiwai-v1.5/changes.md`, `versions/haiwai-v1.4/full-spec.md`, `assets/diagrams-vi/v15-special-cases-markers-junctions.svg`, `assets/diagrams-vi/v16-t-junction-vs-merge-diverge.svg`.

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
  - `Mặt nút giao chữ T` (`丁字路口面` / `T-junction facing`, `300-10 = 22` — ảnh: `assets/haiwai-v1.2/p21_01_xref218.png`): nhánh phụ **2 chiều** (rẽ từ chính vào phụ VÀ từ phụ nhập ra chính, không cắt chiều ngược — `Spec V1.6 Mục 3.13`).
  - `Mặt nút giao vòng xuyến` (`环岛路口面` / `Roundabout intersection`, `300-10 = 23` — ảnh: `assets/haiwai-v1.2/p21_02_xref219.png`).
- **Vùng dạng mặt đặc thù nước ngoài & khác (4 loại):**
  - `Đi thẳng nhường rẽ phải nước ngoài` (`海外直行让右转` / `Overseas straight-going yield to right-turn`, `300-10 = 27`).
  - `Khu vực cấm dừng đỗ nước ngoài` (`海外禁停区`, chỉ `V1.2`): đường zíc-zắc vàng/trắng ven lề, vẽ đa giác giống `禁停区`.
  - `Mặt nút giao đặc biệt nước ngoài` (`海外特殊路口面`, chỉ `V1.2` — ảnh: `assets/haiwai-v1.2/p26_02_xref241.png`): chỉ có đèn giao thông, thiếu ngựa vằn/vạch dừng, không phải ngã tư/ngã ba thường, tương tự cảnh nhập/tách.
  - `Khác` (`其他` / `Other`, `300-10 = 99`). *(Riêng `300-10 v3.2.1` có thêm mã `24` = `Khu vực xe phi cơ giới màu đỏ`.)*

## Quy tắc điểm bắt đầu, hướng khung và chiều vẽ RoadMarker

- **Mũi tên chỉ hướng (`3.1.8 (1)`, `V1.4` & QA `2026-12-14`):** Khung chữ nhật (`Rotated Rectangle`), hướng khung trùng hướng mũi tên. **CHỈ gán nhãn mũi tên chỉ hướng xe cơ giới**; mọi ký hiệu hướng đi / mũi tên chỉ hướng nằm bên trong làn xe phi cơ giới **không cần vẽ**.
- **Ký hiệu xe đạp & người đi bộ:** Khung chữ nhật — xe đạp theo hướng làn; người đi bộ theo hướng quay mặt của hình người. *(Cập nhật `2026-12-14`: **không vẽ** khung `Biển/ký hiệu xe đạp` nằm bên trong `Khu chờ xe phi cơ giới`.)*
- **Gờ giảm tốc:** Khung chữ nhật — cắt ngang làn một chiều theo hướng làn đó; cắt ngang đường hai chiều theo hướng quỹ đạo đi qua.
- **Vạch qua đường (ngựa vằn — `Zebra crossing` — ảnh: `assets/haiwai-v1.2/p50_01_xref382.png`, `assets/sop/sop_16_img_Q8qwdAFiOo.png`):** Đa giác, vẽ **ngược chiều kim đồng hồ**, **điểm `0` và điểm `1` (cạnh đầu tiên) bắt buộc song song với các vạch sọc / chiều lưu thông của làn đường**. Tuân thủ "thấy gì vẽ nấy", không suy diễn phần thiếu. *(Bổ sung `V1.6 Mục 3.1.6 (3a)`: khi ngựa vằn cắt ngang qua khe phẳng giữa **2 tiểu đảo an toàn ngoại biên bằng phẳng**, gán thành **1 đa giác nguyên khối liền mạch**.)*
- **Vùng đảo dẫn hướng (`Channelization Surface`, `3.1.8 (4)`, `V1.4` — ảnh: `assets/haiwai-v1.2/p50_03_xref384.png`, `assets/sop/sop_17_img_M1rkdj4Blo.png`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` đổi sang góc trên bên trái theo hướng lưu thông thực tế của đường**; vẽ bám mép ngoài để bao trọn hoàn toàn vệt sơn vạch biên; chỗ kết thúc chữ V không có vạch biên thì bám chéo sát đặc trưng.
- **Khu vực cấm dừng đỗ (`No-Parking Zone`, `3.1.8 (5)`, `V1.4` & SOP `12-23` — ảnh: `assets/sop/sop_18_img_SWCIdIdFao.png`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` đổi sang góc trên bên trái theo hướng lưu thông thực tế của đường** *(làn đối diện đi xuống trên BEV → điểm `0` nằm góc dưới-phải trên màn hình)*.

## Quy tắc vẽ Mặt nút giao và các trường hợp không gán Mặt nút giao

- **Mặt nút giao (`Intersection Approach`, `3.1.8 (6)` / `V1.4` — ảnh đúng: `assets/haiwai-v1.2/p52_03_xref394.png`, `assets/sop/sop_19_img_R2bEdRhsuo.png`):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` vẫn lấy góc trên bên trái theo hướng quỹ đạo đi vào nút giao**, **điểm đầu và điểm cuối không được trùng nhau**:
  - Bao gồm các vạch qua đường (`zebra crossing`) và khu chờ xe phi cơ giới, nhưng **KHÔNG bao gồm `Stopline`**.
  - **Phạm vi 3 nhóm cạnh (`V1.4`):** (1) Cạnh **đi vào**: áp sát dọc `Stopline` (không gồm `Stopline`; bậc thang lấy `Stopline` gần nút giao nhất); (2) Cạnh **đi ra**: lấy **vạch làn đường (`Border`) xuất hiện đầu tiên theo hướng đi ra** làm ranh giới, căn tề biên; (3) Cạnh **chuyển tiếp trung gian**: có `Roadedge` thì áp sát `Roadedge` nhưng không giao cắt; không có `Roadedge` thì tránh mảng xám thiếu point cloud và **kéo đường thẳng nối** (không cần cố đồ theo đường viền vùng xám).
  - Không giao cắt với `Goodpolygon` hay `Roadedge` (trừ dải cách ly cứng giữa 2 chiều — kéo thẳng qua bằng 2 điểm).
  - Kiểm tra ánh xạ 2D đảm bảo không có điểm cao độ bất thường.
  - **4 lỗi sai SOP thường gặp cần tránh** (`assets/sop/sop_20_img_doxcnBjO8z.png`..`sop_23_img_Fc37dgQyao.png`): vẽ cùng chiều kim đồng hồ, trùng điểm đầu–cuối, vẽ cách quá xa `Stopline`, vẽ thừa Mặt nút giao tại cảnh không rẽ trái/phải.
- **Các kịch bản phân loại, nội bộ Mặt nút giao và ngoại lệ (`Mục 3.5`, `3.10.4`, `3.12`, `3.13`, `4` — `V1.3 / V1.4 / V1.6`):**
  - **Không thể rẽ trái/rẽ phải (`Mục 3.12, 3.13`):** Kể cả có đèn giao thông và `1` hoặc `2` vạch ngựa vằn không topo → **KHÔNG gán Mặt nút giao** và không ngắt `Lane` (nếu `2` vạch ngựa vằn cách nhau `> 7 m` có vạch làn giữa → xử lý như 2 cảnh 1 vạch độc lập). *(Đối chiếu `300-10 2.1.1 (12)`: cảnh `2` vạch ngựa vằn không topo bản cũ gán cả 2 vạch + vùng giữa thành Mặt nút giao và ngắt `Lane`.)*
  - **Tiêu chí phân biệt Nhập/tách thường (KHÔNG vẽ) vs `Mặt nút giao chữ T` (`3.13`, `V1.6` bổ sung — sơ đồ: `assets/diagrams-vi/v16-t-junction-vs-merge-diverge.svg`):**
    - **10 kịch bản nhập/tách thông thường (`普通汇入汇出`) → KHÔNG vẽ Mặt nút giao:** đi thẳng 1/2 chiều, nhập `2→1` (1/2 chiều), tách `1→2` (1/2 chiều), và **4 kịch bản chữ T có nhánh phụ chỉ 1 chiều** (chỉ nhập vào HOẶC chỉ tách ra, trên đường chính 1 chiều hoặc 2 chiều không cắt chiều ngược).
    - **4 kịch bản CẦN vẽ `Mặt nút giao chữ T` (`丁字路口面`):** bắt buộc **nhánh phụ 2 chiều** (rẽ từ đường chính vào nhánh phụ VÀ từ nhánh phụ nhập ra đường chính, không cắt chiều ngược): (1) đường chính 1 chiều + phụ 2 chiều; (2) đường chính 2 chiều + phụ 2 chiều; (3) đường chính nhập `2→1` có dải phân cách cứng (`硬隔离`) bên trái + phụ 2 chiều; (4) đường chính tách `1→2` có dải phân cách cứng bên phải + phụ 2 chiều.
  - **Vòng xuyến (`3.5 (1.3–1.4)`, `3.13 (3–4)`, `V1.3/V1.4`):** Mặt nút giao **vào** vòng xuyến và **ra** vòng xuyến bắt buộc **vẽ tách riêng**, không được dùng chung 1 mặt nút giao. Riêng **vòng xuyến nhỏ đặc biệt nước ngoài (`海外特殊小环岛`, `V1.3`)** (trông giống vòng xuyến nhưng xe không chạy vòng quanh đảo giữa) → gán thành **`Mặt nút giao thường`**: nếu ở giữa là ký hiệu đảo an toàn thì vẽ vạch trái đứt phải liền + nét liền đúng thực tế (ngắt tại điểm đổi nét); nếu ở giữa có cách ly vật lý thì vẽ `Roadedge` bình thường và vùng nút giao vẫn gán `Mặt nút giao thường`.
  - **Bên trong Mặt nút giao chữ T vs Mặt nút giao thường (`3.13`, `V1.4`):**
    - *Mặt nút giao chữ T:* `Border` liên tục thực tế → không ngắt (`Nét liền`/`Nét đứt` đúng thực tế); `Lane` đủ 2 biên trái/phải → vẽ bình thường, không ngắt.
    - *Mặt nút giao thường:* `Border` chỉ gán theo 4 loại (`Vạch dẫn hướng nút giao`, `Vạch khu chờ tại nút giao`, `Vạch dẫn hướng phi cơ giới - đứt / - liền`); **`Lane` KHÔNG vẽ đường nào khác ngoại trừ `Làn khu chờ`**.
  - **Đường cấp thấp (`3.10.4`):** Ngã ba xe Ego có rẽ và đủ point cloud → gán `Mặt nút giao thường`; chỗ mở/ngã rẽ nhỏ xe Ego đi thẳng và nhánh thiếu point cloud → **không gán Mặt nút giao**.
  - **Lối vào khu dân cư/khuôn viên:** Chắc chắn là chữ T → gán `Mặt nút giao chữ T`; không phải chữ T → không gán. Đường chính–phụ tách bằng khu dẫn hướng → phạm vi Mặt nút giao chữ T có thể lấy khu dẫn hướng làm biên.
  - **Làn xe máy Brazil (`3.15`):** **Không** gán các ký hiệu `RoadMarker` nằm bên trong làn xe máy Brazil.
  - **Khu vực dẫn hướng trong vòng xuyến (`3.5.4a`) & trạm thu phí (`3.6.5`):** Gán trung thực; `Lane` không được vẽ đè lên khu vực dẫn hướng.
  - **Case bổ sung đặc biệt (`海外案例补充 V1.0–V1.6`, cập nhật `2026-12-29`):** Vạch ngựa vằn cắt ngang 2 chiều có 2 kết cấu phân tách rõ → vẽ **2 đa giác** (không rõ thì vẽ **1**). Mũi tên nhập làn trái/phải → hướng khung **theo chiều làn** (không xoay theo mũi tên chéo). **KHÔNG gán:** dải caro bàn cờ (`棋盘格样式`), vạch chéo xanh dày ven lề, mũi tên xung đột hướng, mũi tên thi công bị gạch chéo `×` (bỏ cả `×` lẫn mũi tên), mũi tên dọc/ngang cạnh/dưới ký hiệu xe đạp, và **khung vạch liền trắng chữ `U` có ký hiệu `>` tăng cường làn xe đạp trước mũi đảo (Pháp `12-24`: `不属于导流区`, chỉ vẽ `Border` vạch liền ngoài, không gán `Vùng đảo dẫn hướng`)**. Khu cấm dừng hình `X` / lưới / **hình tròn gạch chéo giữa ngã tư** (đa giác tròn CCW) / kiểu Úc → **`Khu vực cấm dừng đỗ` (`禁停区`)**; zíc-zắc ven lề → **`海外禁停区`**. Vạch liền nối vùng sơn trắng đặc tách/nhập → kéo dài `Border` + gán vùng trắng đặc (`白色区域`) là `Vùng đảo dẫn hướng`; đảo dẫn hướng viền kép → đa giác bọc **mép trong** + vẽ `Border` cả 2 mép. Ký hiệu **2 người đi bộ trong tam giác** → gộp **1 khung**; xe đạp trong tam giác → 1 khung sát hình xe đạp — đều **bỏ khung tam giác ngoài**. Nút giao chữ nhất cấm rẽ hoặc chỉ là lối vào tòa nhà → không vẽ Mặt nút giao; ngã ba 3 nhánh đều một chiều (`三叉路口`) không khớp kiểu chữ T → gán `Mặt nút giao thường`; nút giao đặc biệt có giao cắt + vạch dừng → `Mặt nút giao đặc biệt nước ngoài`; nút giao siêu lớn → vẽ 1 Mặt nút giao bao trọn. **Châu Âu S-Curve (`欧洲S弯`, `12-28/29`):** nút giao đặc biệt kiểu Đức (`特殊的交叉口`, có làn chờ rẽ trái riêng & tiểu đảo tam giác) → **KHÔNG vẽ Mặt nút giao**, ngắt rời đầu làn chờ rẽ trái & nhánh vào; cụm 3 vạch nét đứt ngang sau `Stopline` (`路口斑马线与非机动车引导线`) → dải giữa vạch 1 & 2 gán đa giác **`Vạch qua đường` (`斑马线`)** (không vẽ `Border` cho vạch 1–2), vạch đứt ngang thứ 3 gán `Border` **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** (sơ đồ: `assets/diagrams-vi/v16-europe-s-curve-and-brazil-cases.svg`).
