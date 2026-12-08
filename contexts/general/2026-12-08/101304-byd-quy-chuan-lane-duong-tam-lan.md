# Quy chuẩn gán nhãn Lane — Đường tâm làn (V1.2 & đối chiếu 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/01-lane.md`, `guides/thuat-ngu/lan-thuy-trieu.md`, `guides/thuat-ngu/quan-he-topo.md`, `versions/haiwai-v1.2/full-spec.md`.

## Thuộc tính Đường tâm làn Lane (V1.2 và mã 300-10 v3.2.1)

Đường tâm làn (`Lane`) là đường nối ảo dạng `Polyline` biểu đạt chính giữa làn đường, thứ tự điểm bắt buộc **khớp với hướng xe chạy**.

- **`lane_id`:** Tự động tăng dần từ `0`.
- **`direction`:** `Một chiều` (`单向`, mã `300-10 = 0`) hoặc `Hai chiều` (`双向`, mã `300-10 = 1`).
- **`type` — 14 loại làn đường (V1.2):**
  - `Làn thường` (`普通车道`, `300-10 = 0`): Làn xe cơ giới thông thường.
  - `Làn thủy triều` (`潮汐车道`, `300-10 = 1`): Làn đảo chiều theo giờ cao điểm; biên là 2 cặp vạch nét đứt kép màu vàng, thường có chữ `潮汐车道` và biển khung giờ/đèn giá long môn. Phân biệt với `Làn biến đổi` (`type = 2`): làn thủy triều đổi **chiều chạy tới/lùi**, còn làn biến đổi luôn chạy 1 chiều tới nút giao và chỉ đổi mũi tên rẽ/đi thẳng.
  - `Làn biến đổi` (`可变车道`, `300-10 = 2`): Chủ yếu tại nút giao, có chữ `可变车道` hoặc vạch răng cưa chéo màu trắng hướng vào lòng làn.
  - `Làn khẩn cấp` (`应急车道`, `300-10 = 3`): Làn chạy/dừng khẩn cấp; **cấm nối topo** với bất kỳ loại làn nào khác.
  - `Làn xe phi cơ giới` (`非机动车道`, `300-10 = 4`): Dành cho xe đạp, xe phi cơ giới, xe máy; **cấm nối topo** với làn cơ giới.
  - `Làn dành riêng cho xe buýt + Vịnh xe buýt (V1.2)` (`公交专用车道+公交港湾`, `300-10 = 5` chỉ làn buýt): Nhận diện qua 2 vạch đứt vàng, chữ `公交专用车道` / `BUS`, hoặc biển xanh xe buýt; trong V1.2 áp dụng cho **toàn bộ tâm làn tại vịnh dừng xe buýt (Mục 3.3)**.
  - `Làn chờ` (`等待车道`, `300-10 = 6`): Làn khu chờ rẽ trái / đi thẳng / rẽ phải cho ô tô tại nút giao.
  - `Làn khu vực không vạch` (`无线区域车道`, `300-10 = 7`): Dùng cho các đoạn nối giao cắt trong kịch bản biến đổi `N → M` qua vùng không vạch.
  - `Làn khu vực không vạch trước trạm thu phí` (`收费站前无线区域车道`, `300-10 = 8`): Đoạn không vạch dẫn vào/ra trạm thu phí.
  - `Làn tàu điện nước ngoài` (`海外有轨电车车道`, chỉ `V1.2`): Chỉ gán khi có **cách ly vật lý** với làn cơ giới (áp dụng cả Hồng Kông); nếu dùng chung làn cơ giới hoặc nằm trong khu cấm dừng thì gán `Làn thường`.
  - `Làn xe taxi nước ngoài` (`海外出租车道`, chỉ `V1.2`): Làn dành riêng cho taxi.
  - `Làn dành riêng cho xe cảnh sát nước ngoài` (`海外警车专用道`, chỉ `V1.2`): Làn dành riêng cho xe cảnh sát.
  - `Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道`, chỉ `V1.2`): Áp dụng theo Mục `3.7` (`≥ 6 m`, `3.5 m < W < 6 m`, và kịch bản có chỗ đỗ xe).
  - `Khác` (`其他`, `300-10 = 99`).

## Quy tắc hình học và Quan hệ Topo Đường tâm làn Lane

