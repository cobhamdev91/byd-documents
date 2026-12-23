# 03. Sổ tay gán nhãn `Roadedge` — Mép đường (V1.6)

> **Nguồn:** Tổng hợp toàn bộ quy định về `Roadedge` từ [`haiwai-v1.6/changes.md`](../versions/haiwai-v1.6/changes.md) (`V1.6`, `2026-12-22`), [`haiwai-v1.5/changes.md`](../versions/haiwai-v1.5/changes.md) (`Case V1.5`, `2026-12-17`), bản nền [`haiwai-v1.4/full-spec.md`](../versions/haiwai-v1.4/full-spec.md) (`Mục 2.3`, `3.1.6`, `3.2`, `3.6`, `3.10.2`), [`sop-nen-tang.md`](../versions/haiwai-v1.2/sop-nen-tang.md) và [`qa.md`](../versions/haiwai-v1.2/qa.md).
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md) | [Phím tắt Web](00-phim-tat-va-thao-tac-web.md) | [Bảng thuộc tính nhanh](07-bang-thuoc-tinh-nhanh.md)

---

## 1. Định nghĩa & Yêu cầu hình học

- **Định nghĩa:** Ranh giới vật lý của tuyến đường (cấu thành bởi bó vỉa, hộ lan/lan can, khối bê tông..., có thay đổi cao độ hoặc chất liệu mặt đường), dùng để xác định vùng có thể lưu thông của đường.
- **Dạng gán nhãn:** Đường (`polyline`).
- **Hướng điểm:** Thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn cùng phía.
- **Độ chính xác:** Bám sát vị trí mép đường thực tế (chỗ tiếp giáp với mặt đường).

---

## 2. Bảng thuộc tính `Roadedge` (Mục 2.3.2)

| Thuộc tính | Giá trị / Loại | Mô tả & Quy tắc nhận diện | Minh họa |
| :--- | :--- | :--- | :--- |
| `road_edge_id` | Tự động (`0, 1, 2...`) | Tự sinh sau khi vẽ | — |
| `type` | **Mép đường phẳng** (`平路沿` / `Flat_curb`) | **Không có thay đổi đột ngột về cao độ**, có sự thay đổi chất liệu mặt đường và **là ranh giới không nên chạy đè qua** (ví dụ ranh giới mặt đường nhựa ↔ nền đất/bãi cỏ).<br>*Lưu ý:* Ranh giới phẳng giữa mặt nhựa và mặt xi măng cho phép xe chạy qua thì **không** tính là mép đường phẳng. | ![Mép đường phẳng](../assets/haiwai-v1.2/p11_01_xref153.png) |
| `type` | **Mép đường có thay đổi cao độ** (`高度变化路沿` / `Height-varying curb`) | Hàng rào/lan can, bó vỉa đá cao, cọc phân làn, rào chắn nước, gờ phân cách thấp, bục điều tiết và các mép đường có chênh lệch cao độ. | ![Hàng rào](../assets/haiwai-v1.2/p11_02_xref154.png) ![Hộ lan](../assets/haiwai-v1.2/p11_03_xref155.png)<br>![Bê tông](../assets/haiwai-v1.2/p11_04_xref156.png) ![Cọc phân làn](../assets/haiwai-v1.2/p11_05_xref157.png)<br>![Rào nước](../assets/haiwai-v1.2/p11_06_xref158.png) |
| `type` | **Khác** (`其他`) | Không xếp được vào các loại trên | — |

---

## 3. 13 Quy tắc gán nhãn `Roadedge` (Mục 3.1.6 — cập nhật `V1.6`)

1. **Thời tiết tuyết phủ:** Gán mép đường dọc theo **viền ngoài đống tuyết**.
2. **Bồn hoa & chỗ mở dải phân cách:** Bám theo **đường cong chữ U** để gán hoàn chỉnh mép đường.

   ![Bồn hoa và chỗ mở chữ U](../assets/haiwai-v1.2/p43_02_xref348.png)

3. **Vật cản cố định liên tiếp** (tường rào thi công, cột chắn, khối bê tông): Vẽ `Roadedge` theo xu hướng hàng vật cản *(vạch làn vẫn gán trung thực theo thực tế)*.

   ![Vật cản cố định](../assets/haiwai-v1.2/p44_01_xref351.png)

4. **Vật cản di dời được** (cọc tiêu tạm thời...) khi ranh giới đường rõ ràng: **Không** vẽ mép đường theo vật cản mà gán theo mép đường thực tế.

   ![Vật cản tạm thời](../assets/haiwai-v1.2/p44_02_xref352.png)

