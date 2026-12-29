# 02. Sổ tay gán nhãn `Border` — Vạch làn đường (V1.6)

> **Nguồn:** Tổng hợp toàn bộ quy định về `Border` từ [`haiwai-v1.6/changes.md`](../versions/haiwai-v1.6/changes.md) (`Case đặc thù Pháp`, `2026-12-22`), [`haiwai-v1.5/changes.md`](../versions/haiwai-v1.5/changes.md) (`Case V1.5`, `2026-12-17`), bản nền [`haiwai-v1.4/full-spec.md`](../versions/haiwai-v1.4/full-spec.md) (`Mục 2.2`, `3.1.5`, `3.4`, `3.5`, `3.7`, `3.10.3`, `3.11.1`, `3.12`, `3.13`, `3.15`, `4`), [`sop-nen-tang.md`](../versions/haiwai-v1.2/sop-nen-tang.md) và [`qa.md`](../versions/haiwai-v1.2/qa.md).
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md) | [Phím tắt Web](00-phim-tat-va-thao-tac-web.md) | [Bảng thuộc tính nhanh](07-bang-thuoc-tinh-nhanh.md)

---

## 1. Định nghĩa & Yêu cầu hình học

- **Định nghĩa:** Các vạch kẻ tồn tại thực tế trên mặt đường dùng để phân định làn xe chạy và ngăn cách dòng giao thông ngược chiều; dùng nét đứt và nét liền để thể hiện khả năng cho phép đè/vượt qua.
- **Dạng gán nhãn:** Đường (`polyline`).
- **Hướng vẽ (`Mục 2.2.1`, cập nhật `V1.6` ngày `2026-12-23`):**
  - Vạch **`Một chiều`**: thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn có vạch đó.
  - Vạch **`Hai chiều` (`V1.6` bổ sung):** thứ tự điểm vẽ bắt buộc **khớp với hướng quỹ đạo xe thu thập** (`行车轨迹的方向`) *(áp dụng chung cho mọi vạch 2 chiều, kể cả vạch kép `< 50 cm` phân chia 2 chiều và đường 2 chiều `< 6 m`)*.
- **Độ chính xác:** Bám sát **chính giữa vệt sơn thực tế trên BEV**, không vượt ra ngoài biên vệt sơn trên ảnh 2D, và các điểm hình học bám sát cao độ mặt đất.

---

## 2. Bảng thuộc tính `Border` (Mục 2.2.2)

