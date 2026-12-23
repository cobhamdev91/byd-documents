# Giải đáp tình huống thực hành gán nhãn BYD Nước ngoài V1.6 (Q&A)

Nguồn gốc có ảnh minh họa thực tế: `versions/haiwai-v1.2/qa.md` (đã đồng bộ `V1.6`, `V1.5` & Case đặc thù Pháp).

## Tình huống 1 — Khoảng hở Roadedge tại hốc vỉa hè lát đá có hàng rào sắt

- **Kết luận:** **Bắt buộc gán `Roadedge`**, không để trống khoảng hở giữa hai đoạn `Flat_curb` và `Height-varying curb` khi phía sau hốc lát đá có hàng rào sắt bịt kín và vạch đỗ xe máy/xe đạp (không phải ngã rẽ cho ô tô; ảnh thực tế: `assets/haiwai-v1.2/qa_01_roadedge_recess.jpg`).
- **Cách vẽ & thuộc tính:** Vẽ nối tiếp dọc **mép ngoài tiếp giáp giữa mặt đường nhựa và nền đá** cho đồng nhất toàn tuyến; đoạn hạ cốt phẳng ngang mặt đường để `Flat_curb` (`平路沿`), đoạn bó vỉa bắt đầu nhô cao rõ rệt ngắt đổi sang `Height-varying curb` (`高度变化路沿`). *(Căn cứ: V1.2 Mục `2.3`, `3.1.6 (7, 9)`.)*

## Tình huống 2 — Vị trí Lane trên đường có chỗ đỗ xe theo V1.2

- **Kết luận:** **`Lane` đặt chính giữa phần mặt đường lưu thông KHÔNG TÍNH khu đỗ xe** — tức tính từ ranh giới khu đỗ xe (vạch biên chỗ đỗ hoặc mép hông/bánh xe dãy xe đỗ) tới `Border` trung tâm hoặc mép đường đối diện (ảnh: `assets/haiwai-v1.2/p64_02_xref449.png`, `assets/haiwai-v1.2/p65_01_xref453.png`). **Không** vẽ `Lane` cho khu đỗ xe.
- **Theo tổng bề rộng phía có chỗ đỗ (gồm chỗ đỗ — `V1.5 Mục 3.7`):**
  - Tổng rộng **`< 6 m`**: vẽ `1` `Lane` giữa phần không tính chỗ đỗ và gán **`Làn thường`** (`普通车道`). *(Quy tắc cũ `V1.2–V1.4` gán `Làn siêu rộng không vạch` khi phần còn lại `> 3.5 m` đã bị bãi bỏ ở `V1.5`.)*
  - Tổng rộng **`≥ 6 m`**: đoạn có chỗ đỗ vẽ giữa phần không tính chỗ đỗ và gán **`Làn siêu rộng không vạch nước ngoài`**; tại vị trí **hết chỗ đỗ xe**, tạo nối topo **`1 tách nhiều`** chia đều `3 m`/làn cho đoạn rộng phía sau (đoạn nối vùng không vạch gán `Làn khu vực không vạch` theo `V1.5 Mục 3.1.4 (10)`).
- **Đối chiếu Mục `3.4` & `4`:** Đường có bồn hoa cứng + xe đỗ chỉ còn 1 làn chạy → bỏ qua chỗ đỗ, vẽ như làn thường; dãy ô đỗ ven lề rộng `< 3 m` → không gộp thành làn siêu rộng.

## Tình huống 3 — Border bên phải xe Ego khi không có vạch kẻ và căn Lane theo bánh xe đỗ