5. **Đường dân sinh nông thôn:** Nếu mặt nền liền kề đồng nhất/tương đồng thì **không** gán mép đường; chỉ bám sát mép các vật thể nhô ra thực tế (nhà cửa, hố cây, bồn hoa, cột điện...).
6. **Lối vào khu dân cư, hầm đỗ xe ngầm:** Kéo dài `Roadedge` vào bên trong lối vào với chiều dài phần kéo dài **không nhỏ hơn bề rộng lối vào**.
7. **Vị trí lấy mép đường:**
   - Có hộ lan/lan can cao hơn mặt đất → lấy **cạnh dưới của hộ lan**.
   - Không có hộ lan nhô cao → chọn **ranh giới đường có ngữ nghĩa rõ ràng và có thể nối thành đường cong hoàn chỉnh**.
8. **Suy đoán bù mép đường (`路沿脑补`):**
   - **Được phép:** Point cloud trên BEV thưa hoặc che khuất một phần nhưng qua ảnh camera xác định được hình dạng và vị trí tương đối. **`(V1.3)` Trên đường thẳng phẳng, nếu `Roadedge` bị che khuất từng đoạn, có thể kéo thẳng trực tiếp qua đoạn bị che, chỉ cần bảo đảm vị trí và cao độ các điểm hình dạng chính xác.**
   - **Không suy đoán bù:** Point cloud mất hoàn toàn cả đoạn, hoặc ảnh camera thấy hình thái phức tạp (khúc gấp, khe hở) khiến sai số lớn.
9. **Tính độc lập:** Miễn `Roadedge` nhìn thấy được hoặc đủ điều kiện suy đoán bù là phải gán nhãn, bất kể gần đó có `Border` hay không.
10. **Mép đường tại mọi ngã rẽ** (ngã tư, ngã ba, tách/nhập, chỗ mở quay đầu; đường trục, nhánh, lối vào khu dân cư/bãi xe/trạm xăng — không phụ thuộc có vạch dừng/ngựa vằn hay không):
    - Hướng điểm trùng với mép đường lân cận.
    - Nếu nằm giữa **2 mép đường lân cận ngược chiều nhau** → **ngắt đôi** ở chính giữa hoặc tại góc kẹp lớn nhất, **khe hở ngắt không vượt quá `40 cm`**.

    ![So sánh Roadedge snap nối liền cùng chiều vs khe hở <= 40cm tại ngã rẽ ngược chiều](../assets/diagrams-vi/roadedge-snap-vs-40cm-gap.png)
11. **Thứ tự điểm tại đảo giao thông / bục điều tiết:** Luôn khớp theo **hướng xe chạy** của dòng xe đi qua.

    ![Hướng thứ tự điểm Roadedge](../assets/haiwai-v1.2/p46_01_xref362.png)

12. **`(V1.3)` Tính liên tục của loại mép đường:** Nếu trên một đoạn rìa đường, mép có cao độ (`Height-varying curb`) và mép không có cao độ (`Flat_curb`) **xuất hiện xen kẽ nhau trong cự ly ngắn** → **không cần ngắt đoạn**, vẽ liền một đường và gán loại **`Mép đường có thay đổi cao độ`** (`Height-varying curb`).
13. **`(V1.6)` Hai tiểu đảo an toàn bó vỉa cao gần nút giao (`Mục 3.1.6 (3)`):** Khi gần nút giao có 2 tiểu đảo an toàn nhỏ có bó vỉa cao rõ rệt ghép thành cụm, phân xử theo độ cao **ngoại biên (mép ngoài)** nối giữa 2 tiểu đảo:
    - **`a.` Ngoại biên bằng phẳng, không có thay đổi cao độ** *(lối ngựa vằn cắt qua mặt nhựa phẳng giữa 2 đảo)*: **tách riêng 2 tiểu đảo** để gán `Roadedge` độc lập, đồng thời gán vạch ngựa vằn cắt ngang qua chúng thành **1 đa giác duy nhất (liền mạch)**.
    - **`b.` Ngoại biên có sự lên xuống cao độ (`高度起伏`)** *(mép bó vỉa liên tục hạ dốc ở giữa rồi cao trở lại)*: **gộp 2 tiểu đảo thành 1 khối `Roadedge` duy nhất** *(loại `Height-varying curb` theo Case `4.2`)*.

    ![Sơ đồ V1.6: Hai tiểu đảo an toàn gần nút giao (3.1.6 (3a vs 3b))](../assets/diagrams-vi/v16-safety-islands-and-france-cases.svg)

---

## 4. Quy tắc theo kịch bản đặc biệt & Ghi chú Q&A

