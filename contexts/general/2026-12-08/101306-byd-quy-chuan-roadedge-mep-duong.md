# Quy chuẩn gán nhãn Roadedge — Mép đường (V1.2, SOP & 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/03-roadedge.md`, `versions/haiwai-v1.2/full-spec.md` (Mục `2.3`, `3.1.6`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.5`).

## Thuộc tính Mép đường Roadedge (V1.2 và 300-10 v3.2.1)

Mép đường (`Roadedge`) là ranh giới vật lý xác định vùng lưu thông của tuyến đường dạng `Polyline`, thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn cùng phía và bám sát chân tiếp giáp mặt đường.

- **`road_edge_id`:** Tự động tăng dần từ `0`.
- **`type` — 3 loại mép đường (giống nhau ở cả `V1.2` và `300-10 v3.2.1`):**
  - **`Mép đường phẳng`** (`平路沿` / `Flat_curb`, `300-10 = 0`): **Không có thay đổi đột ngột về cao độ**, có sự thay đổi chất liệu mặt đường và **là ranh giới không nên chạy đè qua** (ví dụ ranh giới giữa mặt đường nhựa và nền đất, bãi cỏ, nền đá lát vỉa hè hạ cốt). Ranh giới phẳng giữa mặt nhựa và mặt xi măng cho phép xe chạy qua thì **KHÔNG** tính là mép đường phẳng.
  - **`Mép đường có thay đổi cao độ`** (`高度变化路沿` / `Height-varying curb`, `300-10 = 1`): Bó vỉa đá cao, hàng rào/lan can (`fence`), hộ lan, tường/dải phân cách bê tông, cọc phân làn (`traffic_column`), rào chắn nước (`water_horse`), gờ phân cách thấp, bục điều tiết và mọi mép đường có chênh lệch cao độ.
  - **`Khác`** (`其他`, `300-10 = 99`).

## Quy tắc hình học, suy đoán bù và ngắt đoạn 40 cm của Roadedge

- **Vị trí lấy mép đường (`3.1.6 (7)`):** Có hộ lan/lan can nhô cao → lấy **cạnh dưới (chân) của hộ lan**. Không có hộ lan nhô cao → chọn ranh giới đường có ngữ nghĩa rõ ràng và nối thành đường cong hoàn chỉnh.
- **Tính độc lập (`3.1.6 (9)`):** Miễn `Roadedge` nhìn thấy được hoặc đủ điều kiện suy đoán bù là phải gán nhãn, bất kể gần đó có `Border` hay không. Nếu có vạch sơn sát bó vỉa → gán **cả `Border` và `Roadedge`**.
- **Đổi thuộc tính trên cùng 1 dải mép đường cùng chiều:** Khi đổi giữa `Flat_curb` ↔ `Height-varying curb` trên cùng 1 chiều → ngắt đoạn và **snap nối liền** tại điểm chuyển loại.
- **Biên ngã rẽ nằm giữa 2 mép đường ngược chiều nhau (`3.1.6 (10)`):** Áp dụng cho mọi ngã rẽ (ngã tư, ngã ba, tách/nhập, chỗ mở quay đầu, lối vào khu dân cư/bãi xe/trạm xăng — bất kể có vạch dừng/ngựa vằn hay không). Nếu biên ngã rẽ nằm giữa **2 mép đường lân cận ngược chiều nhau** → bắt buộc **ngắt đôi** tại chính giữa hoặc góc kẹp lớn nhất, **khe hở ngắt không vượt quá `40 cm`**. *(Đây là trường hợp duy nhất trong toàn bộ quy chuẩn có quy định khe hở `≤ 40 cm`.)*
- **Suy đoán bù mép đường (`路沿脑补`, `3.1.6 (8)`):**
  - **Được phép:** Point cloud BEV thưa hoặc bị che một phần nhưng qua ảnh camera 2D xác định được hình dạng và vị trí tương đối.
  - **Không suy đoán bù:** Point cloud mất hoàn toàn cả đoạn, hoặc ảnh camera thấy hình thái phức tạp (khúc gấp, khe hở) khiến sai số lớn.
- **Đảo giao thông & bục điều tiết (`3.1.6 (11)`):** Thứ tự điểm luôn khớp theo **hướng xe chạy** của dòng xe đi qua.

## Quy tắc Roadedge trong kịch bản vật cản, tuyết, nông thôn, lối vào và hốc vỉa hè

