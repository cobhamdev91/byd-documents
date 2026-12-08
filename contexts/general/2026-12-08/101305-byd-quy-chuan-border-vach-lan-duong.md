# Quy chuẩn gán nhãn Border — Vạch làn đường (V1.2 & đối chiếu 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/02-border.md`, `versions/haiwai-v1.2/full-spec.md` (Mục `2.2`, `3.1.5`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.4`).

## Thuộc tính Vạch làn đường Border (V1.2 và mã 300-10 v3.2.1)

Vạch làn đường (`Border`) là vạch kẻ tồn tại thực tế trên mặt đường dạng `Polyline`, thứ tự điểm bắt buộc **khớp với hướng xe chạy**, bám chính giữa vệt sơn trên BEV và không vượt ra ngoài biên vệt sơn trên ảnh 2D.

- **`border_id`:** Tự động tăng dần từ `0`.
- **`direction`:**
  - `Một chiều` (`单向`, `300-10 = 0`): Hướng trùng với hướng vẽ vạch làn.
  - `Hai chiều` (`双向`, `300-10 = 1`): Gán khi là (1) vạch đơn phân cách 2 chiều ngược nhau, HOẶC (2) vạch kép khoảng cách **`< 50 cm`** ngăn cách 2 chiều ngược nhau (cả 2 vạch giữ cùng một hướng vẽ).
- **`type` — 10 loại vạch làn đường (V1.2):**
  - `Nét đứt` (`虚线`, `300-10 = 0`).
  - `Nét liền` (`实线`, `300-10 = 1`): Áp dụng cả cho vạch biên đảo dẫn hướng (không cần ngắt đổi loại khi nét liền nối sang biên đảo dẫn hướng).
  - `Vạch dẫn hướng nút giao` (`路口引导线`, `300-10 = 2`): Phần kéo dài vạch làn xuyên qua ngã tư nối tới vạch làn mới sau nút giao.
  - `Vạch khu chờ tại nút giao` (`路口待行区线`, `300-10 = 3`): Khu chờ rẽ trái, đi thẳng, rẽ phải.
  - `Vạch giảm tốc dọc` (`纵向减速线`, `300-10 = 4`): Cặp vạch nét đứt hình thoi/tứ giác song song hai bên làn trên cao tốc/đường trên cao.
  - `Vạch cũ / vạch bỏ qua` (`旧线（忽略线）`, `300-10 = 5`): Dấu vết vạch cũ, vết cào xước, vạch cũ khi thi công cải tạo làn.
  - `Vạch dẫn hướng xe phi cơ giới - nét đứt` (`非机动车引导线-虚线`, chỉ `V1.2`): Biên làn xe phi cơ giới qua nút giao dạng nét đứt.
  - `Vạch dẫn hướng xe phi cơ giới - nét liền` (`非机动车引导线-实线`, chỉ `V1.2`): Biên làn xe phi cơ giới qua nút giao dạng nét liền.
  - `Vạch giảm tốc zíc-zắc nước ngoài` (`海外折线减速线`, `zig-zag markings`, chỉ `V1.2`): Gán **đường thẳng** dọc ranh giới `border` hai bên trái/phải.
  - `Khác` (`其他`, `300-10 = 99`). *(Ghi chú `300-10`: phía tích hợp tự remap vạch kép `< 30 cm` sang `101–104` và vạch ba/bốn `< 25 cm` sang `105–106` thành nét liền.)*
- **`color`:** `Trắng` (`0`), `Vàng` (`1`), `Đỏ` (`2`), `Xanh dương` (`3`), `Xanh lá` (`4`), `Không thể nhận diện` (`99`). Nếu bị khu vực cấm dừng đè kín hoàn toàn không nhận biết được màu gốc → gán theo **màu của khu vực cấm dừng**.
- **`width` (Độ rộng):** `Nét mảnh` (`细线`, `< 20 cm`, `300-10 = 0`) và `Nét dày` (`粗线`, `> 20 cm`, `300-10 = 1`).