| Thuộc tính | Giá trị / Loại | Mô tả & Quy tắc nhận diện | Minh họa |
| :--- | :--- | :--- | :--- |
| `border_id` | Tự động (`0, 1, 2...`) | Tự sinh sau khi vẽ | — |
| `direction` | **Một chiều** (`单向`) | Hướng trùng với hướng vẽ vạch làn | ![Một chiều](../assets/diagrams-vi/spec-border-oneway-bidir.svg) |
| `direction` | **Hai chiều** (`双向`) | Gán khi: (1) vạch đơn ngăn cách 2 chiều ngược nhau, HOẶC (2) vạch kép khoảng cách **`< 50 cm`** ngăn cách 2 chiều ngược nhau (cả 2 vạch giữ cùng hướng) | ![Hai chiều](../assets/diagrams-vi/spec-border-oneway-bidir.svg) |
| `type` | **Nét đứt** (`虚线`) | Vạch làn nét đứt thông thường | ![Nét đứt](../assets/diagrams-vi/spec-border-dashed-solid.svg) |
| `type` | **Nét liền** (`实线`) | Vạch làn nét liền thông thường | ![Nét liền 1](../assets/diagrams-vi/spec-border-dashed-solid.svg) |
| `type` | **Vạch dẫn hướng nút giao** (`路口引导线`) | Phần kéo dài vạch làn trong ngã tư nối tới vạch làn mới sau nút giao | ![Dẫn hướng nút giao](../assets/diagrams-vi/spec-border-junction-guide.svg) |
| `type` | **Vạch khu chờ tại nút giao** (`路口待行区线`) | Khu chờ rẽ trái, đi thẳng, rẽ phải | ![Khu chờ](../assets/diagrams-vi/spec-border-junction-guide.svg) |
| `type` | **Vạch giảm tốc dọc** (`纵向减速线`) | Cặp vạch nét đứt hình thoi/tứ giác hai bên vạch làn trên cao tốc/đường trên cao | ![Giảm tốc dọc](../assets/diagrams-vi/spec-border-decel-old.svg) |
| `type` | **Vạch cũ / vạch bỏ qua** (`旧线（忽略线）`) | Dấu vết vạch cũ, vết cào xước, vạch cũ khi thi công cải tạo làn | ![Vạch cũ](../assets/diagrams-vi/spec-border-decel-old.svg) |
| `type` | **Vạch dẫn hướng xe phi cơ giới - nét đứt** (`非机动车引导线-虚线`) | Biên làn xe phi cơ giới đi ngang nút giao dạng nét đứt | ![Phi cơ giới nét đứt](../assets/diagrams-vi/spec-border-nonmotor-guide.svg) |
| `type` | **Vạch dẫn hướng xe phi cơ giới - nét liền** (`非机动车引导线-实线`) | Biên làn xe phi cơ giới đi ngang nút giao dạng nét liền | ![Phi cơ giới nét liền](../assets/diagrams-vi/spec-border-nonmotor-guide.svg) |
| `type` | **Vạch giảm tốc zíc-zắc nước ngoài (`zig-zag markings`)** (`海外折线减速线`) | Gán **đường thẳng** dọc ranh giới `border` hai bên trái/phải | ![Zig-zag thực tế](../assets/diagrams-vi/border-zigzag-markings.svg) |
| `type` | **Khác** (`其他`) | Không xếp được vào các loại trên | — |
| `color` | Trắng / Vàng / Đỏ / Xanh dương / Xanh lá / Không thể nhận diện | Nếu bị khu cấm dừng đè kín hoàn toàn không nhận biết được màu gốc → gán theo màu của khu cấm dừng | ![Màu khi bị cấm dừng đè](../assets/diagrams-vi/spec-border-color-noparking.svg) |
| `Độ rộng` (`宽度`) | **Nét mảnh** (`< 20 cm`) / **Nét dày** (`> 20 cm`) | Theo độ rộng vệt sơn thực tế | — |

---

## 3. Quy tắc chung về ngắt đoạn, nối tuyến & che khuất (Mục 3.1.5)

1. **Ngắt đoạn khi đổi thuộc tính:** Khi thay đổi **hướng, loại, màu sắc hoặc độ rộng** → bắt buộc **ngắt đoạn** tại vị trí thay đổi và **bắt dính (snap)** hai đầu mút.
2. **Ngắt đoạn đồng bộ vạch kép:** Khi 1 trong 2 vạch của cặp vạch kép đổi thuộc tính cần ngắt đoạn → vạch còn lại cũng phải **ngắt tại cùng mặt cắt ngang**.
3. **Nối vạch đơn ↔ vạch kép:** Đầu mút vạch đơn nối với **vạch có góc lệch nhỏ hơn** trong cặp vạch kép; đầu mút vạch còn lại để hở; bắt buộc **ngắt đoạn** tại điểm chuyển đơn ↔ kép.

   ![Ngắt đồng bộ vạch kép và nối vạch đơn sang kép](../assets/diagrams-vi/border-double-sync-and-single-merge.svg)

4. **Giao cắt `1 ↔ nhiều` (tách/nhập làn):**
   - **Thực tế nối liền (không khe hở):** Ngắt tại chỗ giao và snap thành **3 đường chung 1 điểm** (ví dụ mũi nhọn dải dẫn hướng).
   - **Thực tế có khe hở / miệng mở:** Không ngắt đoạn, vẽ riêng từng đường theo đúng vị trí thực tế.
5. **Kịch bản 4 vạch có cung chữ U (quay đầu):** Hai vạch trắng ngoài cùng dừng tại tiếp điểm bắt đầu cung tròn (**không vẽ đoạn cung**); cặp vạch vàng kép bên trong **ngắt đoạn tại cùng mặt cắt ngang** với đầu mút vạch trắng.

   ![Giao cắt 1 nhiều và kịch bản 4 vạch chữ U](../assets/diagrams-vi/border-split-gap-and-4line-uturn.svg)