- **Về `Border` bên phải xe Ego:** **Chỉ vẽ khi mặt đường có vạch kẻ thực tế** (Mục `3.7`); tuyệt đối không suy đoán bù vẽ `Border` ảo. Riêng đường thường có vạch đứt ở biên chỗ đỗ mà phần lưu thông còn lại `< 3 m` (Mục `3.4`) thì cũng không vẽ vạch đứt biên chỗ đỗ.
- **Về `Lane` khi không có vạch chỗ đỗ:** Đặt `Lane` ở chính giữa khoảng từ `Border` trung tâm / mép đường bên kia tới mép hông/bánh xe gần làn xe Ego nhất; **giữ `Lane` thẳng đều theo cả dãy xe đỗ**, không bẻ cong lượn theo từng chiếc xe đỗ hay khe hở nhỏ giữa 2 xe.

## Tình huống 4 — Cầu nối 1 tách nhiều và quy chuẩn hình học kết nối Topo

- **Kết luận:** Cầu nối `1 tách nhiều` (`1 → N`) khi hết chỗ đỗ xe chính là **kết nối topo (tách làn)** của `Lane`.
- **6 quy tắc bắt buộc khi vẽ topo (`3.1.4`):** (1) Ngắt đoạn tại điểm tách/nhập và **snap chung đúng 1 tọa độ điểm** (`咬合连接`); (2) Góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`**; (3) Cấm nối làn khẩn cấp với làn khác và cấm nối cơ giới với phi cơ giới; (4) Mở rộng `≥ 6 m` chia đều `3 m`/làn từ điểm vạch biên bắt đầu song song; (5) Khi tách `1 → 2` / nhập `2 → 1`: cách vạch bên cạnh **`> 1.3 m`**, chiều dài đoạn tách/nhập **`< 90 m`**; (6) Nhiều làn nhập vào có vạch phân tách thì nhập từng điểm riêng, không có vạch phân tách thì gộp thành `1` đường rồi mới nhập.

## Tình huống 5 — Lane sau Stopline xe cơ giới khi có khu chờ xe phi cơ giới trước ngã tư

- **Kết luận:** **KHÔNG vẽ tiếp `Lane` sau `Stopline` xe cơ giới.** `Lane` đi vào nút giao dừng lại ngay tại `Stopline` xe cơ giới, không vẽ vượt vào khu chờ xe phi cơ giới hay vào trong ngã tư; chỉ vẽ `Lane` mới ở phía thoát ra bên kia ngã tư (ảnh: `assets/haiwai-v1.2/p47_02_xref370.png`).
- **Căn cứ:** Kịch bản vạch dừng kép (`3.1.7 (5)`) chỉ gán `Stopline` cho xe cơ giới, không gán `Stopline` cho xe phi cơ giới, không gán `Border` giữa hai vạch dừng, vùng giữa gán `RoadMarker` loại `Khu chờ xe phi cơ giới` (`Non-motorized vehicle waiting area`). Cạnh Mặt nút giao nằm sát khít ngay sau `Stopline` xe cơ giới (`3.1.8 (6.2)`). Nếu hết chỗ đỗ xe ngay sát `Stopline` thì dừng `Lane` tại `Stopline`, không tách `1 → N` sau `Stopline`. *(Ngoại lệ vẽ `Lane` qua vạch ngựa vằn chỉ áp dụng cho **khu chờ ô tô** ở Mục `3.8`, không áp dụng cho khu chờ xe phi cơ giới.)*

## Tình huống 6 — Quy tắc khi nào Snap nối liền và khi nào để hở 40 cm giữa các đường khác thuộc tính

- **Khi đổi thuộc tính trên cùng 1 đường liên tục (`Lane`, `Border`, `Roadedge`):** **ĐỒNG NHẤT là ngắt đoạn và snap nối liền chung 1 tọa độ điểm** — không để hở `20–40 cm`.
- **Ngưỡng khe hở `≤ 40 cm`:** **CHỈ áp dụng duy nhất cho `Roadedge` ở biên ngã rẽ nằm giữa 2 mép đường lân cận NGƯỢC CHIỀU nhau** (`3.1.6 (10)` — ngắt đôi ở chính giữa hoặc góc kẹp lớn nhất, khe hở `≤ 40 cm`), không áp dụng cho `Lane` hay `Border`.
- **Các trường hợp để hở (không snap) theo từng đối tượng:**
  - **`Lane`:** Không nối khớp vào/ra vòng xuyến (`3.5`); cấm nối làn khẩn cấp / phi cơ giới (`3.1.4 (7)`); nhánh đường cấp thấp không nối topo vào đường chính (`3.10.1 (5)`); đi vào nút giao dừng tại `Stopline`.
  - **`Border`:** Khi nối đơn ↔ kép, đầu mút của **vạch còn lại** (góc lệch lớn hơn) trong cặp vạch kép để hở (`3.1.5 (8)`); giao cắt thực tế có miệng mở/khe hở thì vẽ rời theo thực tế (`3.1.5 (9)`).
  - **`Roadedge`:** Chỉ để hở `≤ 40 cm` tại biên ngã rẽ ngược chiều (`3.1.6 (10)`).

## Tình huống 7 — Phân biệt F3 (snap điểm) với U (hợp dây) và các trường hợp cần bật F3

- **Phân biệt thao tác (`SOP 2.2`, `3.4.3.4`):** `F3` (`Point Snapping`, mặc định **TẮT** khi vẽ) giữ các đường là đối tượng riêng nhưng hút đầu mút dùng chung đúng 1 tọa độ điểm; `U` (`Merge Line`) gộp nhiều đường cùng thuộc tính thành 1 đối tượng.
- **Các trường hợp bật `F3` snap chung điểm:**
  - `Lane`: đổi thuộc tính (`type`, `direction`), tách/nhập topo (`1→N`, `N→1`, `N→N`, `N→M`, góc `< 45°`), nhánh nối ngang chính–phụ (`3.9`), quay đầu (`3.2`), khu chờ ô tô (`3.8`), trạm thu phí (`3.6`), khép vòng tròn trong vòng xuyến (`3.5`).
  - `Border`: đổi hướng/loại/màu/độ rộng (`3.1.5 (4)`), giao cắt `1 ↔ nhiều` thực tế nối liền (`3.1.5 (9)`), đơn ↔ kép snap vào 1 vạch có góc lệch nhỏ hơn (`3.1.5 (8)`).
  - `Roadedge`: đổi `type` (`Flat_curb` ↔ `Height-varying curb`) trên cùng dải mép đường cùng chiều (`Bản nháp trang 83`).

## Tình huống 8 — Hai Border trắng cùng chiều có đoạn sơn cong ở đầu

- **Kết luận:** **Không nối (`F3`) và không vẽ đoạn cung cong** (ảnh: `assets/haiwai-v1.2/qa_08_border_same_dir_arc.jpg`). Mỗi `Border` dừng tại tiếp điểm bắt đầu cung và giữ hai đầu mút để hở.
- **Căn cứ suy luận:** Quy tắc bỏ cung chữ U ở `3.1.5 (10)` (không thể hiện phần cung nối ngang qua làn) kết hợp `3.1.5 (9)` (chỉ snap cho giao cắt tách/nhập `1 ↔ nhiều`).

## Tình huống 9 — Ô vạch vàng có dấu X vàng bên trong và có xe đỗ đè lên

- **Kết luận:** Không phân biệt cấm đỗ hay cấm dừng — gán `Roadmarker` **`Khu vực cấm dừng đỗ` (`禁停区`, mã `20`)** (dạng thu gọn của lưới mắt võng vàng; phân biệt với `海外禁停区` là zíc-zắc ven lề; ảnh: `assets/haiwai-v1.2/qa_09_yellow_x_noparking.jpg`).
- **Quy tắc vẽ & `Border`:** Xe đỗ đè lên không ảnh hưởng; vẽ đa giác ngược chiều kim đồng hồ bám viền ngoài ô vàng — **lưu ý cập nhật `V1.4` (`3.1.8 (5)`): điểm đầu góc trên trái tính theo hướng lưu thông thực tế của đường** (thay cho hướng quỹ đạo ở V1.2). `Border` chạy qua ô bù nối thông theo `3.1.5 (15)` (cùng loại giữ nguyên, khác loại gán nét liền, che kín màu theo màu ô vàng) trừ chỗ mở dải phân cách hoặc tách/nhập làn (`3.1.5 (16)`).

## Tình huống 10 — Hai vạch dừng song song trước mặt Ego (nét liền rồi đến nét đứt)

- **Kết luận:** Chỉ vẽ **`1` `Stopline` duy nhất tại vạch đầu tiên theo chiều xe chạy (vạch nét liền gần Ego nhất)** với `type = Vạch dừng` (`停止线`); vạch nét đứt phía sau không gán `Stopline` (`SOP 3.9.1`, `3.1.7 (1, 4)`). `Vạch dừng nước ngoài` (`海外停止线`) chỉ dùng khi vạch gần Ego nhất là nét đứt (`2.4.2`).

## Tình huống 11 — Đối tượng được vẽ và không vẽ bên trong giao lộ

- **`Lane`:** Kéo tới sát nút giao (`3.1.4 (11)`), chiều vào dừng tại `Stopline` xe cơ giới (ngoại lệ khu chờ ô tô `3.8` đi qua ngựa vằn tới `Stopline` khu chờ), **chiều ra kéo tề biên với cạnh thoát `Mặt nút giao` (`V1.4`)**; trong `Mặt nút giao chữ T` vẽ bình thường nếu đủ 2 biên (`3.13` `V1.4`), còn trong `Mặt nút giao thường` không vẽ thêm `Lane` nào ngoài `Làn khu chờ` và không vẽ trong vạch dẫn hướng nút giao / phi cơ giới (`3.1.4 (12, 16)`).
- **`Border`:** Chỉ vẽ khi có sơn thực tế (`Mặt nút giao chữ T` không ngắt nếu liên tục theo `3.13` `V1.4`; `Mặt nút giao thường` dùng 4 loại `Vạch dẫn hướng nút giao`, `Vạch khu chờ`, `Vạch dẫn hướng xe phi cơ giới` đứt/liền); không vẽ `Border` giữa 2 vạch dừng trong kịch bản vạch dừng kép (`3.1.7 (5)`).
- **`Roadedge` & `Stopline` & `Roadmarker`:** Mọi góc ngã rẽ đều phải vẽ `Roadedge` (ngược chiều thì ngắt hở `≤ 40 cm` theo `3.1.6 (10)`); `Stopline` chỉ gán cho xe cơ giới (với vạch dừng kép `3.1.7 (5)`); `Mặt nút giao` bắt đầu sát ngay sau `Stopline` (không gồm `Stopline`, tránh mảng xám lớn thiếu point cloud theo `3.1.8 (6)`), không vẽ `Mặt nút giao` khi nút giao cấm rẽ trái/phải (`3.13 (2)`) hoặc ngã rẽ nhỏ Ego đi thẳng thiếu point cloud nhánh (`3.10.4 (2)`).

## Tình huống 12 — Vạch dừng, ký hiệu xe đạp rồi đến vạch ngựa vằn (không có vạch dừng thứ 2)

- **Kết luận:** Theo xác nhận của QA/QC và `SOP 3.9.2`, **vẫn gán đa giác `Khu chờ xe phi cơ giới` (`非机动车等待区`)** bao vùng chờ xe đạp từ ngay sau `Stopline` ô tô tới mép vạch ngựa vằn; `Mặt nút giao` trùm lên cả khu chờ và ngựa vằn; `Stopline` chỉ gán cho vạch dừng ô tô; `Lane` dừng tại `Stopline`; không vẽ `Border` và **không vẽ khung `Biển/ký hiệu xe đạp`** bên trong khu chờ (`3.1.7 (5)`, cập nhật `2026-12-14`).

## Tình huống 13 — Border, vị trí Lane và chọn thuộc tính Lane trên đường có xe đỗ ven lề

- **Quy tắc (`2.1.2`, `3.4`, `3.7 V1.2`, ảnh: `assets/haiwai-v1.2/qa_13_parking_border_paris.png`):**
  - `Border` ranh giới dãy đỗ chỉ vẽ khi có sơn dọc thực tế (nối qua khoảng hở `H < 10 m`); không vẽ `Border` ảo khi không có sơn.
  - `Lane` luôn đặt chính giữa phần mặt đường lưu thông còn lại (**không tính diện tích xe đỗ**), kể cả khi chỗ đỗ không có vạch (căn từ mép ngoài bánh/thân xe đỗ, giữ thẳng đều theo dãy xe; hết dãy đỗ tách `1 → nhiều` nếu tổng lòng đường `≥ 6 m`).
  - **Thuộc tính `Lane` (cập nhật `V1.5` — tránh nhầm lỗi dịch):** `Làn đường khu vực không dây` (`无线区域车道`) dùng cho nối giao cắt **`N → M`**, **`1 → N` và `N → 1`** trong vùng không vạch (`V1.5 Mục 3.1.4 (10)`). Đo **tổng bề rộng phía có chỗ đỗ `W_total`** (`V1.5 Mục 3.7`): **`W_total < 6 m`** chọn **`Làn thường`** (`普通车道`); **`W_total ≥ 6 m`** không vạch chia làn chọn **`Làn siêu rộng không vạch (nước ngoài)`** (`海外无线超宽车道`). *(Nếu đỗ xe cả hai bên khiến phần giữa `< 2.5 m` nhưng xe vẫn đi qua được thì vẫn vẽ `Border` hai bên và `Lane` theo chiều thực tế — `Case V1.5`.)*

## Tình huống 14 — Roadedge tạo cung tròn tại góc ngã rẽ hoặc mũi đảo phân cách

- **Quy tắc đầu–đuôi dây (`3.1.6 (2, 10, 11)`, ảnh: `assets/haiwai-v1.2/qa_14_roadedge_island_unose.jpg`):** Xét theo chiều thứ tự điểm `Roadedge` (khớp hướng xe chạy cùng phía): cuối dây A gặp đầu dây B (cùng chiều dọc cung) → vẽ 1 đường liền hoặc snap chung điểm; cuối gặp cuối (đuôi gặp đuôi) hoặc đầu gặp đầu (ngược chiều dọc cung, ví dụ mũi chữ U đảo phân cách giữa 2 làn cùng chạy lên) → vẽ đủ cung nhưng bắt buộc ngắt đôi ở chính giữa / góc kẹp lớn nhất, khe hở `≤ 40 cm`, **không snap**.

## Tình huống 15 — Lane xe buýt có Border nét đứt thu hẹp trước Stopline

- **Quy tắc (`3.1.4 (3, 5, 6, 7)`, `3.3 (1, 3a)`, `SOP 2.3.1, 3.6.3`, ảnh: `assets/haiwai-v1.2/qa_15_bus_lane_merge_topo.jpg`):** Không để cụt và không kéo thẳng riêng lên `Stopline`; kéo chéo dây `Lane` buýt (giữ loại `Làn dành riêng cho xe buýt + Vịnh xe buýt`) cắt qua `Border` trắng nét đứt (tắt `F3` khi kéo qua, không ngắt `Border`, bấm `Ignore` nếu `Warning Tool` báo giao cắt hợp lệ này) để nhập topo (`2 → 1`, góc `< 45°`) vào dây `Lane` xanh lá trước `Stopline`. Bắt buộc dùng `Y` tách đôi dây xanh tại điểm nhập rồi bật `F3` snap 3 đầu dây chung 1 tọa độ điểm; hai đoạn dây xanh giữ nguyên loại `Làn thông thường`.

## Tình huống 16 — Khu chờ xe đạp trên làn ô tô, làn xe đạp tách riêng có 2 vạch dừng và dải caro qua giao lộ

- **Stopline & Khu chờ (`3.1.7 (1, 3, 5)`, `3.1.8 (2, 3)`, `SOP 3.9.2`, cập nhật `2026-12-14`, ảnh: `assets/haiwai-v1.2/qa_16_bike_track_camera.jpg`, `assets/haiwai-v1.2/qa_16_bike_track_bev_checkerboard.jpg`, sơ đồ: `assets/diagrams-vi/qa-bike-track-zebra-checkerboard.svg`):** Trong kịch bản vạch dừng kép (`3.1.7 (5)` — xếp trước–sau) chỉ gán `Stopline` xe cơ giới; ở đây làn xe đạp tách cứng có 2 vạch dừng riêng bên trong nên kéo `Stopline` ngang 3 làn ô tô (dừng ở mép dải bê tông, bỏ cả 2 vạch dừng bên làn xe đạp). Dải có 2 hình xe đạp giữa `Stopline` ô tô và `Zebra` gán đa giác `Khu chờ xe phi cơ giới` (`Lane` ô tô dừng tại `Stopline`; không vẽ `Border` và không vẽ khung `Biển/ký hiệu xe đạp` trong khu chờ); 2 hình xe đạp bên làn tách riêng gán khung chữ nhật `Biển/ký hiệu xe đạp` và bỏ mũi tên hướng đi trong làn phi cơ giới. `Zebra` vẽ đa giác ngược kim đồng hồ có cạnh `0 → 1` song song hướng làn; `Mặt nút giao` bắt đầu sát sau `Stopline` trùm cả Khu chờ, `Zebra` và dải caro.
- **Làn tách riêng, Dải bê tông & Dải caro (`3.1.4 (12, 16)`, `3.1.5 (18)`, `3.1.6 (2, 11)`, `Case V1.5`):** Theo `海外案例补充` (`双向的非机动车道`), làn xe đạp 2 chiều có vạch đứt ở giữa và 2 mũi tên ngược chiều hai bên vẽ **1 `Lane` phi cơ giới `Hai chiều` ở giữa** + `Border` đứt 2 chiều (chỉ tách 2 dây `Một chiều` khi QA lô task yêu cầu riêng; không nối topo với cơ giới); `Roadedge` ôm mũi chữ U dải bê tông thành 1 đường liền (đầu nối đuôi cùng chiều `↑ → ↓`). Tại dải caro bàn cờ (`damier`) qua miệng ngã rẽ: **không gán `Lane`, không gán `Roadmarker`** (`棋盘格样式` — `不需要标注`); 2 biên dọc caro dùng `Vạch dẫn hướng xe phi cơ giới - nét đứt` hoặc bỏ qua tùy xác nhận QA.

## Tình huống 17 — Quy tắc có vẽ và không vẽ tại làn xe phi cơ giới và khu chờ (Cập nhật 2026-12-14)

- **Cập nhật QA (`2026-12-14` & `V1.4 Mục 3.1.8 (1)`):** (1) **Không** vẽ khung `Biển/ký hiệu xe đạp` bên trong `Khu chờ xe phi cơ giới` (chỉ vẽ đa giác khu chờ); (2) **Không cần vẽ** ký hiệu hướng đi (mũi tên chỉ hướng) nằm bên trong làn xe phi cơ giới *(đã chính thức quy định trong `V1.4 Mục 3.1.8 (1)`: chỉ gán mũi tên xe cơ giới)*.
- **Tổng hợp đối tượng ở làn phi cơ giới trong `Goodpolygon`:** Có vẽ `Lane` phi cơ giới (miễn `≥ 2.5 m`, cấm nối cơ giới, bỏ qua đoạn đi ngang nút giao/caro); có vẽ `Border` chia chiều thực tế và `Vạch dẫn hướng xe phi cơ giới` qua nút giao (`3.1.5 (18)`); với `Stopline`, **chỉ bỏ vạch dừng xe phi cơ giới thứ 2 trong kịch bản vạch dừng kép (`3.1.7 (5)`)**, còn vạch dừng đơn liền mạch qua làn xe đạp vẽ theo sơn thực tế (`3.1.7 (1, 3)`); vẽ `Roadedge` ngoài cùng và ôm chữ U mũi dải bê tông (`3.1.6 (2, 8)` — mặt sau dải bê tông bị khuất 1 phần vẫn suy đoán bù nếu thẳng đều và nhìn rõ bề rộng trên BEV/2D; nếu loại trừ khỏi `Goodpolygon` theo `3.1.1 (2)` thì bỏ toàn bộ phần tử bên làn phi cơ giới).

## Tình huống 18 — Ký hiệu 2 dấu mũi tên chevron trỏ tới hình xe đạp ở giao lộ

- **Quy tắc (`2.5.2`, `3.1.8 (2)`, cập nhật `2026-12-14`, ảnh: `assets/haiwai-v1.2/qa_18_sharrow_chevron_bike.jpg`):** Vạch chỉ hướng xe đạp (*sharrow* `>>` + hình xe đạp): chỉ gán khung chữ nhật **`Biển/ký hiệu xe đạp`** (`自行车标志`) cho hình xe đạp nếu nằm trong `Goodpolygon`/point cloud hợp lệ (hướng khung theo hướng chỉ của `>>`); **không** gán 2 dấu `>>` thành `Mũi tên đi thẳng` và **không cần vẽ** ký hiệu hướng đi trong làn phi cơ giới.

## Tình huống 19 — Làn xe phi cơ giới tách cứng ngoài dải bê tông có mặt sau bị khuất

- **Quy tắc (`3.1.1 (2)`, `3.1.2 (2)`, `3.1.4 (3, 7)`, `3.1.6 (2, 7, 8, 10)`, `Case V1.5`, ảnh: `assets/haiwai-v1.2/qa_19_separated_bike_occluded_roadedge.jpg`):** Nếu dải xe đạp bị mờ (`< 50 m`) hoặc loại trừ khỏi `Goodpolygon` → chỉ vẽ `Roadedge` mép trong phía ô tô (`10→13`). Nếu rõ (`≥ 50 m`) và nằm trong `Goodpolygon` → vẽ đủ: `Roadedge` ngoài cùng bám chân rào/bó vỉa (`↑`); `Roadedge` dải bê tông ôm **chữ U liền nét** (`↑ 10→13` vòng mũi cột chắn xuống `↓` bên làn xe đạp — **suy đoán bù** mặt sau bị khuất nếu thẳng đều và rõ bề rộng theo `3.1.6 (8)`); `Border` đứt 2 chiều ở giữa; `Lane` phi cơ giới miễn ngưỡng `≥ 2.5 m`, cấm nối cơ giới, dừng trước dải caro (`海外案例补充`: 1 dây `Hai chiều` ở giữa nếu có vạch đứt + 2 mũi tên ngược chiều, chỉ tách 2 dây `Một chiều` khi QA lô task yêu cầu riêng).

## Tình huống 20 — Hàng ô vuông trắng T'2 sau Zebra ở nhánh 1 chiều gầm cầu và Mặt nút giao chữ T

- **Hàng ô vuông trắng sau `Zebra` (`2.4.2`, `3.1.5 (18)`, ảnh: `assets/haiwai-v1.2/qa_20_t2_squares_closeup.jpg`, `qa_20_overpass_branch_tjunction.jpg`):** Nhánh 1 chiều gầm cầu đi ra không có lối xe đạp nối hai bên vỉa hè → hàng ô vuông trắng `T'2` gán **`Stopline` — `Vạch dừng nước ngoài`** (`海外停止线`, đổi sang `Vạch giảm tốc nhường đường` nếu có tam giác ngược); `Lane` nhánh đi ra kéo xuyên qua `Zebra` và dừng tại `Stopline` này; `Zebra` nằm ngoài `Mặt nút giao`. *(Chỉ gán `Border` `Vạch dẫn hướng xe phi cơ giới - nét đứt` khi hàng ô vuông tạo hành lang xe đạp nối giữa hai bên vỉa hè.)*
- **Phân loại nút giao (`2.5.2`, `3.13` — CẬP NHẬT `V1.6`):** Theo sơ đồ tiêu chí mới `Spec V1.6 Mục 3.13` (`assets/diagrams-vi/v16-t-junction-vs-merge-diverge.svg`), **`Mặt nút giao chữ T`** bắt buộc **nhánh phụ 2 chiều** (rẽ vào được VÀ nhập ra được); giao điểm chữ T có **nhánh phụ 1 chiều** (chỉ nhập vào hoặc chỉ tách ra) là nhập/tách thường → **KHÔNG vẽ Mặt nút giao**. Do nhánh gầm cầu là **nhánh 1 chiều chỉ nhập vào** (có 2 biển cấm ngược chiều), theo nguyên tắc chung `V1.6` là **không vẽ Mặt nút giao** *(riêng trường hợp miệng nhánh có đèn giao thông + `Zebra` + vạch dừng `T'2` này, chỉ vẽ `Mặt nút giao chữ T` nếu QA lô task chốt riêng theo đèn/vạch dừng; khi vẽ chữ T, làn đường chính đủ cả 2 biên trái/phải vẫn giữ `Lane` xuyên qua liên tục theo `V1.4 Mục 3.13`)*.