- **Chỗ mở quay đầu (`Mục 3.2`):** Nếu dải phân cách giữa là **bồn hoa bề ngang rộng** → bám sát viền bồn hoa; nếu là **hộ lan bề ngang hẹp** → không cần thể hiện bề ngang của hộ lan.
- **Trạm thu phí (`Mục 3.6`):** Gán liên tục mép đường hai bên đoạn vào/ra nối tiếp với mép đường hiện hữu hai đầu; đoạn point cloud thưa dựa ảnh camera để suy đoán bù hợp lý.
- **Đường cấp thấp (`Mục 3.10.2`):** Đặc biệt bám sát tại khúc cua, đoạn gãy khúc, cua chữ S và mép xi măng gãy khúc.
- **Vạch làn sát mép đường (`Mục 3.1.5 (17)`):** Khi có vạch sơn sát bó vỉa → gán **cả `Border` và `Roadedge`**.
- **Bổ sung `海外案例补充 V1.0–V1.5`:**
  - **Dải phân cách gần nút giao có cao độ thay đổi ở đoạn giữa:** gán liền thành 1 dây **`Height-varying curb`**.
  - **Vật cản/lan can cố định liên tiếp mép trong bên phải:** vẽ theo mép trong dải cách ly vật lý, nối thẳng đoạn giữa.
  - **Dốc xi măng ven lề (`水泥斜坡`):** vẽ dọc ranh giới giao giữa **chân dốc và mặt đường**.
  - **Mép đường không cao độ ở góc cua nút giao (`路口转弯处无高度的路沿`) — Ngưỡng `≥ 3` cột cảnh báo (`警示柱`):** có **`≥ 3` cột cảnh báo** gần đó → **`Height-varying curb`**; dưới `3` cột hoặc không có → **`Flat_curb`**.
  - **Dải dừng khẩn cấp trên cao tốc:** *Có cách ly vật lý* → có thể bỏ phần mở rộng vịnh dừng, vẽ `Roadedge` theo tuyến trước khi mở rộng (phẳng = `Flat_curb`, cao độ/lan can = `Height-varying curb`); *chỉ vạch kẻ* → vẽ `Border` và `Roadedge` ngoài đã mở rộng, **không** nối `Lane` vào vịnh.
- **Ghi chú Q&A thực hành — Hốc vỉa hè lát đá có hàng rào sắt phía sau ([chi tiết tại `qa.md`](../versions/haiwai-v1.2/qa.md#1-khoảng-hở-hốc-vỉa-hè-lát-đá-có-hàng-rào-sắt-có-đánh-roadedge-không-để-type-gì)):**
  - **Không được bỏ trống khoảng hở** trước hốc vỉa hè lát đá bị bịt kín bởi hàng rào sắt (nơi có vạch đỗ xe máy/xe đạp, không phải ngã rẽ cho ô tô).
  - Nối tiếp dọc mép ngoài tiếp giáp mặt đường nhựa để đồng nhất với đoạn `Flat_curb` liền kề: phần hạ cốt phẳng ngang mặt đường để **`Flat_curb`**, phần bó vỉa bắt đầu nhô cao rõ rệt ngắt đổi sang **`Height-varying curb`**.

  ![Tình huống thực tế hốc vỉa hè](../assets/haiwai-v1.2/qa_01_roadedge_recess.jpg)

---

## 5. Mẹo thao tác trên web (SOP) & Đối chiếu `300-10 v3.2.1`

- **Mẹo cốt lõi tránh lỗi cao độ ("tàu lượn siêu tốc"):**
  - **Vẽ mới:** Vẽ `Roadedge` **lùi vào trong lòng mặt đường nhựa bên cạnh trước** → bấm **`H`** bám chuẩn cao độ mặt đất → sau đó mới **dời ngang ra đúng chân mép bó vỉa/lan can**. *(Nếu vẽ thẳng lên đỉnh bó vỉa sẽ dễ bám cao độ lệch lên trên.)*
  - **Cách nhanh khi có `Border` đồng dạng:** `Copy Border → Paste → dời ra vị trí sát mép → bấm H → kiểm tra trên ảnh 2D`.
  - **Sửa lỗi cao độ:** Lỗi **1 điểm** thì sửa tay từng điểm; lỗi **hàng loạt dạng tàu lượn** thì dời ngang vào lòng đường → bấm `H` → dời trả lại mép đường.

  ![Mẹo vẽ Roadedge trong lòng đường để lấy cao độ](../assets/sop/sop_14_img_doxcnLFirp.png) ![Lỗi cao độ tàu lượn trên Roadedge](../assets/sop/sop_15_img_doxcnPjs6x.png)

- **Thứ tự vẽ với `Lane`:** Nếu `Roadedge` đồng thời là biên của `Lane` → **vẽ `Roadedge` trước**, rồi mới làm `Lane`.
- **Đối chiếu `300-10 v3.2.1`:** Thuộc tính hoàn toàn tương đồng (`0` = Mép đường phẳng `Flat_curb`, `1` = Mép đường thay đổi cao độ `Height-varying curb`, `99` = Khác). Riêng bản `300-10` có thêm minh họa chi tiết trường hợp vũng nước đọng và bó vỉa thấp trong [`300-10/full-spec.md`](../versions/300-10-v3.2.1/full-spec.md).