6. **Quy tắc xử lý che khuất / bị đè:**

   | Tình huống che khuất | Trước & sau **cùng loại** | Trước & sau **khác loại** |
   | :--- | :--- | :--- |
   | Nắp cống, vá đường, xe cộ che mờ cục bộ (`3.1.5 (11)`) | Nối thông cùng loại đó | Phần che khuất gán **nét đứt** |
   | Vật cản **cố định không di dời** (khối bê tông, lan can) (`3.1.5 (12)`) | Gán phần nhìn thấy; che kín hoàn toàn thì **không gán** | Gán phần nhìn thấy; che kín hoàn toàn thì **không gán** |
   | Vật cản **di dời được** (cọc tiêu, rào nước, xe...) nhưng vẫn nhận diện được (`3.1.5 (13)`) | Vẽ theo thực tế, giữ nối thông | Vẽ theo thực tế, giữ nối thông |
   | Vật cản **di dời được** che từng đoạn, có đoạn không nhận diện được (`3.1.5 (14)`) | Bù nối thông cùng loại đó | Đoạn không nhận diện được gán **nét liền** |
   | Khu vực **cấm dừng đỗ** đè trên đoạn đường (`3.1.5 (15)`) | Bù nối thông cùng loại đó | Đoạn bị đè gán **nét liền** |
   | Khu vực **cấm dừng đỗ** đè tại chỗ mở (`豁口`) & tách/nhập làn (`3.1.5 (16)`) | **Không cần gán** | **Không cần gán** |

7. **Vạch làn sát mép đường (`3.1.5 (17)`):** Khi có vạch sơn trắng/vàng sát bó vỉa → **gán cả `Border` và `Roadedge`**.
8. **Làn xe phi cơ giới đi ngang nút giao (`3.1.5 (18)`):** Gán là `Vạch dẫn hướng xe phi cơ giới - nét đứt` hoặc `- nét liền`.

### 3.1 Tổng hợp trực quan: 9 ca BẮT BUỘC cắt & 5 ca KHÔNG cắt `Border`

> **Nguyên tắc phân biệt 2 bên làn vs vạch kép:** Hai `Border` song song ở hai bên của một làn xe *(cách nhau ~2.5–3.5 m)* **độc lập nhau — KHÔNG cần cắt cho bằng đầu–cuối theo nhau**. Chỉ cắt đồng bộ ngang hàng trong **2 trường hợp**: (a) **cặp vạch kép (`< 50 cm`)** khi 1 trong 2 vạch đổi thuộc tính, và (b) **cụm 4 vạch chữ U** (cặp vàng kép cắt tại cùng mặt cắt ngang với đầu mút 2 vạch trắng).

#### 9 trường hợp BẮT BUỘC cắt `Border` (Phím `Y`)

| STT | Trường hợp | Cách cắt & xử lý đầu mút | Căn cứ |
| :---: | :--- | :--- | :--- |
| `1` | Đổi thuộc tính (`direction`, `type`, `color`, `width`) | Cắt tại điểm đổi & snap `F3` *(vạch bên kia làn giữ liền)* | `3.1.5 (4)` |
| `2` | Vạch kép `< 50 cm` có 1 vạch đổi thuộc tính | Cắt **cả 2 vạch** tại cùng mặt cắt ngang & snap `F3` | `3.1.5 (6)` |
| `3` | Chuyển vạch đơn ↔ vạch kép | Cắt tại điểm chuyển; snap vào nhánh góc lệch nhỏ, nhánh kia **hở** *(kể cả tổ hợp đứt+liền kiểu Pháp khi nét đứt song song `≥ 3 m` — `Case 12-22`)* | `3.1.5 (8)` · `Case Pháp` |
| `4` | Đầu & cuối làn xe máy Brazil *(đơn ↔ kép xanh–trắng)* | Cắt tại chỗ chuyển đơn ↔ kép ở 2 đầu làn xe máy | `3.15 (1)` |
| `5` | Giao cắt `1 ↔ nhiều` thực tế nối liền *(mũi đảo dẫn hướng)* | Cắt tại chỗ giao & snap `F3` thành **3 đường chung 1 điểm** | `3.1.5 (9a)` |
| `6` | Cụm 4 vạch có 2 vạch trắng ngoài nối cung chữ U | Trắng dừng ở tiếp điểm *(bỏ cung)*; vàng kép cắt ngang hàng trắng | `3.1.5 (10)` |
| `7` | `Border` uốn cua chữ U (`U-shaped bend`) | Cắt đôi tại **đỉnh vòng cua chữ U** | `SOP 3.4.2 (3)` |
| `8` | Vạch làn trong vòng xuyến bị mòn hoàn toàn **`> 15 m`** | Cắt bỏ đoạn mòn vượt quá `15 m` | `3.5 (3)` |
| `9` | Vòng xuyến nhỏ đặc biệt nước ngoài (`V1.3`) | Cắt tại điểm đổi kiểu nét trái đứt phải liền ↔ nét liền | `3.5 (1.4)` |