- **Tính đầy đủ và ngưỡng bề rộng:** Gán mọi làn trong vùng hợp lệ (rõ thì gán thẳng, che một phần nhưng suy luận liên tục thì suy đoán bù, che kín không căn cứ thì không gán). Bề rộng làn phải **`≥ 2.5 m`** (ngoại trừ làn khẩn cấp, làn phi cơ giới, làn xe máy).
- **Ngắt đoạn và bắt dính (Topo):** Ngắt đoạn tại điểm đổi thuộc tính (`type`, `direction`) hoặc điểm tách/nhập topo; hai đoạn trước và sau bắt buộc **dùng chung đúng 1 tọa độ điểm (snap khớp chặt / 咬合连接)**; góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`**.
- **Ràng buộc cấm nối topo:** Tuyệt đối **cấm nối** `Làn khẩn cấp` với bất kỳ loại làn nào khác; **cấm nối** làn xe cơ giới với `Làn xe phi cơ giới`. Cho phép nối cùng loại hoặc làn đặc biệt với làn thường (đoạn nối ưu tiên mang thuộc tính làn đặc biệt; nếu trước và sau đều là làn đặc biệt thì theo làn phía sau).
- **Làn mở rộng hoặc thu hẹp dần (`1 → N` / `N → 1`):** Điểm kết thúc đoạn chuyển tiếp là nơi vạch biên bắt đầu song song hướng đường. Nếu bề rộng sau biến đổi **`≥ 6 m`**: chia đều gần `3 m`/làn ($N = \lfloor W/3 \rfloor$) và nối topo `1 tách N`. Nếu **`< 6 m`**: không tách, nối `1-1`.
- **Thông số hình học khi tách `1 → 2` / nhập `2 → 1`:** Tâm làn tách/nhập cách vạch làn bên cạnh **`> 1.3 m`**; chiều dài đoạn tách/nhập **`< 90 m`**. Nhiều làn nhập vào: có vạch phân tách giữa các làn → nhập từng điểm riêng; không có vạch phân tách → gộp thành 1 đường rồi mới nhập vào làn chính.
- **Khu vực không vạch `N → N` (số làn không đổi, `V1.1`):** Thuộc tính trước và sau giống nhau → **không ngắt đoạn**, vẽ 1 đường liên tục. Thuộc tính thay đổi → ngắt đoạn và ưu tiên gán loại làn cơ giới đặc biệt (xe buýt / thủy triều / biến đổi).
- **Khu vực không vạch `N → M` ($N, M \ge 2$, `V1.1`):** Phía gán nhãn nối **tất cả các cặp khả dĩ** (ví dụ `2 × 3 = 6` đường), ngắt đoạn ở hai mép vùng không vạch và gán `Làn khu vực không vạch` (`type = 7`) cho các đoạn nối chéo ở giữa *(phía tích hợp dữ liệu sẽ tự tỉa nhánh và gộp long instance sau)*.
- **Vào/ra nút giao và vạch dẫn hướng:** Không có vạch làn trước/sau nút giao vẫn phải kéo `Lane` tới sát `Stopline` / cạnh Mặt nút giao. **Không** gán `Lane` bên trong vạch dẫn hướng nút giao và vạch dẫn hướng xe phi cơ giới đi ngang.

## Quy tắc Lane cho kịch bản Quay đầu, Vịnh xe buýt, Chỗ đỗ xe và Làn siêu rộng không vạch (V1.2)

- **Làn quay đầu chuyên biệt (`Mục 3.2`, `V1.2`):** Nối topo với tâm làn khác; đối diện nhiều làn cũng chỉ vẽ `1` làn quay đầu. Cấm xung đột luật giao thông: **cấm quay đầu** qua vạch liền đơn / vạch liền kép; vạch kép liền–đứt chỉ được quay đầu từ phía **nét đứt**.
- **Vịnh dừng xe (`Mục 3.3`, `V1.2`):** Tâm làn vịnh xe buýt gán `Làn dành riêng cho xe buýt + Vịnh xe buýt`. Vịnh dừng khẩn cấp **không** vẽ tâm làn. Vịnh dừng nằm ngoài làn phi cơ giới: vạch ngăn **nét đứt** → vẽ nối vào vịnh và ngắt làn phi cơ giới trước/sau chỗ chuyển làn; vạch ngăn **nét liền** → không vẽ vào vịnh; nếu mở song song thẳng không tách nhập → không tạo topo.
- **Làn siêu rộng không vạch nước ngoài (`Mục 3.7`, `V1.1–V1.2`):**
  - Đường hai chiều tổng rộng **`≥ 6 m`**: chia đôi ranh giới hai chiều, mỗi bên chia đều `≥ 3 m`/làn, hướng **Một chiều**, loại `Làn siêu rộng không vạch nước ngoài`.
  - Đường hai chiều chỉ có 1 bên `≥ 6 m`: chia đều bên đó `≥ 3 m`/làn, hướng **Một chiều**.
  - Đường hai chiều `3.5 m < W < 6 m`: vẽ `1` đường **Hai chiều**; đường một chiều `3.5 m < W < 6 m`: vẽ `1` đường **Một chiều** — đều gán `Làn siêu rộng không vạch nước ngoài`.
- **Đường không vạch có chỗ đỗ xe (`Mục 3.7 V1.2`):** **Không tính khu đỗ xe** vào bề rộng đặt tâm làn — đặt `Lane` chính giữa phần mặt đường lưu thông thực tế (từ `Border` trung tâm / mép đường bên kia tới vạch biên chỗ đỗ hoặc mép hông/bánh xe của dãy xe đỗ), giữ đường thẳng đều theo dãy xe đỗ. **Không vẽ `Lane` cho chỗ đỗ xe.**
  - Tổng rộng (gồm chỗ đỗ) **`< 6 m`**: nếu phần không tính chỗ đỗ **`> 3.5 m`** → gán `Làn siêu rộng không vạch nước ngoài`.
  - Tổng rộng (gồm chỗ đỗ) **`≥ 6 m`**: đoạn có chỗ đỗ vẽ giữa phần không tính chỗ đỗ; tại vị trí **hết chỗ đỗ xe** tạo kết nối topo **`1 tách nhiều`** chia đều `3 m`/làn cho đoạn rộng phía sau.
- **Đường thường có chỗ đỗ xe (`Mục 3.4` & `Mục 4`):** Phần lưu thông `W ≥ 3 m` và khe hở giữa ô đỗ `H < 10 m` → tách thành 2 làn; `W < 3 m` → giữ `1` làn thường. Dãy ô đỗ ven lề bản thân rộng `< 3 m` hoặc đường có bồn hoa cách ly cứng chỉ còn 1 làn chạy → bỏ qua chỗ đỗ xe, không gộp thành làn siêu rộng.

## Quy tắc Lane cho Vòng xuyến, Trạm thu phí, Đường cấp thấp, Thi công và Xe máy Brazil

- **Vòng xuyến (`Mục 3.5`, `V1.2`):**
  - Trong vòng xuyến: có ít nhất `1` bên vạch làn → gán tâm làn; vạch bị mòn → gán khi phần còn thấy **`> 40%`** chu vi (hoặc có ký hiệu/đảo dẫn hướng xác nhận); không có vạch → không gán.
  - Tâm làn trong vòng xuyến **không nối khớp (`不挂接`)** với tâm làn ra/vào ngoài vòng xuyến; nối khép kín thành vòng tròn (trừ khi bị vạch đi thẳng cắt qua); ưu tiên tâm làn trong vòng xuyến khi xung đột; không đè lên khu vực dẫn hướng.
  - Ra/vào vòng xuyến: đủ 2 bên vạch → gán bình thường; chỉ 1 bên vạch → áp dụng quy tắc làn siêu rộng + số làn trước/sau ngựa vằn, ngắt theo vạch làn ngắn hơn, không nối topo.
  - Nhánh rẽ phải vòng xuyến: khoảng cách tới vạch vòng xuyến ngoài cùng **`< 4 m`** → vẽ `1` tâm làn ở giữa nối cả hai; **`> 4 m`** → vẽ tách riêng liên tục, không ngắt.
- **Trạm thu phí (`Mục 3.6`):** Đoạn vào/ra không vạch suy đoán bù tâm làn, gán `Làn khu vực không vạch trước trạm thu phí`, nối thành instance dài liên tục với tâm làn trong trạm theo **"nguyên tắc gần nhất"** (góc kẹp nhỏ nhất), các làn dư nối topo theo nguyên tắc gần nhất.
- **Khu chờ, Đường chính–phụ, Đường cấp thấp (`Mục 3.8–3.10`):**
  - Khu chờ ô tô (`3.8`): tâm làn xuyên qua ngựa vằn nối với tâm làn ngoài nút giao, ngắt đoạn và kết thúc tại `Stopline` khu chờ.
  - Đường chính–phụ không vạch (`3.9`): vẽ ngang chính giữa hai mép đường nhánh nối, snap vào tâm làn hai bên, hướng từ đường xe Ego sang đường phụ, gán `Làn thường hai chiều`.
  - Đường cấp thấp (`3.10.1`): rộng `< 6 m` → `1` làn hai chiều; rộng `> 6 m` → `2` làn **một chiều**; đoạn đổi bề rộng dài `< 60 m` giữ nguyên, **`> 60 m`** mới nối topo `1 ↔ 2`; không vẽ `Lane` trên đường đất chưa trải mặt; đường nhánh (dài `≥ 10 m`, rộng `≥ 2.5 m`) vẽ song song mép đường, **không nối topo**.
- **Thi công, Ngựa vằn, Xe máy Brazil, Thiếu point cloud (`Mục 3.11–3.15`, `4`):**
  - Thi công (`3.11.2`, `V1.1`): bị cọc tiêu ngăn nhưng vẫn đi được → vẫn gán; bị rào kín không đi được → không gán. Nếu 1 phần làn bị chặn: vạch ngăn làn bên cạnh là **nét đứt** (hoặc nét liền nhưng có biển chuyển làn rõ) → chuyển làn sang làn đi được; vạch ngăn **nét liền** không có biển → cho phép cụt đầu. Toàn tuyến bị bít kín → ngắt cụt ngang cạnh ngắn vạch làn/mép đường.
  - Ngựa vằn không topo (`3.12`): `1` hoặc `2` vạch ngựa vằn không rẽ trái/phải (và nhánh rẽ phải riêng) → `Lane` xuyên qua liên tục, không ngắt.
  - Làn xe máy Brazil (`3.15`, `V1.1`): **không** vẽ `Lane` bên trong.
  - Thiếu đám mây điểm (`Mục 4`): kéo `Lane` bằng cạnh ngắn của vạch làn bên cạnh, không cần ngắt đồng bộ.

## Ảnh mẫu BEV nhận diện các loại Lane và sơ đồ Topo

- `assets/haiwai-v1.2/p03_01_xref102.png` và `assets/300-10/t1_lane_type1_tidal.png`: Nhận diện `Làn thủy triều` (`潮汐车道`, 2 cặp vạch nét đứt vàng + chữ mặt đường/biển khung giờ).
- `assets/haiwai-v1.2/p03_02_xref104.png`: Nhận diện `Làn biến đổi` (`可变车道`, vạch răng cưa chéo trắng hướng vào lòng làn).
- `assets/haiwai-v1.2/p04_02_xref111.png`, `assets/haiwai-v1.2/p04_03_xref112.png`, `assets/haiwai-v1.2/p05_01_xref115.png`: Dấu hiệu nhận diện `Làn xe buýt` (vạch đứt vàng, chữ `BUS`, biển xanh xe buýt).
- `assets/haiwai-v1.2/p05_02_xref116.png` và `assets/haiwai-v1.2/p05_03_xref119.png`: `Làn tàu điện nước ngoài` có cách ly vật lý và `Làn siêu rộng không vạch nước ngoài`.
- `assets/haiwai-v1.2/p30_01_xref268.png` và `assets/haiwai-v1.2/p30_02_xref271.png`: Sơ đồ kết nối topo `1 → N`, quy tắc cấm nối làn khẩn cấp, và ngưỡng mở rộng `≥ 6 m` vs `< 6 m`.
- `assets/haiwai-v1.2/p31_02_xref277.png` và `assets/haiwai-v1.2/p32_01_xref281.png`: Sơ đồ vùng không vạch `N → N` đổi thuộc tính và `N → M` nối đủ cặp giao cắt.
- `assets/300-10/diag_2_1_1_11a_n_to_m_label.png` và `assets/300-10/diag_2_1_1_11b_n_to_m_integ.png`: Phân biệt trách nhiệm phía gán nhãn (`11a`, nối đủ mọi cặp, gán `type = 7`) với phía tích hợp (`11b`, tỉa nhánh & gộp long instance).
- `assets/haiwai-v1.2/p64_02_xref449.png` và `assets/haiwai-v1.2/p65_01_xref453.png`: Kịch bản `V1.2` đặt `Lane` trên đường có chỗ đỗ xe (`< 6 m` bỏ qua khu đỗ; `≥ 6 m` tách `1 → N` khi hết chỗ đỗ).

