# Quy chuẩn gán nhãn Border — Vạch làn đường (V1.6 & đối chiếu 300-10 v3.2.1)

Tài liệu trực quan có ảnh BEV: `guides/02-border.md`, `versions/haiwai-v1.6/changes.md`, `versions/haiwai-v1.5/changes.md`, `versions/haiwai-v1.4/full-spec.md` (Mục `2.2`, `3.1.5`, `3.13`), `versions/haiwai-v1.2/sop-nen-tang.md` (Mục `3.4`).

## Thuộc tính Vạch làn đường Border và bảng remap vạch kép 101–106

Vạch làn đường (`Border`) là vạch kẻ tồn tại thực tế trên mặt đường dạng `Polyline`, thứ tự điểm bắt buộc **khớp với hướng xe chạy** *(riêng **`Border` có hướng `Hai chiều`**, theo **`V1.6 Mục 2.2.1` (`2026-12-23`)**, thứ tự điểm vẽ bắt buộc **khớp với hướng quỹ đạo xe thu thập**)*, bám chính giữa vệt sơn trên BEV và không vượt ra ngoài biên vệt sơn trên ảnh 2D (lỗi ngược chiều sửa bằng `Shift + R`; lỗi đặt điểm/zíc-zắc xem `assets/sop/sop_09_img_doxcnxyqmR.png`, `assets/sop/sop_10_img_doxcnALkkq.png`, `assets/sop/sop_11_img_F0qudjNkgo.png`).

- **`border_id`:** Tự động tăng dần từ `0`.
- **`direction` (ảnh: `assets/haiwai-v1.2/p06_01_xref122.png`, `assets/haiwai-v1.2/p06_02_xref123.png`, `assets/sop/sop_12_img_doxcnyZ5ag.png`):**
  - `Một chiều` (`单向` / `One-way`, `300-10 = 0`): Hướng trùng với hướng vẽ vạch làn.
  - `Hai chiều` (`双向` / `Bidirectional`, `300-10 = 1`): Gán khi là (1) vạch đơn phân cách 2 chiều ngược nhau, HOẶC (2) vạch kép khoảng cách **`< 50 cm`** ngăn cách 2 chiều ngược nhau (cả 2 vạch giữ cùng một thuộc tính hướng).
- **`type` — 10 loại vạch làn đường (V1.2):**
  - `Nét đứt` (`虚线`, `300-10 = 0`).
  - `Nét liền` (`实线` / `Solid Line`, `300-10 = 1`): Áp dụng cả cho vạch biên đảo dẫn hướng (`channelization line`, không cần ngắt đổi loại khi nét liền nối sang biên đảo dẫn hướng).
  - `Vạch dẫn hướng nút giao` (`路口引导线` / `guide line`, `300-10 = 2`): Phần kéo dài vạch làn xuyên qua ngã tư nối tới vạch làn mới sau nút giao.
  - `Vạch khu chờ tại nút giao` (`路口待行区线`, `300-10 = 3`): Khu chờ rẽ trái, đi thẳng, rẽ phải.
  - `Vạch giảm tốc dọc` (`纵向减速线`, `300-10 = 4`): Cặp vạch nét đứt hình thoi/tứ giác song song hai bên làn trên cao tốc/đường trên cao.
  - `Vạch cũ / vạch bỏ qua` (`旧线（忽略线）`, `300-10 = 5`): Dấu vết vạch cũ, vết cào xước, vạch cũ khi thi công cải tạo làn (ảnh: `assets/haiwai-v1.2/p09_01_xref140.png`).
  - `Vạch dẫn hướng xe phi cơ giới - nét đứt` (`非机动车引导线-虚线`, chỉ `V1.2`): Biên làn xe phi cơ giới qua nút giao dạng nét đứt.
  - `Vạch dẫn hướng xe phi cơ giới - nét liền` (`非机动车引导线-实线`, chỉ `V1.2`): Biên làn xe phi cơ giới qua nút giao dạng nét liền.
  - `Vạch giảm tốc zíc-zắc nước ngoài` (`海外折线减速线`, `zig-zag markings`, chỉ `V1.2`): Gán **đường thẳng** dọc ranh giới `border` hai bên trái/phải (ảnh: `assets/haiwai-v1.2/p09_04_xref143.png`, `assets/haiwai-v1.2/p10_01_xref146.png`).
  - `Khác` (`其他`, `300-10 = 99`).