![9 trường hợp bắt buộc cắt Border (phím Y)](../assets/diagrams-vi/border-split-9-must-cut.svg)

#### 5 trường hợp KHÔNG cắt `Border`

1. **Nét liền chuyển sang vạch biên đảo dẫn hướng:** Giữ liền 1 dây `Nét liền` (`SOP 3.4.2 (4)`).
2. **Giao cắt `1 ↔ nhiều` thực tế có khe hở / miệng mở:** Vẽ rời theo đúng vệt sơn, không cắt và không snap (`3.1.5 (9b)`).
3. **Bên trong `Mặt nút giao chữ T` (`V1.4`):** Vạch làn thực tế liên tục → không cần cắt đoạn, gán thẳng `Nét liền` / `Nét đứt` (`3.13`).
4. **Vạch làn trong vòng xuyến bị mòn `≤ 15 m`:** Không cắt, kéo liền 1 đường thống nhất (`3.5 (3)`).
5. **`Lane` nhập topo đi chéo qua `Border` nét đứt:** Không cắt `Border`; chỉ cắt `Lane` chính tại điểm nhập với `Y` + `F3` (`Q&A #15`).

![5 trường hợp không cắt Border và phân biệt hai bên làn vs vạch kép](../assets/diagrams-vi/border-split-5-no-cut.svg)

---

## 4. Quy tắc `Border` theo các kịch bản đặc biệt

- **Đường không vạch & chỗ đỗ xe (`Mục 3.4`, `3.7`, `Q&A`):**
  - Chỉ vẽ `Border` khi **trên mặt đường có vạch kẻ thực tế**; tuyệt đối **không suy đoán bù `Border` ảo** khi không có vạch kẻ.
  - Tại làn có chỗ đỗ xe thông thường (`3.4`): nếu `W ≥ 3 m` thì vẽ `Border` theo vạch thực tế tại ranh giới chỗ đỗ; nếu `W < 3 m` thì **không vẽ vạch nét đứt** tại biên chỗ đỗ.
- **Vòng xuyến (`Mục 3.5`):** Vẽ theo vạch thực tế. Nếu vạch làn trong vòng xuyến bị mòn hoàn toàn **`> 15 m`** mới ngắt đoạn; dưới `15 m` vẫn vẽ liền 1 đường.
- **Vạch dừng kép (`Mục 3.1.7 (5)`):** **Không** gán `Border` nằm giữa vạch dừng xe cơ giới và vạch dừng xe phi cơ giới.
- **Thi công — phân biệt vạch mới & vạch cũ (`Mục 3.11.1`):**
  - Vạch mới & cũ chồng lấn nhau → bỏ qua vạch cũ, gán theo loại vạch mới.
  - Không chồng lấn, nhạt màu hơn hoặc xung đột quỹ đạo / đoạn trước–sau → gán **`Vạch cũ / vạch bỏ qua`**.
  - Khi độ rõ ngang nhau ở công trường: thường **vạch vàng là mới, vạch trắng là cũ** *(hỗ trợ phán đoán)* → gán vạch trắng là `Vạch cũ / vạch bỏ qua`.
