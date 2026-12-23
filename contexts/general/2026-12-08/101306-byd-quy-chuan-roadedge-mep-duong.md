# Quy chuẩn gán nhãn Roadedge — Mép đường (V1.6, SOP & 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/03-roadedge.md`, `versions/haiwai-v1.6/changes.md`, `versions/haiwai-v1.5/changes.md`, `versions/haiwai-v1.4/full-spec.md` (Mục `2.3`, `3.1.6`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.5`), `assets/diagrams-vi/v16-safety-islands-and-france-cases.svg`.

## Thuộc tính Mép đường Roadedge (V1.2 và 300-10 v3.2.1)

Mép đường (`Roadedge`) là ranh giới vật lý xác định vùng lưu thông của tuyến đường dạng `Polyline`, thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn cùng phía và bám sát chân tiếp giáp mặt đường.

- **`road_edge_id`:** Tự động tăng dần từ `0`.
- **`type` — 3 loại mép đường (giống nhau ở cả `V1.2` và `300-10 v3.2.1`):**
  - **`Mép đường phẳng`** (`平路沿` / `Flat curb` / `Flat_curb` / `boundary`, `300-10 = 0`): **Không có thay đổi đột ngột về cao độ**, có sự thay đổi chất liệu mặt đường và **là ranh giới không nên chạy đè qua** (ví dụ ranh giới giữa mặt đường nhựa và nền đất, bãi cỏ, nền đá lát vỉa hè hạ cốt — ảnh: `assets/haiwai-v1.2/p11_01_xref153.png`). Ranh giới phẳng giữa mặt nhựa và mặt xi măng cho phép xe chạy qua thì **KHÔNG** tính là mép đường phẳng.
  - **`Mép đường có thay đổi cao độ`** (`高度变化路沿` / `Height-varying curb`, `300-10 = 1`): Bó vỉa đá cao, hàng rào/lan can (`fence`), hộ lan, tường/dải phân cách bê tông, cọc phân làn (`traffic_column`), rào chắn nước (`water_horse`), gờ phân cách thấp, bục điều tiết và mọi mép đường có chênh lệch cao độ (ảnh: `assets/haiwai-v1.2/p11_02_xref154.png`..`p11_06_xref158.png`).
  - **`Khác`** (`其他` / `Other`, `300-10 = 99`).

## Quy tắc hình học, suy đoán bù và ngắt đoạn 40 cm của Roadedge

- **Vị trí lấy mép đường (`3.1.6 (7)`):** Có hộ lan/lan can nhô cao → lấy **cạnh dưới (chân) của hộ lan**. Không có hộ lan nhô cao → chọn ranh giới đường có ngữ nghĩa rõ ràng và nối thành đường cong hoàn chỉnh.
- **Tính độc lập (`3.1.6 (9)`):** Miễn `Roadedge` nhìn thấy được hoặc đủ điều kiện suy đoán bù là phải gán nhãn, bất kể gần đó có `Border` hay không. Nếu có vạch sơn sát bó vỉa → gán **cả `Border` và `Roadedge`**.
- **Đổi thuộc tính & tính liên tục trên cùng 1 dải mép đường cùng chiều:** Khi đổi giữa `Flat_curb` ↔ `Height-varying curb` trên cùng 1 chiều → ngắt đoạn và **snap nối liền** tại điểm chuyển loại. **Cập nhật `V1.3` (`3.1.6 (12)`):** Nếu mép có cao độ và mép phẳng **xen kẽ nhau trong cự ly ngắn** → **không cần ngắt đoạn**, vẽ liền 1 đường và gán loại **`Height-varying curb`** (`Mép đường có thay đổi cao độ`).
- **Biên ngã rẽ nằm giữa 2 mép đường ngược chiều nhau (`3.1.6 (10)`):** Áp dụng cho mọi ngã rẽ (ngã tư, ngã ba, tách/nhập, chỗ mở quay đầu, lối vào khu dân cư/bãi xe/trạm xăng — bất kể có vạch dừng/ngựa vằn hay không). Nếu biên ngã rẽ nằm giữa **2 mép đường lân cận ngược chiều nhau** → bắt buộc **ngắt đôi** tại chính giữa hoặc góc kẹp lớn nhất, **khe hở ngắt không vượt quá `40 cm`**. *(Đây là trường hợp duy nhất trong toàn bộ quy chuẩn có quy định khe hở `≤ 40 cm`.)*
- **Suy đoán bù mép đường (`路沿脑补`, `3.1.6 (8)`):**
  - **Được phép:** Point cloud BEV thưa hoặc bị che một phần nhưng qua ảnh camera 2D xác định được hình dạng và vị trí tương đối. **`(V1.3)` Trên đường thẳng phẳng bị che khuất từng phần, có thể kéo thẳng trực tiếp qua đoạn bị che, bảo đảm vị trí và cao độ các điểm hình dạng chính xác.**
  - **Không suy đoán bù:** Point cloud mất hoàn toàn cả đoạn, hoặc ảnh camera thấy hình thái phức tạp (khúc gấp, khe hở) khiến sai số lớn.
- **Hai tiểu đảo an toàn bó vỉa cao gần nút giao (`3.1.6 (3)`, `V1.6` bổ sung):** Khi gần nút giao có 2 tiểu đảo an toàn nhỏ có bó vỉa cao rõ rệt ghép thành cụm, phân xử theo cao độ ngoại biên nối giữa 2 đảo:
  - **`3a.` Ngoại biên bằng phẳng, không có thay đổi cao độ** (lối đi bộ mặt nhựa phẳng nằm giữa 2 đảo): **tách riêng 2 tiểu đảo** để gán `Roadedge` độc lập, đồng thời gán vạch ngựa vằn cắt ngang qua thành **1 đa giác duy nhất (nguyên khối liền mạch)**.
  - **`3b.` Ngoại biên có cao độ lên xuống (`高度起伏`)** (mép bó vỉa hạ thấp/dốc nhẹ ở giữa rồi cao trở lại): **gộp 2 tiểu đảo thành 1 khối `Roadedge` duy nhất**, gán loại **`Height-varying curb`** (`Mép đường có thay đổi cao độ`, đối chiếu `Case 4.2`).