## Quy tắc ngắt đoạn, nối đơn sang kép và giao cắt của Border

- **Ngắt đoạn khi đổi thuộc tính:** Khi thay đổi bất kỳ thuộc tính nào (`direction`, `type`, `color`, `width`) → bắt buộc ngắt đoạn (`Y`) và **bắt dính (`snap`)** hai đầu mút chung 1 điểm.
- **Ngắt đoạn đồng bộ vạch kép:** Khi 1 trong 2 vạch của cặp vạch kép đổi thuộc tính cần ngắt đoạn → vạch còn lại cũng phải **ngắt tại cùng mặt cắt ngang**.
- **Nối vạch đơn sang vạch kép:** Bắt buộc ngắt đoạn tại điểm chuyển đơn ↔ kép; đầu mút vạch đơn **snap vào vạch có góc lệch nhỏ hơn** trong cặp vạch kép; đầu mút vạch còn lại của cặp vạch kép **để hở (`悬空`)**.
- **Giao cắt `1 ↔ nhiều` (tách/nhập làn):** Nếu thực tế vạch sơn nối liền không có khe hở (như mũi nhọn dải dẫn hướng) → ngắt tại chỗ giao và **snap thành 3 đường chung 1 điểm**. Nếu thực tế có khe hở / miệng mở → không ngắt đoạn, vẽ riêng từng đường đúng thực tế.
- **Cua chữ U và kịch bản 4 vạch chữ U:** Theo SOP `3.4.2`, ngắt đoạn tại đỉnh vòng cua chữ U. Với kịch bản 4 vạch quay đầu chữ U (`3.1.5`), hai vạch trắng ngoài cùng dừng tại tiếp điểm bắt đầu cung tròn (không vẽ đoạn cung); cặp vạch vàng kép bên trong ngắt đoạn tại cùng mặt cắt ngang với đầu mút vạch trắng.

## Quy tắc xử lý Border bị che khuất, vật cản và khu vực cấm dừng

- **Nắp cống, vá đường, xe cộ che mờ cục bộ (`3.1.5 (11)`):** Trước và sau cùng loại → nối thông cùng loại đó; trước và sau khác loại → đoạn bị che gán **`Nét đứt`**.
- **Vật cản cố định không di dời được** (khối bê tông, lan can — `3.1.5 (12)`): Gán phần nhìn thấy; che kín hoàn toàn thì **không gán**.
- **Vật cản di dời được** (cọc tiêu, rào chắn nước, xe cộ):
  - Vẫn nhận diện được (`3.1.5 (13)`) → vẽ trung thực, giữ nối thông.
  - Che ngắt quãng có đoạn không nhận diện được (`3.1.5 (14)`): trước và sau cùng loại → bù nối thông cùng loại đó; trước và sau khác loại → đoạn không nhận diện được gán **`Nét liền`**.
- **Khu vực cấm dừng đỗ đè lên vạch làn:**
  - Đè trên đoạn đường (`3.1.5 (15)`): trước và sau cùng loại → bù nối thông cùng loại đó; khác loại → đoạn bị đè gán **`Nét liền`**.
  - Đè tại chỗ mở (`豁口`) và vị trí tách/nhập làn (`3.1.5 (16)`) → **không cần gán**.
- **Vạch làn sát bó vỉa (`3.1.5 (17)`):** Khi có vạch sơn trắng/vàng sát mép đường → **gán cả `Border` và `Roadedge`**.

## Quy tắc Border theo kịch bản đường không vạch, vòng xuyến, thi công và làn xe máy Brazil