- **Bảng remap mã vạch kép / ba / bốn phía tích hợp (`300-10 v3.2.1` Mục `1.2`):**
  - Vạch kép (khoảng cách giữa 2 vạch **`< 30 cm`**): `101` = trái liền phải đứt, `102` = trái đứt phải liền, `103` = hai vạch liền, `104` = hai vạch đứt.
  - Vạch ba (`105`, khoảng cách `< 25 cm`) và vạch bốn (`106`, khoảng cách `< 25 cm`): phía tích hợp đều ánh xạ lại thành **vạch liền**.
- **`color`:** `Trắng` (`0`), `Vàng` (`1`), `Đỏ` (`2`), `Xanh dương` (`3`), `Xanh lá` (`4`), `Không thể nhận diện` (`99`). Nếu bị khu vực cấm dừng đè kín hoàn toàn không nhận biết được màu gốc → gán theo **màu của khu vực cấm dừng** (ảnh: `assets/haiwai-v1.2/p10_02_xref147.png`).
- **`width` (Độ rộng):** `Nét mảnh` (`细线`, `< 20 cm`, `300-10 = 0`) và `Nét dày` (`粗线`, `> 20 cm`, `300-10 = 1`).

## Quy tắc ngắt đoạn, nối đơn sang kép và giao cắt của Border

*(Sơ đồ minh họa tổng hợp 9 ca bắt buộc cắt & 5 ca không cắt: `assets/diagrams-vi/border-split-9-must-cut.svg`, `assets/diagrams-vi/border-split-5-no-cut.svg`.)*

- **Ngắt đoạn khi đổi thuộc tính & tính độc lập 2 bên làn:** Khi thay đổi bất kỳ thuộc tính nào (`direction`, `type`, `color`, `width`) → bắt buộc ngắt đoạn (`Y`) và **bắt dính (`snap`)** hai đầu mút chung 1 điểm (ảnh: `assets/sop/sop_13_img_doxcnlzj2w.png`). Lưu ý hai `Border` song song ở hai bên của một làn xe (`~2.5–3.5 m`) **độc lập nhau, KHÔNG cần cắt cho bằng đầu–cuối theo nhau**.
- **Ngắt đoạn đồng bộ vạch kép (`< 50 cm`):** Khi 1 trong 2 vạch của cặp vạch kép chạy sát nhau (`< 50 cm`) đổi thuộc tính cần ngắt đoạn → vạch còn lại cũng phải **ngắt tại cùng mặt cắt ngang** (ảnh: `assets/haiwai-v1.2/p36_01_xref298.png`).
- **Nối vạch đơn sang vạch kép:** Bắt buộc ngắt đoạn tại điểm chuyển đơn ↔ kép; đầu mút vạch đơn **snap vào vạch có góc lệch nhỏ hơn** trong cặp vạch kép; đầu mút vạch còn lại của cặp vạch kép **để hở (`悬空`)** (ảnh: `assets/haiwai-v1.2/p38_01_xref314.png`).
- **Giao cắt `1 ↔ nhiều` (tách/nhập làn):** Nếu thực tế vạch sơn nối liền không có khe hở (như mũi nhọn dải dẫn hướng) → ngắt tại chỗ giao và **snap thành 3 đường chung 1 điểm**. Nếu thực tế có khe hở / miệng mở → không ngắt đoạn, vẽ riêng từng đường đúng thực tế.
- **Cua chữ U (`U-shaped bend`), đảo dẫn hướng và kịch bản 4 vạch chữ U:** Theo SOP `3.4.2`, ngắt đoạn tại đỉnh vòng cua chữ U; **không cần ngắt** khi nét liền chuyển sang vạch biên đảo dẫn hướng (giữ 1 dây `Nét liền`). Với kịch bản 4 vạch quay đầu chữ U (`3.1.5 (10)` — ảnh: `assets/haiwai-v1.2/p40_02_xref328.png`), hai vạch trắng ngoài cùng dừng tại tiếp điểm bắt đầu cung tròn (không vẽ đoạn cung); cặp vạch vàng kép bên trong ngắt đoạn tại cùng mặt cắt ngang với đầu mút vạch trắng.
- **Không cắt `Border` khi `Lane` nhập topo cắt ngang (`Q&A #15`):** Chỉ cắt `Lane` chính tại điểm nhập (`Y` + `F3`), giữ nguyên `Border` nét đứt.