- **Đảo giao thông & bục điều tiết (`3.1.6 (11)`):** Thứ tự điểm luôn khớp theo **hướng xe chạy** của dòng xe đi qua (ảnh: `assets/haiwai-v1.2/p46_01_xref362.png`).

## Quy tắc Roadedge trong kịch bản vật cản, tuyết, nông thôn, lối vào và hốc vỉa hè

- **Thời tiết tuyết phủ (`3.1.6 (1)`):** Gán `Roadedge` dọc theo **viền ngoài đống tuyết**.
- **Bồn hoa & chỗ mở dải phân cách (`3.1.6 (2)`, `3.2` — ảnh: `assets/haiwai-v1.2/p43_02_xref348.png`):** Bám theo **đường cong chữ U** để gán hoàn chỉnh. Tại chỗ mở quay đầu: dải phân cách là **bồn hoa bề ngang rộng** → bám sát viền bồn hoa; là **hộ lan bề ngang hẹp** → không cần thể hiện bề ngang hộ lan.
- **Vật cản cố định liên tiếp (`3.1.6 (3)`, `300-10 2.1.3 (3)` — ảnh: `assets/haiwai-v1.2/p44_01_xref351.png`):** Tường rào thi công, cột chắn, khối bê tông liên tiếp → vẽ `Roadedge` theo xu hướng hàng vật cản (`Border` vẫn gán trung thực theo thực tế). *(Lưu ý `300-10 2.1.3 (3)`: nếu `Roadedge` lấn vào làm làn còn `< 2.5 m` bề rộng và phía trước không có vạch dẫn hướng chuyển làn → đường tâm làn đó phải gán là **đường cụt / `断头路`**.)*
- **Vật cản di dời được (`3.1.6 (4)` — ảnh: `assets/haiwai-v1.2/p44_02_xref352.png`):** Cọc tiêu tạm thời khi ranh giới đường rõ ràng → **không** vẽ theo vật cản, gán theo mép đường thực tế.
- **Đường dân sinh nông thôn (`3.1.6 (5)`):** Mặt nền liền kề đồng nhất/tương đồng → không gán mép đường; chỉ bám sát mép các vật thể nhô ra thực tế (nhà cửa, hố cây, bồn hoa, cột điện).
- **Lối vào khu dân cư, hầm đỗ xe ngầm (`3.1.6 (6)`):** Kéo dài `Roadedge` vào trong lối vào với chiều dài phần kéo dài **không nhỏ hơn bề rộng lối vào**.
- **Trạm thu phí (`3.6`) & Đường cấp thấp (`3.10.2`):** Gán liên tục mép đường hai bên đoạn vào/ra trạm thu phí (suy đoán bù hợp lý khi point cloud thưa); ở đường cấp thấp bám sát khúc cua, đoạn gãy khúc, cua chữ S và mép xi măng gãy khúc.
- **Hốc vỉa hè lát đá có hàng rào sắt bịt kín (`Q&A #1` — ảnh: `assets/haiwai-v1.2/qa_01_roadedge_recess.jpg`):** Không được bỏ trống khoảng hở. Nối tiếp dọc mép ngoài tiếp giáp mặt đường nhựa: đoạn hạ cốt phẳng ngang mặt đường gán `Flat_curb`, đoạn bó vỉa bắt đầu nhô cao rõ rệt ngắt đổi sang `Height-varying curb`.
- **Bổ sung `Case V1.5` (`海外案例补充`):** Dải phân cách gần nút giao có cao độ thay đổi ở đoạn giữa → vẽ liền 1 dây `Height-varying curb`. Dốc xi măng ven lề → vẽ dọc chân dốc giao mặt đường. Vật cản/lan can cố định liên tiếp mép trong bên phải → nối thẳng theo mép trong. Mép đường phẳng ở góc cua nút giao (`路口转弯处无高度的路沿`): có **`≥ 3` cột cảnh báo (`警示柱`)** gần đó → **`Height-varying curb`**; dưới `3` cột hoặc không có → **`Flat_curb`**. Dải dừng khẩn cấp cao tốc: *có cách ly vật lý* → có thể bỏ phần mở rộng, vẽ theo tuyến trước khi mở rộng (phẳng = `Flat_curb`, cao độ = `Height-varying curb`); *chỉ vạch kẻ* → vẽ `Border` + `Roadedge` ngoài đã mở rộng, không nối `Lane`.

## Kiểm soát lỗi cao độ Roadedge trên nền tảng web

- Lỗi cao độ (`elevation errors`) là lỗi trọng tâm nhất của `Roadedge` (thường tạo dạng gợn sóng / tàu lượn `roller-coaster` nếu vẽ trực tiếp lên đỉnh bó vỉa — ảnh: `assets/sop/sop_15_img_doxcnPjs6x.png`).
- **Cách vẽ chuẩn (ảnh: `assets/sop/sop_14_img_doxcnLFirp.png`):** Vẽ đường lùi vào trong lòng mặt đường nhựa bên cạnh → bấm **`H`** bám cao độ mặt đất → dời ngang ra đúng chân mép đường thực tế.
- **Thứ tự vẽ với `Lane`:** Nếu `Roadedge` đồng thời là biên của `Lane` → **vẽ `Roadedge` trước**, rồi mới vẽ `Lane`.