- **Bên trong Mặt nút giao (`Mục 3.13`, `V1.4`):**
  - **Mặt nút giao chữ T (`丁字路口面`):** Vạch làn bên trong nếu thực tế liên tục thì **không cần ngắt đoạn**, gán thuộc tính là **`Nét liền`** hoặc **`Nét đứt`** đúng theo thực tế.
  - **Mặt nút giao thường (`常规路口面`):** Vạch làn bên trong gán bình thường theo loại thực tế, gồm 4 loại: **`Vạch dẫn hướng nút giao`** (`路口引导线`), **`Vạch khu chờ tại nút giao`** (`路口待行区线`), **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** (`非机动车引导线-虚线`), hoặc **`Vạch dẫn hướng xe phi cơ giới - nét liền`** (`非机动车引导线-实线`).
- **2 vạch ngựa vằn không topo (`Mục 3.12`):** Vạch làn giữa 2 vạch ngựa vằn gán theo tình trạng có/không thực tế.
- **Làn xe máy Brazil (`Mục 3.15`, `V1.1` & Case `巴西` `2026-12-24`):** Vẽ riêng **1 đường theo tâm vạch xanh dương** và **1 đường theo tâm vạch trắng**, gán đúng màu thực tế; **ngắt đoạn** tại vị trí chuyển đơn ↔ kép ở đầu và cuối làn xe máy. **`(Case 2026-12-24)`** Khi cặp vạch xanh–trắng có chuyển đổi giữa **nét liền ↔ nét đứt**, tại vị trí đổi kiểu nét **bắt buộc snap nối liền lại với nhau, KHÔNG để hở** *(tương tự kịch bản chuyển liền ↔ đứt thông thường)*.

  ![Làn xe máy Brazil tách riêng Border xanh dương và trắng](../assets/diagrams-vi/border-brazil-moto-lane.svg)

- **Các ví dụ đặc biệt (`Mục 4` & `海外案例补充 V1.0–V1.6`):**
  - Có tấm phản quang thấp gắn trên vạch làn → **chỉ gán `Border`**.
  - Ô dừng xe buýt trên đường → gán `Border` theo thuộc tính vạch trước/sau ô xe buýt, **bỏ qua vạch ô đỗ xe buýt**.
  - **Vạch giảm tốc dọc nước ngoài:** hàng ký hiệu tam giác cách đều ngoài vạch nét đứt → gán **`Vạch giảm tốc dọc`**.
  - **Vạch đổi nhiều màu:** ngắt đoạn tại từng điểm đổi màu, gán đúng màu thực tế.
  - **Vạch cũ bị mòn (`磨损的旧线`):** vẫn gán thuộc tính **`Vạch cũ / vạch bỏ qua`**.
  - **Vạch liền kép đứt đoạn kiểu Úc (`双实线断开`):** dừng đúng tại chỗ đứt, **không** nối qua khoảng hở.
  - **Đường 2 chiều `< 6 m`:** hướng điểm `Border` đi **theo hướng quỹ đạo xe thu thập**.
  - **Vạch liền bị gạch chéo (`×`) do thi công:** bỏ dấu `×`, vẽ đường liền là **`Vạch cũ`**.
  - **Đảo dẫn hướng viền kép & vạch ngang gần nút giao:** vẽ `Border` cho cả hai đường viền (ngắt khi đổi đơn ↔ kép); **không vẽ** vạch vuông góc hướng đường bên trong đảo dẫn hướng gần nút giao.
  - **Case đặc thù Pháp & Châu Âu S-Curve (`2026-12-22..29`):**
    - *Pháp — Tổ hợp `đứt + liền` không rõ ngữ nghĩa trong nút giao:* Khi không xác định chắc là `Vạch dừng nước ngoài`, `Vạch dẫn hướng nút giao` hay `Vạch dẫn hướng xe phi cơ giới` → gán trung thực theo thực tế (`Nét đứt` / `Nét liền`): **đoạn vạch kép dài (nét đứt `≥ 3 m` chạy song song vạch liền)** bắt buộc **ngắt đồng bộ tại vị trí đơn ↔ kép**; **đoạn ngắn (`< 3 m`)** thì **KHÔNG ngắt đồng bộ**.
    - *Pháp — Khung chữ `U` tăng cường thị giác + chỉ hướng làn xe đạp trước mũi đảo (`12-24`):* Chỉ vẽ **`Border` vạch liền bên ngoài**, **không** vẽ `Vùng đảo dẫn hướng` và bỏ qua ký hiệu bên trong.
    - *Châu Âu S-Curve — Vạch liền làn khẩn cấp phải có khoảng hở định kỳ (`12-28`):* Tại các khe hở đứt quãng trên vạch biên ngoài cùng bên phải (kiểu cao tốc Pháp `N104/A16`), **KHÔNG ngắt đoạn**, nối liền thành **1 dây `Nét liền` (`实线`) liên tục** *(kèm vẽ `Làn khẩn cấp` giữa vạch này và `Roadedge` phải)*.
    - *Châu Âu S-Curve — Cụm 3 vạch nét đứt ngang sau `Stopline` (`12-28`):* Dải giữa vạch 1–2 gán `Zebra` (**không** vẽ `Border` cho vạch 1–2); riêng **vạch nét đứt ngang thứ 3** (biên ngoài làn xe đạp băng ngang) gán **`1` dây `Border` loại `Vạch dẫn hướng xe phi cơ giới - nét đứt`** nối giữa 2 `Roadedge`.

  ![Sơ đồ V1.6: Tiểu đảo an toàn, Làn hỗn hợp và Case đặc thù Pháp](../assets/diagrams-vi/v16-safety-islands-and-france-cases.svg)
  ![Sơ đồ Case V1.6 bổ sung: Border 2 chiều (2.2.1), Pháp/Brazil và Châu Âu S-Curve](../assets/diagrams-vi/v16-europe-s-curve-and-brazil-cases.svg)