- **Thời tiết tuyết phủ (`3.1.6 (1)`):** Gán `Roadedge` dọc theo **viền ngoài đống tuyết**.
- **Bồn hoa & chỗ mở dải phân cách (`3.1.6 (2)`, `3.2`):** Bám theo **đường cong chữ U** để gán hoàn chỉnh. Tại chỗ mở quay đầu: dải phân cách là **bồn hoa bề ngang rộng** → bám sát viền bồn hoa; là **hộ lan bề ngang hẹp** → không cần thể hiện bề ngang hộ lan.
- **Vật cản cố định liên tiếp (`3.1.6 (3)`):** Tường rào thi công, cột chắn, khối bê tông liên tiếp → vẽ `Roadedge` theo xu hướng hàng vật cản (vạch làn `Border` vẫn gán trung thực theo thực tế).
- **Vật cản di dời được (`3.1.6 (4)`):** Cọc tiêu tạm thời khi ranh giới đường rõ ràng → **không** vẽ theo vật cản, gán theo mép đường thực tế.
- **Đường dân sinh nông thôn (`3.1.6 (5)`):** Mặt nền liền kề đồng nhất/tương đồng → không gán mép đường; chỉ bám sát mép các vật thể nhô ra thực tế (nhà cửa, hố cây, bồn hoa, cột điện).
- **Lối vào khu dân cư, hầm đỗ xe ngầm (`3.1.6 (6)`):** Kéo dài `Roadedge` vào trong lối vào với chiều dài phần kéo dài **không nhỏ hơn bề rộng lối vào**.
- **Trạm thu phí (`3.6`) & Đường cấp thấp (`3.10.2`):** Gán liên tục mép đường hai bên đoạn vào/ra trạm thu phí (suy đoán bù hợp lý khi point cloud thưa); ở đường cấp thấp bám sát khúc cua, đoạn gãy khúc, cua chữ S và mép xi măng gãy khúc.
- **Hốc vỉa hè lát đá có hàng rào sắt bịt kín (`Q&A #1`):** Không được bỏ trống khoảng hở. Nối tiếp dọc mép ngoài tiếp giáp mặt đường nhựa: đoạn hạ cốt phẳng ngang mặt đường gán `Flat_curb`, đoạn bó vỉa bắt đầu nhô cao rõ rệt ngắt đổi sang `Height-varying curb`.

## Kiểm soát lỗi cao độ Roadedge trên nền tảng web

- Lỗi cao độ là lỗi trọng tâm nhất của `Roadedge` (thường tạo dạng gợn sóng / tàu lượn `roller-coaster` nếu vẽ trực tiếp lên đỉnh bó vỉa).
- **Cách vẽ chuẩn:** Vẽ đường lùi vào trong lòng mặt đường nhựa bên cạnh → bấm **`H`** bám cao độ mặt đất → dời ngang ra đúng chân mép đường thực tế.
- **Thứ tự vẽ với `Lane`:** Nếu `Roadedge` đồng thời là biên của `Lane` → **vẽ `Roadedge` trước**, rồi mới vẽ `Lane`.

## Ảnh mẫu BEV nhận diện Roadedge và lỗi cao độ tàu lượn

- `assets/haiwai-v1.2/p11_01_xref153.png`: Minh họa `Mép đường phẳng (Flat_curb)` giữa mặt đường nhựa và nền đất/cỏ.
- `assets/haiwai-v1.2/p11_02_xref154.png`, `assets/haiwai-v1.2/p11_03_xref155.png`, `assets/haiwai-v1.2/p11_04_xref156.png`, `assets/haiwai-v1.2/p11_05_xref157.png`, `assets/haiwai-v1.2/p11_06_xref158.png`: Các dạng `Mép đường có thay đổi cao độ (Height-varying curb)` gồm hàng rào, hộ lan, tường bê tông, cọc phân làn và rào chắn nước.
- `assets/haiwai-v1.2/p43_02_xref348.png`, `assets/haiwai-v1.2/p44_01_xref351.png`, `assets/haiwai-v1.2/p44_02_xref352.png`: Bồn hoa chữ U, vẽ theo vật cản cố định liên tiếp, và bỏ qua vật cản tạm thời di dời được.
- `assets/haiwai-v1.2/p46_01_xref362.png` và `assets/haiwai-v1.2/qa_01_roadedge_recess.jpg`: Hướng thứ tự điểm `Roadedge` tại đảo giao thông và case thực tế hốc vỉa hè lát đá có hàng rào sắt.
- `assets/sop/sop_14_img_doxcnLFirp.png` và `assets/sop/sop_15_img_doxcnPjs6x.png`: Mẹo vẽ `Roadedge` lùi vào lòng đường lấy cao độ bằng phím `H` rồi dời ra mép, và ví dụ lỗi cao độ tàu lượn (`roller-coaster`) trên ảnh 2D.