## Quy tắc xử lý Border bị che khuất, vật cản và khu vực cấm dừng

- **Nắp cống, vá đường, xe cộ che mờ cục bộ (`3.1.5 (11)`):** Trước và sau cùng loại → nối thông cùng loại đó; trước và sau khác loại → đoạn bị che gán **`Nét đứt`**.
- **Vật cản cố định không di dời được** (khối bê tông, lan can — `3.1.5 (12)`): Gán phần nhìn thấy; che kín hoàn toàn thì **không gán**.
- **Vật cản di dời được** (cọc tiêu, rào chắn nước, xe cộ, đèn giao thông di động):
  - Vẫn nhận diện được (`3.1.5 (13)`) → vẽ trung thực, giữ nối thông.
  - Che ngắt quãng có đoạn không nhận diện được (`3.1.5 (14)`): trước và sau cùng loại → bù nối thông cùng loại đó; trước và sau khác loại → đoạn không nhận diện được gán **`Nét liền`**.
- **Khu vực cấm dừng đỗ đè lên vạch làn:**
  - Đè trên đoạn đường (`3.1.5 (15)`): trước và sau cùng loại → bù nối thông cùng loại đó; khác loại → đoạn bị đè gán **`Nét liền`**.
  - Đè tại chỗ mở (`豁口`) và vị trí tách/nhập làn (`3.1.5 (16)`) → **không cần gán**.
- **Vạch làn sát bó vỉa (`3.1.5 (17)`):** Khi có vạch sơn trắng/vàng sát mép đường → **gán cả `Border` và `Roadedge`**.

## Quy tắc Border theo kịch bản đường không vạch, vòng xuyến, thi công và làn xe máy Brazil

