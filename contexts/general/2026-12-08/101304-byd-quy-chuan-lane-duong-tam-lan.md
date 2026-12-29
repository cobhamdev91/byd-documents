# Quy chuẩn gán nhãn Lane — Đường tâm làn (V1.6 & đối chiếu 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/01-lane.md`, `versions/haiwai-v1.6/changes.md`, `versions/haiwai-v1.5/changes.md`, `versions/haiwai-v1.4/full-spec.md`, `assets/diagrams-vi/v15-lane-wireless-and-ultrawide.svg`, `assets/diagrams-vi/v16-safety-islands-and-france-cases.svg`.

## Thuộc tính Đường tâm làn Lane (V1.2 và mã 300-10 v3.2.1)

Đường tâm làn (`Lane`) là đường nối ảo dạng `Polyline` biểu đạt chính giữa làn đường, thứ tự điểm bắt buộc **khớp với hướng xe chạy**.

- **`lane_id`:** Tự động tăng dần từ `0`.
- **`direction`:** `Một chiều` (`单向` / `One-way`, mã `300-10 = 0`) hoặc `Hai chiều` (`双向` / `Bidirectional`, mã `300-10 = 1`).
- **`type` — 14 loại làn đường (V1.2):**
  - `Làn thường` (`普通车道`, `300-10 = 0`): Làn xe cơ giới thông thường.
  - `Làn thủy triều` (`潮汐车道`, `300-10 = 1`): Làn đảo chiều theo giờ cao điểm; biên là 2 cặp vạch nét đứt kép màu vàng, thường có chữ `潮汐车道` và biển khung giờ/đèn giá long môn (ảnh: `assets/haiwai-v1.2/p03_01_xref102.png`, `assets/300-10/t1_lane_type1_tidal.png`). Phân biệt với `Làn biến đổi` (`type = 2`): làn thủy triều đổi **chiều chạy tới/lùi**, còn làn biến đổi luôn chạy 1 chiều tới nút giao và chỉ đổi mũi tên rẽ/đi thẳng.
  - `Làn biến đổi` (`可变车道`, `300-10 = 2`): Chủ yếu tại nút giao, có chữ `可变车道` hoặc vạch răng cưa chéo màu trắng hướng vào lòng làn (ảnh: `assets/haiwai-v1.2/p03_02_xref104.png`).
  - `Làn khẩn cấp` (`应急车道`, `300-10 = 3`): Làn chạy/dừng khẩn cấp; **cấm nối topo** với bất kỳ loại làn nào khác.
  - `Làn xe phi cơ giới` (`非机动车道`, `300-10 = 4`): Dành cho xe đạp, xe phi cơ giới, xe máy; **cấm nối topo** với làn cơ giới.
  - `Làn dành riêng cho xe buýt + Vịnh xe buýt (V1.2 / V1.6)` (`公交专用车道+公交港湾`, `300-10 = 5` chỉ làn buýt): Nhận diện qua 2 vạch đứt vàng, chữ `公交专用车道` / `BUS`, hoặc biển xanh xe buýt (ảnh: `assets/haiwai-v1.2/p04_02_xref111.png`, `assets/haiwai-v1.2/p04_03_xref112.png`, `assets/haiwai-v1.2/p05_01_xref115.png`); áp dụng cho **toàn bộ tâm làn tại vịnh dừng xe buýt (Mục 3.3)** và **làn hỗn hợp xe buýt + xe phi cơ giới (`Spec V1.6 Mục 3.1.4 (17)`)**.
  - `Làn chờ` (`等待车道`, `300-10 = 6`): Làn khu chờ rẽ trái / đi thẳng / rẽ phải cho ô tô tại nút giao.
  - `Làn khu vực không vạch` (`无线区域车道`, `300-10 = 7`): Dùng cho các đoạn nối trong vùng không vạch của kịch bản `N → M`, **`1 → N` và `N → 1` (`V1.5`)**.
  - `Làn khu vực không vạch trước trạm thu phí` (`收费站前无线区域车道`, `300-10 = 8`): Đoạn không vạch dẫn vào/ra trạm thu phí.
  - `Làn tàu điện nước ngoài` (`海外有轨电车车道`, chỉ `V1.2`): Chỉ gán khi có **cách ly vật lý** với làn cơ giới (áp dụng cả Hồng Kông; ảnh: `assets/haiwai-v1.2/p05_02_xref116.png`); nếu dùng chung làn cơ giới hoặc nằm trong khu cấm dừng thì gán `Làn thường`.
  - `Làn xe taxi nước ngoài` (`海外出租车道`, chỉ `V1.2`): Làn dành riêng cho taxi.
  - `Làn dành riêng cho xe cảnh sát nước ngoài` (`海外警车专用道`, chỉ `V1.2`): Làn dành riêng cho xe cảnh sát.
  - `Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道`, chỉ `V1.2+`): Áp dụng theo Mục `3.7 (V1.5)` cho khu vực không vạch **`≥ 6 m`** *(đoạn `< 6 m` đổi sang `Làn thường` ở `V1.5`)*.
  - `Khác` (`其他`, `300-10 = 99`).