- **Đường không vạch & chỗ đỗ xe (`Mục 3.4`, `3.7`, `Q&A`):** Chỉ vẽ `Border` khi trên mặt đường **có vạch kẻ thực tế**; tuyệt đối **không suy đoán bù `Border` ảo**. Tại đường thường có chỗ đỗ (`3.4`): nếu phần lưu thông `W ≥ 3 m` vẽ `Border` theo vạch thực tế tại ranh giới chỗ đỗ; nếu `W < 3 m` **không** vẽ vạch nét đứt biên chỗ đỗ.
- **Vòng xuyến (`Mục 3.5`):** Vẽ theo vạch thực tế; vạch làn trong vòng xuyến chỉ ngắt đoạn khi bị mòn hoàn toàn **`> 15 m`**; dưới `15 m` vẫn vẽ liền 1 đường.
- **Vạch dừng kép (`Mục 3.1.7 (5)`):** **Không** gán `Border` nằm giữa vạch dừng xe cơ giới và vạch dừng xe phi cơ giới.
- **Thi công — phân biệt vạch mới và vạch cũ (`Mục 3.11.1`):** Vạch mới và cũ chồng lấn → bỏ qua vạch cũ, gán theo loại vạch mới. Không chồng lấn, nhạt màu hơn hoặc xung đột quỹ đạo / đoạn trước–sau → gán `Vạch cũ / vạch bỏ qua`. Khi độ rõ ngang nhau tại công trường: thường **vạch vàng là mới, vạch trắng là cũ** (gán vạch trắng là `Vạch cũ / vạch bỏ qua`).
- **Làn xe máy Brazil (`Mục 3.15`, `V1.1`):** Vẽ riêng `1` đường theo tâm **vạch xanh dương** và `1` đường theo tâm **vạch trắng**, gán đúng màu thực tế; **ngắt đoạn** tại vị trí chuyển đơn ↔ kép ở đầu và cuối làn xe máy.
- **Tấm phản quang & ô xe buýt (`Mục 4`):** Tấm phản quang thấp gắn trên vạch làn → chỉ gán `Border`. Ô dừng xe buýt trên đường → gán `Border` theo thuộc tính vạch trước/sau ô, bỏ qua vạch ô đỗ xe buýt.

## Ảnh mẫu BEV nhận diện Border, nối đơn sang kép và lỗi thao tác thường gặp

- `assets/haiwai-v1.2/p06_01_xref122.png`, `assets/haiwai-v1.2/p06_02_xref123.png`, `assets/sop/sop_12_img_doxcnyZ5ag.png`: Phân biệt hướng vẽ `Một chiều (One-way)` và `Hai chiều (Bidirectional)` của `Border`.
- `assets/haiwai-v1.2/p09_01_xref140.png`: Phân biệt vạch mới (vàng) và `Vạch cũ / vạch bỏ qua` (trắng) khi thi công cải tạo làn.
- `assets/haiwai-v1.2/p09_04_xref143.png` và `assets/haiwai-v1.2/p10_01_xref146.png`: Thực tế và sơ đồ vẽ đường thẳng 2 bên cho `Vạch giảm tốc zíc-zắc nước ngoài (zig-zag markings)`.
- `assets/haiwai-v1.2/p10_02_xref147.png`: Cách gán màu `Border` khi bị khu vực cấm dừng đè kín.
- `assets/haiwai-v1.2/p36_01_xref298.png` và `assets/haiwai-v1.2/p38_01_xref314.png`: Sơ đồ ngắt đoạn đồng bộ vạch kép tại cùng mặt cắt ngang và nối `vạch đơn ↔ vạch kép` đúng/sai.
- `assets/haiwai-v1.2/p40_02_xref328.png` và `assets/haiwai-v1.2/p79_01_xref511.png`: Sơ đồ kịch bản 4 vạch chữ U (bỏ cung tròn ngoài) và tách riêng vạch xanh/vạch trắng ở làn xe máy Brazil.
- `assets/sop/sop_09_img_doxcnxyqmR.png`, `assets/sop/sop_10_img_doxcnALkkq.png`, `assets/sop/sop_11_img_F0qudjNkgo.png`, `assets/sop/sop_13_img_doxcnlzj2w.png`: Ví dụ SOP đặt điểm lên vệt sơn nét đứt, lỗi `Border` lượn zíc-zắc, lỗi ngược thứ tự điểm (sửa bằng `Shift + R`), và snap đầu–cuối tại điểm đổi loại.