- **Đường không vạch & chỗ đỗ xe (`Mục 3.4`, `3.7`, `Q&A`):** Chỉ vẽ `Border` khi trên mặt đường **có vạch kẻ thực tế**; tuyệt đối **không suy đoán bù `Border` ảo**. Tại đường thường có chỗ đỗ (`3.4`): nếu phần lưu thông `W ≥ 3 m` vẽ `Border` theo vạch thực tế tại ranh giới chỗ đỗ; nếu `W < 3 m` **không** vẽ vạch nét đứt biên chỗ đỗ.
- **Vòng xuyến (`Mục 3.5`):** Vẽ theo vạch thực tế; vạch làn trong vòng xuyến chỉ ngắt đoạn khi bị mòn hoàn toàn **`> 15 m`**; dưới `15 m` vẫn vẽ liền 1 đường.
- **Bên trong Mặt nút giao (`Mục 3.13`, `V1.4`):** Trong **`Mặt nút giao chữ T`**, vạch làn thực tế liên tục thì **không cần ngắt đoạn** (`Nét liền` / `Nét đứt` theo thực tế). Trong **`Mặt nút giao thường`**, vạch làn gán theo loại thực tế thuộc 4 loại: `Vạch dẫn hướng nút giao`, `Vạch khu chờ tại nút giao`, `Vạch dẫn hướng xe phi cơ giới - nét đứt` hoặc `- nét liền`.
- **Vạch dừng kép (`Mục 3.1.7 (5)`):** **Không** gán `Border` nằm giữa vạch dừng xe cơ giới và vạch dừng xe phi cơ giới.
- **Thi công — phân biệt vạch mới và vạch cũ (`Mục 3.11.1`):** Vạch mới và cũ chồng lấn → bỏ qua vạch cũ, gán theo loại vạch mới. Không chồng lấn, nhạt màu hơn hoặc xung đột quỹ đạo / đoạn trước–sau → gán `Vạch cũ / vạch bỏ qua`. Khi độ rõ ngang nhau tại công trường: thường **vạch vàng là mới, vạch trắng là cũ** (gán vạch trắng là `Vạch cũ / vạch bỏ qua`).
- **Làn xe máy Brazil (`Mục 3.15`, `V1.1` & Case `巴西` `2026-12-24` — ảnh: `assets/haiwai-v1.2/p79_01_xref511.png`):** Vẽ riêng `1` đường theo tâm **vạch xanh dương** và `1` đường theo tâm **vạch trắng**, gán đúng màu thực tế; **ngắt đoạn** tại vị trí chuyển đơn ↔ kép ở đầu và cuối làn xe máy. Khi cặp vạch xanh–trắng chuyển đổi giữa **nét liền ↔ nét đứt** (`Case 2026-12-24`), tại điểm đổi kiểu nét **bắt buộc snap nối liền lại với nhau, không để hở** (giống chuyển liền ↔ đứt thông thường).
- **Tấm phản quang, ô xe buýt & `Case V1.5–V1.6` (`Mục 4`, `海外案例补充`, cập nhật `2026-12-29`):** Tấm phản quang thấp gắn trên vạch làn → chỉ gán `Border`. Ô dừng xe buýt trên đường → gán `Border` theo thuộc tính vạch trước/sau ô, bỏ qua vạch ô đỗ xe buýt. Vạch giảm tốc dọc nước ngoài (tam giác cách đều ngoài nét đứt) → `Vạch giảm tốc dọc`. Vạch đổi nhiều màu → ngắt tại từng điểm đổi màu. Vạch cũ bị mòn → vẫn gán `Vạch cũ / vạch bỏ qua`. Vạch liền kép đứt đoạn kiểu Úc → dừng đúng chỗ đứt, không nối qua khoảng hở. Đường 2 chiều `< 6 m` (và mọi `Border` hướng `Hai chiều` theo `V1.6 Mục 2.2.1`) → hướng điểm `Border` theo quỹ đạo xe thu thập. Vạch liền bị gạch chéo `×` do thi công → bỏ dấu `×`, vẽ đường liền loại `Vạch cũ`. Đảo dẫn hướng viền kép → vẽ `Border` cả 2 mép (ngắt khi đổi đơn ↔ kép); không vẽ vạch vuông góc hướng đường bên trong đảo dẫn hướng gần nút giao. **Case đặc thù `法国 & 欧洲S弯` (`2026-12-22..29`):** (1) Pháp: tổ hợp `đứt + liền` không rõ ngữ nghĩa trong nút giao → vẽ trung thực theo thực tế (`Nét đứt` / `Nét liền`), **đoạn vạch kép dài (nét đứt song song `≥ 3 m`) bắt buộc ngắt đồng bộ đơn ↔ kép (`Y`)**, **đoạn ngắn (`< 3 m`) không ngắt đồng bộ**; khung vạch liền chữ `U` có ký hiệu `>` tăng cường làn xe đạp trước mũi đảo (`12-24`) → chỉ vẽ `Border` vạch liền ngoài, không gán `Vùng đảo dẫn hướng`. (2) Châu Âu S-Curve (`12-28`): vạch liền làn khẩn cấp ngoài cùng bên phải có khoảng hở đứt quãng định kỳ (kiểu Pháp `N104`) → **KHÔNG ngắt đoạn**, nối liền thành `1` dây `Nét liền` liên tục + vẽ `Làn khẩn cấp` bên phải; cụm 3 vạch nét đứt ngang sau `Stopline` (kiểu Đức) → dải 1–2 gán `Zebra` (không vẽ `Border` cho vạch 1–2), **vạch nét đứt ngang thứ 3** gán `1` dây `Border` loại **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** nối giữa 2 `Roadedge` (sơ đồ: `assets/diagrams-vi/v16-safety-islands-and-france-cases.svg`, `assets/diagrams-vi/v16-europe-s-curve-and-brazil-cases.svg`).