## Quy tắc hình học và Quan hệ Topo Đường tâm làn Lane (1→N, N→N, N→M)

- **Tính đầy đủ và ngưỡng bề rộng:** Gán mọi làn trong vùng hợp lệ (rõ thì gán thẳng, che một phần nhưng suy luận liên tục thì suy đoán bù, che kín không căn cứ thì không gán). Bề rộng làn phải **`≥ 2.5 m`** (ngoại trừ làn khẩn cấp, làn phi cơ giới, làn xe máy).
- **Ngắt đoạn và bắt dính (Topo):** Ngắt đoạn tại điểm đổi thuộc tính (`type`, `direction`) hoặc điểm tách/nhập topo; hai đoạn trước và sau bắt buộc **dùng chung đúng 1 tọa độ điểm (snap khớp chặt / `咬合连接`)**; góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`**.
- **Ràng buộc cấm nối topo:** Tuyệt đối **cấm nối** `Làn khẩn cấp` với bất kỳ loại làn nào khác; **cấm nối** làn xe cơ giới với `Làn xe phi cơ giới`. Cho phép nối cùng loại hoặc làn đặc biệt với làn thường (đoạn nối ưu tiên mang thuộc tính làn đặc biệt; nếu trước và sau đều là làn đặc biệt thì theo làn phía sau và nối thành 1 instance liên tục; ảnh: `assets/haiwai-v1.2/p30_01_xref268.png`).
- **Làn mở rộng hoặc thu hẹp dần (`1 → N` / `N → 1`):** Điểm kết thúc đoạn chuyển tiếp là nơi vạch biên bắt đầu song song hướng đường. Nếu bề rộng sau biến đổi **`≥ 6 m`**: chia đều gần `3 m`/làn ($N = \lfloor W/3 \rfloor$) và nối topo `1 tách N`. Nếu **`< 6 m`**: không tách, nối `1-1` (ảnh: `assets/haiwai-v1.2/p30_02_xref271.png`).
- **Thông số hình học khi tách `1 → 2` / nhập `2 → 1`:** Tâm làn tách/nhập cách vạch làn bên cạnh **`> 1.3 m`**; chiều dài đoạn tách/nhập **`< 90 m`**. Nhiều làn nhập vào: có vạch phân tách giữa các làn → nhập từng điểm riêng; không có vạch phân tách → gộp thành 1 đường rồi mới nhập vào làn chính.
- **Khu vực không vạch `N → N` (số làn không đổi, `V1.1`):** Thuộc tính trước và sau giống nhau → **không ngắt đoạn**, vẽ 1 đường liên tục. Thuộc tính thay đổi → ngắt đoạn và ưu tiên gán loại làn cơ giới đặc biệt (xe buýt / thủy triều / biến đổi; ảnh: `assets/haiwai-v1.2/p31_02_xref277.png`).
- **Khu vực không vạch `N → M`, `1 → N` và `N → 1` (`V1.1` / cập nhật `V1.5` — `3.1.4 (10)`):** Phía gán nhãn nối **tất cả các cặp khả dĩ** ở `N → M` ($N \ne M$), ngắt đoạn ở hai mép vùng không vạch và gán `Làn khu vực không vạch` (`type = 7`) cho các đoạn nối ở giữa. **Từ `V1.5`, cả kịch bản `1 → N` và `N → 1` trong vùng không vạch cũng bắt buộc gán `Làn khu vực không vạch`.**
- **Tiếp giáp nút giao, bên trong Mặt nút giao và vạch dẫn hướng (`3.1.4 (11–12, 16)`, `3.13` — `V1.4`):**
  - Kéo `Lane` tới vị trí nút giao để bảo đảm kết nối hoàn chỉnh (kể cả khi trước/sau thiếu vạch làn): chiều **đi vào** dừng tại **`Stopline`** và không vượt quá `Stopline` (ngoại trừ `Làn khu chờ`); chiều **đi ra** kéo dài **tề biên (căn thẳng hàng)** với mép của **`Mặt nút giao`**.
  - Bên trong **`Mặt nút giao chữ T`** (`丁字路口面`, `3.13`): khi vạch biên trái và phải của làn đầy đủ → vẽ `Lane` bình thường, không cần ngắt đoạn.
  - Bên trong **`Mặt nút giao thường`** (`常规路口面`, `3.13`): ngoại trừ **`Làn khu chờ`**, **KHÔNG vẽ bất kỳ `Lane` nào khác**.
  - **Không** gán `Lane` bên trong vạch dẫn hướng nút giao (`guide line`, kể cả nút giao nước ngoài) và vạch dẫn hướng xe phi cơ giới đi ngang.

## Quy tắc Lane cho Làn quay đầu chuyên biệt và Vịnh dừng xe (Mục 3.2, 3.3)

- **Làn quay đầu chuyên biệt (`Mục 3.2`, `V1.2`):** Nối topo với tâm làn khác; đối diện nhiều làn cũng chỉ vẽ `1` làn quay đầu. Cấm xung đột luật giao thông: **cấm quay đầu** qua vạch liền đơn / vạch liền kép; vạch kép liền–đứt chỉ được quay đầu từ phía **nét đứt**.
- **Vịnh dừng xe buýt (`Mục 3.3`, `V1.2`):** Tâm làn vịnh xe buýt bắt buộc gán `Làn dành riêng cho xe buýt + Vịnh xe buýt` (`公交专用车道+公交港湾`). Khi giữa vịnh và làn cơ giới có vạch làn, nối tâm làn vào vịnh đúng hình thái.
- **Vịnh dừng khẩn cấp ven đường (`紧急停靠区`):** Có biển báo hoặc chữ sơn mặt đường → **không** vẽ tâm làn bên trong.
- **Vịnh dừng nằm phía ngoài làn xe phi cơ giới:**
  - Vạch ngăn giữa làn cơ giới và làn phi cơ giới là **nét đứt** → vẽ tâm làn nối thông vào vịnh, ngắt đoạn làn phi cơ giới trước và sau chỗ chuyển làn.
  - Vạch ngăn là **nét liền** → **không** vẽ tâm làn vào vịnh.
  - Mở song song thẳng không có tách/nhập → **không** tạo kết nối topo cho tâm làn vịnh dừng.

## Quy tắc Lane cho Làn siêu rộng không vạch và Đường có chỗ đỗ xe (Mục 3.4, 3.7)

- **Làn siêu rộng không vạch nước ngoài (`Mục 3.7`, cập nhật `V1.5`):**
  - Đường hai chiều tổng rộng **`≥ 6 m`**: chia đôi ranh giới hai chiều, mỗi bên chia đều `≥ 3 m`/làn, hướng **Một chiều**, loại `Làn siêu rộng không vạch nước ngoài` (chỉ vẽ vạch thực tế, không vẽ vạch ảo).
  - Đường hai chiều chỉ có 1 bên `≥ 6 m` hoặc đường một chiều `≥ 6 m`: chia đều phần `≥ 6 m` với `≥ 3 m`/làn, hướng **Một chiều**, loại `Làn siêu rộng không vạch nước ngoài`.
  - **Đổi mới `V1.5` cho đoạn `< 6 m`:** Đường hai chiều tổng khu xe cơ giới **`< 6 m`** → vẽ `1` đường **Hai chiều**, loại **`Làn thường`** (`普通车道`); đường một chiều **`< 6 m`** → vẽ `1` đường **Một chiều**, loại **`Làn thường`**.
  - *(Đối chiếu `300-10 v3.2.1` Mục `2.7`)*: bản cũ dùng ngưỡng `5 m–6 m` gán `1` làn và `6 m ≤ W ≤ 7.5 m` gán `2` làn (mỗi làn `> 3 m`).
- **Đường không vạch có chỗ đỗ xe (`Mục 3.7`, cập nhật `V1.5`):** **Không tính khu đỗ xe** vào vị trí đặt tâm làn — đặt `Lane` chính giữa phần mặt đường lưu thông thực tế, giữ đường thẳng đều theo dãy xe đỗ. **Không vẽ `Lane` cho chỗ đỗ xe.**
  - Tổng bề rộng phía có chỗ đỗ (gồm chỗ đỗ) **`< 6 m`** (`V1.5`): vẽ `Lane` giữa phần không tính chỗ đỗ, gán **`Làn thường`** (`普通车道`).
  - Tổng bề rộng phía có chỗ đỗ (gồm chỗ đỗ) **`≥ 6 m`** (`V1.5`): đoạn có chỗ đỗ vẽ giữa phần không tính chỗ đỗ và gán **`Làn siêu rộng không vạch nước ngoài`**; tại vị trí **hết chỗ đỗ xe** tạo kết nối topo **`1 tách nhiều`** chia đều `3 m`/làn cho đoạn rộng phía sau.
- **Đường thường có chỗ đỗ xe (`Mục 3.4` & `Mục 4`):** Phần lưu thông `W ≥ 3 m` và khe hở giữa ô đỗ `H < 10 m` → tách thành 2 làn; `W < 3 m` → giữ `1` làn thường. Dãy ô đỗ ven lề bản thân rộng `< 3 m` hoặc đường có bồn hoa cách ly cứng chỉ còn 1 làn chạy → bỏ qua chỗ đỗ xe, không gộp thành làn siêu rộng.

## Quy tắc Lane cho Vòng xuyến (Mục 3.5 V1.2 và đối chiếu 300-10)

- **Làn bên trong vòng xuyến (`V1.2 / V1.4 / Case V1.5`):** Có ít nhất `1` bên vạch làn → gán tâm làn; vạch bị mòn → gán khi phần còn thấy **`> 40%`** chu vi (hoặc có ký hiệu/đảo dẫn hướng xác nhận). **Lưu ý `V1.4` & Case `V1.5` (vòng xuyến siêu lớn kiểu Khải Hoàn Môn — Pháp):** Chỉ tạo đường tâm làn bên trong vòng xuyến khi thực tế **có vạch sơn mặt đường** và các làn đạt bề rộng thông thường (**khoảng `2.5–3 m`**); nếu lòng vòng xuyến hoàn toàn không có vạch sơn thì **KHÔNG vẽ `Lane`** *(không áp dụng quy tắc `Làn siêu rộng không vạch` Mục `3.7`)*.
- **Không nối khớp và ưu tiên khép kín:** Tâm làn trong vòng xuyến **không nối khớp (`不挂接`)** với tâm làn ra/vào ngoài vòng xuyến; nối khép kín thành vòng tròn (trừ khi bị vạch đi thẳng cắt qua); ưu tiên tâm làn trong vòng xuyến khi xung đột với làn ra/vào; không vẽ đè lên khu vực dẫn hướng (`Channelization Surface`).
- **Ra/vào vòng xuyến (`V1.2` vs `300-10`):**
  - Trong **`V1.2` (`3.5.2c`)**: Đủ 2 bên vạch → gán bình thường theo chiều dài vạch hai bên; chỉ 1 bên vạch → áp dụng quy tắc làn siêu rộng + số làn trước/sau ngựa vằn, ngắt theo vạch làn ngắn hơn, không nối khớp và không tạo topo.
  - Trong **`300-10` (`2.5`)**: Tâm làn đi **vào** vòng xuyến kết thúc tại `Stopline` trước Mặt nút giao vòng xuyến; tâm làn đi **ra** bắt đầu từ cạnh Mặt nút giao vòng xuyến.
- **Nhánh rẽ phải vòng xuyến (`3.5.4b`):** Khoảng cách giữa vạch vòng xuyến ngoài cùng bên phải và vạch rẽ phải **`< 4 m`** → vẽ `1` tâm làn ở giữa nối cả hai; **`> 4 m`** → vẽ tách riêng liên tục, không ngắt đoạn.

## Quy tắc Lane cho Trạm thu phí, Khu chờ ô tô và Đường chính–phụ (Mục 3.6, 3.8, 3.9)

- **Trạm thu phí (`Mục 3.6`):** Đoạn vào/ra không vạch suy đoán bù tâm làn, gán `Làn khu vực không vạch trước trạm thu phí` (`type = 8`), nối `1-1` thành **instance dài liên tục** với tâm làn bên trong trạm theo **"nguyên tắc gần nhất"** (góc kẹp nối nhỏ nhất); các làn tăng thêm (lối vào) hoặc dư ra (lối ra) nối topo theo nguyên tắc gần nhất.
- **Khu chờ ô tô (`Mục 3.8`):** Tâm làn khu chờ (`type = 6`) **xuyên qua vạch ngựa vằn** nối với tâm làn ngoài nút giao, ngắt đoạn và kết thúc tại `Stopline` của chính khu chờ ô tô đó. *(Ghi chú tích hợp `300-10 2.8`: `type = 6` không nối thành instance dài liên tục với các tâm làn khác.)*
- **Đường chính–phụ không hướng, không vạch (`Mục 3.9`):** Vẽ ngang chính giữa hai mép đường nhánh nối, snap vào tâm làn hai bên, điểm đầu ở phía đường xe Ego hướng sang đường phụ, gán **`Làn thường hai chiều`**. *(Ghi chú tích hợp `300-10 2.9`: thuộc tính topo được gán `merge` ở khâu tích hợp.)*

## Quy tắc Lane cho Đường cấp thấp và Đường nông thôn (Mục 3.10 V1.2 và đối chiếu 300-10)

- **Bề rộng lòng đường và đổi bề rộng (`3.10.1`):**
  - Đường nông thôn không vạch: xác định bề rộng theo `Roadedge`. Tại khúc cua, đoạn gãy khúc, cua chữ S đặt tâm làn chính giữa lòng đường. **Không** vẽ `Lane` lên đường đất / mặt đường chưa trải mặt.
  - Rộng **`< 6 m`** → `1` làn **hai chiều**.
  - Rộng **`> 6 m`** → theo **`V1.2`** gán **`2` làn một chiều** (`单向双车道`); đối chiếu **`300-10` (`2.10`)** trước đây gán **`2` làn hai chiều**.
  - Đoạn đổi bề rộng dài **`< 60 m`** → giữ nguyên cách gán ban đầu; dài **`> 60 m`** → tạo topo `1 tách 2` hoặc `2 gộp 1`.
- **Đường nhánh của đường cấp thấp (ngưỡng dài `≥ 10 m`, rộng `≥ 2.5 m` — dưới `2.5 m` không gán):**
  - Tâm làn đường nhánh vẽ song song với mép đường hai bên (`< 6 m` là `1` làn hai chiều; `> 6 m` theo `V1.2` là `2` làn một chiều).
  - **Khác biệt topo giữa 2 bản:** Theo **`V1.2` (`3.10.1 (5)`)**, đường nhánh cấp thấp **KHÔNG nối topo**. Theo **`300-10` (`2.10.1e`)**, đường nhánh cấp thấp **phải nối topo** (`< 6 m` chỉ nối topo nhập làn; `> 6 m` nối cả nhập làn và tách làn).

## Quy tắc Lane cho Thi công, Ngựa vằn không topo, Làn xe máy Brazil và Thiếu point cloud (Mục 3.11, 3.12, 3.15)

- **Thi công (`Mục 3.11.2`, `V1.1`):** Làn bị cọc tiêu tạm ngăn nhưng vẫn đi được → vẫn gán `Lane`; bị rào kín không đi được → không gán.
  - Khi **1 phần làn** bị vật cản cố định chắn: vạch ngăn làn bên cạnh là **nét đứt** (hoặc nét liền nhưng có biển/ký hiệu chỉ dẫn chuyển làn rõ) → chuyển làn trước chỗ rào sang làn đi được; vạch ngăn **nét liền** không có biển chỉ dẫn → cho phép cụt đầu tại chỗ chắn.
  - Khi **toàn tuyến** bị rào kín (hoặc cọc tiêu/rào nước bít kín đường — `Mục 4`) → ngắt cụt ngang bằng cạnh ngắn của vạch làn/mép đường, không chuyển sang tuyến khác.
- **Vạch qua đường (ngựa vằn) không có topo (`Mục 3.12` V1.2 vs `2.1.1 (12)` 300-10):**
  - `1` vạch ngựa vằn không rẽ trái/phải (và làn nhánh rẽ phải riêng qua ngựa vằn): `Lane` xuyên qua liên tục, không ngắt đoạn.
  - `2` vạch ngựa vằn không topo theo **`V1.2`**: **KHÔNG** gán Mặt nút giao, `Lane` xuyên qua liên tục không ngắt đoạn; **ngoại lệ `> 7 m`**: nếu hai vạch ngựa vằn cách nhau **`> 7 m`** và ở giữa có vạch làn thực tế → tách thành **2 kịch bản 1 vạch qua đường không topo độc lập**.
  - Đối chiếu **`300-10 v3.2.1` (`2.1.1 (12)`)**: kịch bản `2` vạch ngựa vằn không topo gán cả 2 vạch + phần giữa thành **Mặt nút giao** và **ngắt đoạn `Lane`**.
- **Làn xe máy Brazil (`Mục 3.15`, `V1.1`):** Nằm giữa lòng đường, có vạch kép xanh dương + trắng; **KHÔNG** vẽ `Lane` bên trong làn xe máy này.
- **Bổ sung `Spec V1.6` (`3.1.4 (17)`) & `Case V1.5–V1.6` (`海外案例补充`, cập nhật `2026-12-29`):** Xe buýt + xe phi cơ giới dùng chung 1 làn → chính thức gán **`Làn dành riêng cho xe buýt`** (`公交车专用道`, `Spec V1.6 Mục 3.1.4 (17)`); trùng làn thường + chuyên dụng → ưu tiên **`Làn thường`** (`Case 4.3`); đỗ xe hai bên khiến phần chạy ở giữa `< 2.5 m` (vd `~2.2 m`) nhưng xe vẫn đi qua được → vẽ `Border` biên chỗ đỗ hai bên và vẽ `Lane` theo chiều thực tế; làn xe phi cơ giới 2 chiều có vạch đứt ở giữa và 2 mũi tên ngược chiều hai bên (`双向的非机动车道`) → vẽ **`1` dây `Làn xe phi cơ giới` (`Hai chiều`) ở chính giữa**, vạch đứt ở giữa vẽ `Border` bình thường; khu dừng khẩn cấp cục bộ (`紧急停靠带`) không vẽ `Lane`, nhưng với **làn dừng khẩn cấp dọc cao tốc kiểu Pháp có vạch liền đứt quãng định kỳ (`欧洲S弯`, `12-28`)** thì nối liền 1 dây vạch liền và **CÓ vẽ `Làn khẩn cấp`** giữa vạch liền đó với `Roadedge` phải; tại **nút giao đặc biệt kiểu Đức (`欧洲S弯 — 特殊的交叉口`, `12-28`)** không vẽ Mặt nút giao, các làn đi thẳng chạy liên tục còn đầu làn chờ rẽ trái riêng & đầu nhánh phụ đi vào **ngắt rời**, không nối chuyển làn (sơ đồ: `assets/diagrams-vi/v16-europe-s-curve-and-brazil-cases.svg`).
- **Thiếu đám mây điểm (`Mục 4`):** Kéo `Lane` bằng cạnh ngắn của vạch làn bên cạnh, không cần ngắt đoạn đồng bộ.