## Tình huống 21 — Zebra và vạch dừng kéo sang làn xe đạp bên phải với Khu chờ giữa Zebra và Stopline

- **Quy tắc (`2.4.2`, `3.1.4 (11)`, `3.1.7 (1, 3, 5)`, `3.1.8 (3, 6.2)`, `Case V1.5`, cập nhật `2026-12-14`, ảnh: `assets/haiwai-v1.2/qa_21_zebra_waitzone_stopline_bev.jpg`, sơ đồ: `assets/diagrams-vi/qa-zebra-waitzone-stopline-bike.svg`):**
  - **`1. Zebra`:** Bao trọn qua **cả 3 làn ô tô lẫn làn xe đạp bên phải** (ngược kim đồng hồ, cạnh `0 → 1` song song làn).
  - **`2. Khu chờ xe phi cơ giới`:** **CHỈ ngang 3 làn ô tô** (dừng trước làn xe đạp bên phải), **KHÔNG vẽ khung `Biển/ký hiệu xe đạp` bên trong**.
  - **`3. Stopline` (`Vạch dừng nước ngoài`):** Mục `3.1.7 (5)` chỉ cấm vạch dừng xe phi cơ giới thứ 2 trong kịch bản **vạch dừng kép xếp trước–sau**; không có điều khoản cấm kéo 1 vạch dừng đơn liền mạch sang làn xe đạp liền kề → nếu vệt sơn đứt chạy thẳng hàng sang làn xe đạp phải (không dải ngăn cứng), kéo thẳng **`1` dây `Stopline` 2 điểm hết vệt sơn thực tế** (`3.1.7 (1, 3)`) *(chỉ ngắt trước làn xe đạp nếu QA lô task chốt riêng)*.
  - **`Lane`, `Border` & `Mặt nút giao`:** `Border` chia làn ô tô dừng trước `1`; 3 `Lane` ô tô xuyên qua `1` & `2` dừng tại `3`; `Mặt nút giao` bắt đầu sát sau `3` (không trùm `2` & `1`); hình xe đạp nằm riêng trên làn xe đạp bên phải (ngoài vùng `2`) vẫn vẽ khung `Biển/ký hiệu xe đạp`; dải caro bỏ `Lane`/`Roadmarker` (`海外案例补充`).
