# Hỏi – Đáp thực hành Quy chuẩn Gán nhãn Nước ngoài V1.2 (Q&A)

> **Tài liệu quy chuẩn chính:** [`full-spec.md`](full-spec.md) (biên dịch từ [`海外标注规范V1.2.pdf`](../../sources/海外标注规范V1.2.pdf)).
> **Thuật ngữ bổ trợ:** [`guides/thuat-ngu/README.md`](../../guides/thuat-ngu/README.md).

## Mục lục tra cứu nhanh

| STT | Chủ đề / Từ khóa | Mục liên quan trong spec |
| :---: | :--- | :--- |
| 1 | [Khoảng hở hốc vỉa hè lát đá có hàng rào sắt: có đánh `Roadedge` không, để `type` gì?](#1-khoảng-hở-hốc-vỉa-hè-lát-đá-có-hàng-rào-sắt-có-đánh-roadedge-không-để-type-gì) | `2.3`, `3.1.6 (7, 9)` |
| 2 | [`Lane` trên đường có chỗ đỗ xe (V1.2): tính từ khu đỗ xe hay bỏ qua khu đỗ xe?](#2-lane-trên-đường-có-chỗ-đỗ-xe-v12-tính-từ-khu-đỗ-xe-hay-bỏ-qua-khu-đỗ-xe) | `3.7 (V1.2)`, `3.4`, `4` |
| 3 | [`Border` bên phải xe Ego khi không có vạch kẻ & cách căn `Lane` theo bánh xe đỗ](#3-border-bên-phải-xe-ego-khi-không-có-vạch-kẻ--cách-căn-lane-theo-bánh-xe-đỗ) | `3.7`, `3.4` |
| 4 | [Cầu nối `1 tách nhiều` có phải topo không? Tài liệu quy định cách vẽ topo thế nào?](#4-cầu-nối-1-tách-nhiều-có-phải-topo-không-tài-liệu-quy-định-cách-vẽ-topo-thế-nào) | `3.1.4 (5, 7, 8, 14, 15)`, `3.7` |
| 5 | [Hết đoạn đỗ xe đến `Stopline` → vạch dừng xe phi cơ giới → ngã 4: sau `Stopline` có vẽ tiếp `Lane` không?](#5-hết-đoạn-đỗ-xe-đến-stopline--vạch-dừng-xe-phi-cơ-giới--ngã-4-sau-stopline-có-vẽ-tiếp-lane-không) | `3.1.7 (5)`, `3.1.4 (11)`, `3.1.8 (7b)`, `3.8`, `3.13` |
| 6 | [Các đường khác thuộc tính: khi nào nối liền (`snap`), khi nào để hở / cách đoạn (`≤ 40 cm`)?](#6-các-đường-khác-thuộc-tính-khi-nào-nối-liền-snap-khi-nào-để-hở--cách-đoạn--40-cm) | `3.1.4 (5, 7)`, `3.1.5 (4, 8, 9)`, `3.1.6 (10)`, `3.5`, `3.10.1 (5)` |

---

## 1. Khoảng hở hốc vỉa hè lát đá có hàng rào sắt: có đánh `Roadedge` không, để `type` gì?

**Hỏi:** Phần khoảng hở giữa đoạn `30124-Roadedge - Flat_curb` và `30125-Roadedge - Height-varying curb` (có hốc lát đá lùi vào và hàng rào sắt phía sau) có đánh `Roadedge` không, để `type` gì?

![Ảnh tình huống khoảng hở Roadedge tại hốc vỉa hè](../../assets/haiwai-v1.2/qa_01_roadedge_recess.jpg)

**Trả lời:**
- **Có bắt buộc đánh `Roadedge`**, không được để trống khoảng hở này.
- **Lý do:** Hốc lõm lát đá phía trong có hàng rào sắt bịt kín phía sau và vạch kẻ ô đỗ xe máy/xe đạp, không phải ngã rẽ hay lối vào cho ô tô lưu thông. Theo `full-spec.md` (Mục `2.3` và `3.1.6 (7, 9)`), cần đánh `Roadedge` nối liên tục để khép kín ranh giới vùng lưu thông của mặt đường nhựa.
- **Vị trí vẽ & `type` (đồng nhất với đoạn `30124` bên cạnh):**
  - Vẽ nối tiếp dọc theo **mép ngoài tiếp giáp giữa mặt đường nhựa và nền đá của hốc vỉa hè** (từ điểm `0` của `30124` nối xuống đầu của `30125`).
  - **Đoạn hạ cốt phẳng ngang mặt đường** *(không có chênh cao đột ngột, chỉ đổi chất liệu nhựa ↔ đá lát và không nên chạy đè qua)*: để **`Flat_curb`** (`平路沿` — Mép đường phẳng).
  - **Đoạn bó vỉa đá bắt đầu nhô cao rõ rệt** *(gần đầu `30125`, ngay chỗ cột cuối hàng rào sắt tiếp giáp ra sát mép đường)*: ngắt đổi sang **`Height-varying curb`** (`高度变化路沿` — Mép đường có thay đổi cao độ) nối liền với `30125`.
  - *Lưu ý QA:* Nếu tiêu chuẩn QA riêng coi hốc hạ cốt này là vùng mở xe ô tô có thể đánh lái vào sát bục lan can thì theo Mục `3.1.6 (7)` sẽ vẽ vòng chữ U bám cạnh dưới hàng rào sắt với `Height-varying curb`. Tuy nhiên vì đoạn `30124` kế bên đã bám mép ngoài mặt đường nhựa bằng `Flat_curb`, nối thẳng mép ngoài sẽ đồng nhất toàn tuyến.

---

## 2. `Lane` trên đường có chỗ đỗ xe (V1.2): tính từ khu đỗ xe hay bỏ qua khu đỗ xe?

**Hỏi:** Theo cập nhật mới (V1.2), đối với đường có xe đỗ thì `Lane` được vẽ tính từ chỗ xe đỗ tới `border` trung tâm, hay tính gộp cả khu đỗ xe tới `border`?

**Trả lời:**
- `Lane` được vẽ **chính giữa phần mặt đường lưu thông KHÔNG TÍNH khu đỗ xe** — tức **tính từ ranh giới khu đỗ xe (mép trong phía ngoài hàng xe đỗ) tới `border` trung tâm / mép đường đối diện**. **Không** vẽ `Lane` cho khu đỗ xe.
- Theo Mục `3.7 (V1.2)` (`full-spec.md`):
  - **Tổng bề rộng lưu thông (gồm cả chỗ đỗ) `< 6 m`:** Vẽ `1` đường `Lane` chính giữa **phần không tính chỗ đỗ xe**. Nếu phần không tính chỗ đỗ rộng **`> 3.5 m`** thì gán `type = Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道`).
  - **Tổng bề rộng (gồm cả chỗ đỗ) `≥ 6 m`:**
    - Đoạn **có chỗ đỗ xe**: vẫn đặt `Lane` chính giữa phần không tính chỗ đỗ *(nếu `< 6 m` vẽ 1 đường, gán `Làn siêu rộng không vạch nước ngoài`)*.
    - Đoạn **hết chỗ đỗ xe** (nếu chỗ đỗ không kéo dài suốt tuyến): tại vị trí chỗ đỗ kết thúc, vẽ kết nối **`1 tách nhiều`** để chia đều lại toàn bộ bề rộng theo chuẩn `3 m`/làn.
- Đối chiếu Mục `3.4` và Mục `4`:
  - Có bồn hoa cách ly cứng + xe đỗ nhưng chỉ còn duy nhất `1` làn xe chạy → bỏ qua chỗ đỗ xe, vẽ `Lane` vào giữa làn lưu thông còn lại như làn thường.
  - Dãy ô đỗ xe ven lề rộng `< 3 m` → không gộp vào làn xe chạy thành làn siêu rộng.

![Ảnh minh họa vị trí Lane giữa vạch làn và ranh giới chỗ đỗ xe](../../assets/haiwai-v1.2/p64_02_xref449.png)

---

## 3. `Border` bên phải xe Ego khi không có vạch kẻ & cách căn `Lane` theo bánh xe đỗ

**Hỏi:** Trong ảnh `p64_02_xref449.png` (`dây xanh lá` là mũi tên minh họa `Lane`, `dây tím` là `Border`, `dây đỏ` là `Roadedge`), `Border` bên phải xe Ego chỉ vẽ khi có vạch đường thực tế đúng không? Nếu không có vạch kẻ, `Lane` vẫn vẽ ở giữa khoảng từ `border` trung tâm tới bánh xe gần xe Ego nhất đúng không?

**Trả lời:**
- **Về `Border` bên phải xe Ego:** **Đúng — chỉ vẽ khi mặt đường có vạch kẻ thực tế.**
  - Theo Mục `3.7 — Yêu cầu gán nhãn (1)`: gán nhãn vạch làn theo tình trạng tồn tại thực tế; **nếu thực tế không có vạch làn thì không được suy đoán bù vẽ `Border` ảo**.
  - Trong ảnh `p64_02_xref449.png`, có `30091-Border -One_way -Dashed` là vì mặt đường thực tế có kẻ vạch nét đứt ranh giới chỗ đỗ xe.
  - *(Kèm lưu ý Mục `3.4`: nếu làn thường có kẻ vạch đứt ở biên chỗ đỗ mà phần làn lưu thông còn lại `< 3 m` thì cũng không vẽ vạch nét đứt biên chỗ đỗ.)*
- **Về `Lane` khi không có vạch kẻ chỗ đỗ:** **Đúng — đặt `Lane` chính giữa khoảng từ `border` trung tâm / mép đường bên kia tới mép hông/bánh xe phía gần làn chạy của xe Ego nhất.**
  - **Lưu ý thực hành:**
    1. Giữ đường `Lane` **thẳng đều theo cả dãy xe đỗ**, không bẻ cong lượn ra vào theo từng chiếc xe to/nhỏ hay khe hở nhỏ giữa 2 xe đỗ.
    2. Nếu **hết hẳn khu vực đỗ xe** phía trước mà tổng bề rộng đường `≥ 6 m`, tại vị trí hết chỗ đỗ xe tạo nối `1 tách nhiều` chia đều `3 m`/làn.

---

## 4. Cầu nối `1 tách nhiều` có phải topo không? Tài liệu quy định cách vẽ topo thế nào?

**Hỏi:** Phần tạo cầu nối `1 tách nhiều` (khi hết chỗ đỗ xe) có phải là topo không? Tài liệu có nói cách vẽ topo không?

**Trả lời:**
- **Đúng**, phần nối `1 tách nhiều` (`1 → N`) chính là **kết nối topo (tách làn)** của đường tâm làn (`Lane`).
- Tài liệu **không hướng dẫn nút bấm/phím tắt trên UI tool**, mà quy định **quy tắc hình học và logic kết nối topo** (Mục `3.1.4 (5, 7, 8, 10, 14, 15)` trong `full-spec.md` và [`guides/thuat-ngu/quan-he-topo.md`](../../guides/thuat-ngu/quan-he-topo.md)):
  1. **Ngắt đoạn & bắt dính (snap):** Ngắt đoạn tại điểm tách/nhập; các đoạn trước và sau phải **dùng chung đúng 1 tọa độ điểm** (`咬合连接`), không để hở đầu mút.
  2. **Góc chuyển hướng:** Góc kẹp tiếp tuyến giữa đoạn trước và đoạn sau tại điểm ngắt phải **`< 45°`**.
  3. **Ràng buộc nối:** Cấm nối topo với **làn khẩn cấp**; cấm nối **làn cơ giới** với **làn phi cơ giới**.
  4. **Ngưỡng mở rộng (`≥ 6 m`):** Lấy điểm vạch biên bắt đầu song song hướng đường làm điểm kết thúc đoạn chuyển tiếp để chia đều `3 m`/làn.
  5. **Khoảng cách & chiều dài (`1 → 2` / `2 → 1`):** Tâm làn tách/nhập cách vạch làn bên cạnh **`> 1.3 m`**; chiều dài đoạn tách/nhập từ bắt đầu đến kết thúc **`< 90 m`**.
  6. **Nhiều làn nhập vào:** Có vạch phân tách thực tế giữa các làn → nhập từng điểm riêng; không có vạch phân tách → gộp thành `1` đường rồi mới nhập vào làn chính.

---

## 5. Hết đoạn đỗ xe đến `Stopline` → vạch dừng xe phi cơ giới → ngã 4: sau `Stopline` có vẽ tiếp `Lane` không?

**Hỏi:** Kết thúc đoạn đỗ xe thì đến `Stopline`. Quy định không được cắt qua dây `Stopline`, nhưng sau `Stopline` (là vạch dừng cho xe phi cơ giới rồi đến ngã 4) thì có được vẽ tiếp `Lane` không?

**Trả lời:**
- **Không.** Trong kịch bản này, **`Lane` dừng lại ngay tại `Stopline` của xe cơ giới**, không vẽ vượt qua `Stopline` vào khu chờ xe phi cơ giới hay vào trong ngã 4.
- **Căn cứ trong `full-spec.md`:**
  1. **Vạch dừng kép (Mục `3.1.7 (5)`):** Chỉ gán `Stopline` cho **vạch dừng xe cơ giới**; **không** gán `Stopline` cho vạch dừng xe phi cơ giới phía trước; **không** gán `Border` giữa hai vạch dừng; vùng giữa hai vạch dừng gán thành `Roadmarker` — **`Khu chờ xe phi cơ giới`** (`非机动车等待区`).
  2. **Mặt nút giao & điểm dừng `Lane` (Mục `3.1.4 (11)`, `3.1.8 (7b)`, `3.13`):** Cạnh đi vào của **Mặt nút giao** (`路口面`) song song và sát khít ngay sau `Stopline` xe cơ giới (không bao gồm `Stopline`). Do đó `Lane` đi vào nút giao kết thúc tại `Stopline` xe cơ giới, chỉ vẽ tiếp `Lane` mới ở **bên kia ngã 4** (chiều thoát ra từ cạnh đối diện của Mặt nút giao).
  3. **Với đoạn hết chỗ đỗ xe ngay sát `Stopline`:** Vì không còn đoạn đường lưu thông phía sau chỗ đỗ trước `Stopline`, chỉ cần kết thúc `Lane` ngay tại `Stopline` xe cơ giới, không cần tách `1 → N` sau `Stopline`.
  - *(Ngoại lệ duy nhất được vẽ `Lane` vượt qua vạch ngựa vằn trong nút giao là **khu chờ ô tô** như khu chờ rẽ trái/đi thẳng ở Mục `3.8`, không áp dụng cho khu chờ xe phi cơ giới.)*

---

## 6. Các đường khác thuộc tính: khi nào nối liền (`snap`), khi nào để hở / cách đoạn (`≤ 40 cm`)?

**Hỏi:** Đối với các đường khác thuộc tính, khi nào nối liền (`snap`), khi nào cách 1 đoạn (`20–40 cm`)? Quy tắc này khác nhau theo từng loại hay đồng nhất?

**Trả lời:**
- **Khi đổi thuộc tính trên cùng 1 đường liên tục (`Lane`, `Border`, `Roadedge`):** **ĐỒNG NHẤT là ngắt đoạn và nối liền (snap chung 1 tọa độ điểm)** — **không** tự ý để cách `20–40 cm`.
- **Khi để hở / cách 1 đoạn (không snap):** **KHÔNG đồng nhất — mỗi loại có trường hợp ngoại lệ riêng.** Quy định **khe hở `≤ 40 cm`** chỉ áp dụng riêng cho **`Roadedge` bị ngược chiều nhau tại biên ngã rẽ**, không áp dụng cho `Lane` hay `Border`.

| Loại đối tượng | Khi nào **NỐI LIỀN (SNAP chung điểm)** | Khi nào **ĐỂ HỞ / CÁCH ĐOẠN (KHÔNG SNAP)** |
| :--- | :--- | :--- |
| **`Lane`** | • Đổi thuộc tính (`type`, `direction`) trên cùng tuyến (`3.1.4 (5)`)<br>• Tách/nhập topo (`1→N`, `N→1`, `N→M`), nhánh chính–phụ (`3.9`) — góc bẻ `< 45°` | • **Vào/ra vòng xuyến:** không nối khớp (`不挂接`) vào vòng xuyến (`3.5`)<br>• **Cấm nối topo:** làn khẩn cấp với làn khác; làn cơ giới với phi cơ giới (`3.1.4 (7)`)<br>• **Nhánh đường cấp thấp:** không nối topo vào đường chính (`3.10.1 (5)`)<br>• **Vào nút giao:** dừng tại `Stopline` |
| **`Border`** | • Đổi hướng, loại, màu, độ rộng (`3.1.5 (4)`)<br>• Giao cắt `1 ↔ nhiều` thực tế nối liền → snap thành 3 đường chung 1 điểm (`3.1.5 (9)`)<br>• Nối đơn ↔ kép: vạch đơn snap vào **1 vạch có góc lệch nhỏ hơn** (`3.1.5 (8)`) | • **Nối đơn ↔ kép:** đầu mút của **vạch còn lại** trong cặp vạch kép để hở (`悬空`) (`3.1.5 (8)`)<br>• **Giao cắt thực tế có khe hở / miệng mở:** vẽ rời theo đúng thực tế, không snap (`3.1.5 (9)`) |
| **`Roadedge`** | • Đổi `type` trên cùng một dải mép đường cùng chiều (ví dụ `Flat_curb` ↔ `Height-varying curb`) → ngắt đoạn và nối liền tại điểm đổi loại (`Bản nháp trang 83`) | • **Biên ngã rẽ nằm giữa 2 mép đường lân cận NGƯỢC CHIỀU nhau:** bắt buộc ngắt đôi tại chính giữa hoặc góc kẹp lớn nhất, **khe hở ngắt không vượt quá `40 cm`** (`3.1.6 (10)`) — *vị trí duy nhất trong spec có ngưỡng `40 cm`* |