---

## 5. Mẹo thao tác trên web (SOP) & Đối chiếu `300-10 v3.2.1`

- **Phím tắt trọng tâm cho `Border`:** `L` (vẽ `Polyline`), **`J`** (tự động căn giữa vệt sơn, hỗ trợ hàng loạt), **`H`** (bám cao độ), **`Y`** (ngắt đoạn tại điểm đổi thuộc tính), **`Shift + R`** (đảo chiều khi copy từ làn ngược chiều).
- **Đặt điểm mượt, đúng vệt sơn:** Với vạch nét đứt, đặt điểm hình học rơi vào đúng các vệt sơn nhiều nhất có thể; nếu đường bị zíc-zắc thì chuột phải vào điểm trắng để xóa bớt điểm thừa.

  ![Đặt điểm đúng vệt sơn nét đứt](../assets/diagrams-vi/sop-border-points-and-zigzag.svg)

- **Chú ý ngắt đoạn theo SOP (`Mục 3.4.2`):** Ngắt tại điểm đổi thuộc tính, đổi đơn↔kép, và **tại đỉnh cua chữ U**; **không cần ngắt** khi nét liền chuyển sang biên đảo dẫn hướng (vẫn giữ `Nét liền`).
- **Tránh lỗi snap & ngược chiều:** Mặc định **TẮT `F3`** (chỉ bật khi snap 2 đầu mút đổi loại `Border`) và **BẬT `R`**. Khi copy `Border` sang chiều ngược lại, nhớ bấm **`Shift + R`** và sửa lại thuộc tính `direction` (`Một chiều` / `Hai chiều`).
- **Đối chiếu `300-10 v3.2.1`:** Bản `300-10` dùng mã `type = 0..5, 99`; phía tích hợp tự remap vạch kép (`< 30 cm`: `101` = trái liền phải đứt, `102` = trái đứt phải liền, `103` = hai vạch liền, `104` = hai vạch đứt) và vạch ba/bốn (`< 25 cm`: `105`, `106` → ánh xạ thành nét liền). Bản `300-10` chưa có 3 loại `Border` mới của V1.2 (`Vạch dẫn hướng phi cơ giới đứt/liền`, `Vạch giảm tốc zíc-zắc nước ngoài`).
