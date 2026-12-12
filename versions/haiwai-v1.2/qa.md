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
| 7 | [Phân biệt nối dây bằng `F3` và hợp dây bằng `U`: những trường hợp nào cần bật `F3`?](#7-phân-biệt-nối-dây-bằng-f3-và-hợp-dây-bằng-u-những-trường-hợp-nào-cần-bật-f3) | `SOP 2.2, 3.4.3.4, 3.6.3`, `3.1.4`, `3.1.5`, `3.1.6` |
| 8 | [Hai `Border` trắng cùng chiều có vệt sơn nối cong ở đầu: có nối với nhau không?](#8-hai-border-trắng-cùng-chiều-có-vệt-sơn-nối-cong-ở-đầu-có-nối-với-nhau-không) | `3.1.5 (9, 10)` |
| 9 | [Ô vạch vàng có dấu `X` vàng bên trong (vẫn có xe đỗ): là cấm đỗ hay cấm dừng?](#9-ô-vạch-vàng-có-dấu-x-vàng-bên-trong-vẫn-có-xe-đỗ-là-cấm-đỗ-hay-cấm-dừng) | `2.5.2`, `3.1.8 (6)`, `3.1.5 (15, 16)` |
| 10 | [Trước mặt xe Ego có 2 vạch dừng (nét liền rồi đến nét đứt) thì xử lý thế nào?](#10-trước-mặt-xe-ego-có-2-vạch-dừng-nét-liền-rồi-đến-nét-đứt-thì-xử-lý-thế-nào) | `2.4.2`, `3.1.7 (1, 4, 5)`, `SOP 3.9.1` |
| 11 | [Bên trong giao lộ (nút giao) thì đối tượng nào được vẽ, đối tượng nào không?](#11-bên-trong-giao-lộ-nút-giao-thì-đối-tượng-nào-được-vẽ-đối-tượng-nào-không) | `3.1.4 (11, 12, 16)`, `3.1.6 (10)`, `3.1.8 (7)`, `3.8`, `3.10.4`, `3.13` |
| 12 | [Cụm vạch dừng, ký hiệu xe đạp rồi đến vạch ngựa vằn (không có vạch dừng thứ 2): có vẽ khu chờ xe phi cơ giới không?](#12-cụm-vạch-dừng-ký-hiệu-xe-đạp-rồi-đến-vạch-ngựa-vằn-không-có-vạch-dừng-thứ-2-có-vẽ-khu-chờ-xe-phi-cơ-giới-không) | `3.1.7 (5)`, `SOP 3.9.2`, `Xác nhận QA/QC` |
| 13 | [Đường có dãy xe đỗ ven lề: khi nào vẽ `Border`, cách đặt `Lane` và chọn thuộc tính `Lane` nào?](#13-đường-có-dãy-xe-đỗ-ven-lề-khi-nào-vẽ-border-cách-đặt-lane-và-chọn-thuộc-tính-lane-nào) | `2.1.2`, `3.1.4 (10)`, `3.4`, `3.7 (V1.2)` |
| 14 | [`Roadedge` tạo thành cung tròn tại góc ngã rẽ hoặc mũi đảo phân cách: khi nào nối liền, khi nào ngắt hở?](#14-roadedge-tạo-thành-cung-tròn-tại-góc-ngã-rẽ-hoặc-mũi-đảo-phân-cách-khi-nào-nối-liền-khi-nào-ngắt-hở) | `3.1.6 (2, 10, 11)` |
| 15 | [`Lane` xe buýt có `Border` nét đứt thu hẹp trước `Stopline`: để cụt, kéo tới vạch dừng hay cắt qua `Border` nhập topo?](#15-lane-xe-buýt-có-border-nét-đứt-thu-hẹp-trước-stopline-để-cụt-kéo-tới-vạch-dừng-hay-cắt-qua-border-nhập-topo) | `3.1.4 (3, 5, 6, 7, 14)`, `3.3 (1, 3a)`, `3.11.2 (1a)`, `SOP 2.3.1, 3.6.3` |
| 16 | [Cụm khu chờ xe đạp trên làn ô tô, làn xe đạp tách riêng có 2 vạch dừng và dải caro băng qua giao lộ xử lý thế nào?](#16-cụm-khu-chờ-xe-đạp-trên-làn-ô-tô-làn-xe-đạp-tách-riêng-có-2-vạch-dừng-và-dải-caro-băng-qua-giao-lộ-xử-lý-thế-nào) | `3.1.4 (12, 16)`, `3.1.5 (18)`, `3.1.6 (2, 11)`, `3.1.7 (5)`, `3.1.8 (2, 4, 7)`, `SOP 3.9.2` |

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

---

## 7. Phân biệt nối dây bằng `F3` và hợp dây bằng `U`: những trường hợp nào cần bật `F3`?

**Hỏi:** Những trường hợp nào cần nối dây lại với nhau bằng phím `F3` (chứ không phải `U` — hợp dây)?

**Trả lời:**
- **Phân biệt thao tác (`SOP Mục 2.2`, `3.4.3.4`):**
  - **`F3` (`Point Snapping` — Bắt dính điểm):** Giữ các đường là **những đối tượng riêng biệt**, chỉ hút đầu mút của chúng **dùng chung đúng 1 tọa độ điểm**. **Mặc định luôn TẮT `F3`** khi vẽ; chỉ bật tạm lúc cần snap đầu mút rồi tắt ngay để tránh vô tình hút nhầm `Border` vào `Lane`.
  - **`U` (`Merge Line` — Hợp dây):** Gộp nhiều đoạn đường cùng thuộc tính thành **1 đối tượng duy nhất**.
- **Các trường hợp cần bật `F3` để snap đầu mút chung điểm:**
  - **`Lane`:**
    1. Đổi thuộc tính (`type`, `direction`) trên cùng tuyến → ngắt đoạn (`Y`) và snap (`3.1.4 (5)`, `SOP 3.6.3`).
    2. Tách/nhập topo (`1→N`, `N→1`, `N→N`, `N→M`), đảm bảo góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`** (`3.1.4 (5, 7)`).
    3. Đoạn nối ngang đường chính–phụ không vạch (`3.9`), tâm làn quay đầu (`3.2`), tâm làn khu chờ ô tô nối ra ngoài nút giao (`3.8`), trạm thu phí (`3.6`), và khép vòng tròn tâm làn bên trong vòng xuyến (`3.5`).
  - **`Border`:**
    1. Đổi hướng, loại, màu hoặc độ rộng vạch → ngắt đoạn (`Y`) và snap (`3.1.5 (4)`).
    2. Giao cắt `1 ↔ nhiều` thực tế vạch sơn nối liền không có khe hở → snap thành 3 đường chung 1 điểm (`3.1.5 (9)`).
    3. Chuyển đơn ↔ kép: vạch đơn snap vào **1** vạch có góc lệch nhỏ hơn; vạch còn lại để hở (`3.1.5 (8)`).
  - **`Roadedge`:**
    1. Đổi `type` (`Flat_curb` ↔ `Height-varying curb`) trên cùng dải mép đường cùng chiều → ngắt đoạn và snap (`Bản nháp trang 83`).
- **Các trường hợp CẤM / KHÔNG snap:** Làn khẩn cấp với bất kỳ làn nào; làn cơ giới với làn phi cơ giới (`3.1.4 (7)`); tâm làn trong vòng xuyến với làn ra/vào (`3.5`); nhánh đường cấp thấp vào đường chính (`3.10.1 (5)`); `Lane` đi vào nút giao dừng tại `Stopline`; `Border` tại chỗ giao cắt thực tế có khe hở (`3.1.5 (9)`); `Roadedge` ngược chiều tại biên ngã rẽ / mũi đảo (`3.1.6 (10)` — ngắt đôi, khe hở `≤ 40 cm`).

---

## 8. Hai `Border` trắng cùng chiều có vệt sơn nối cong ở đầu: có nối với nhau không?

**Hỏi:** Theo quy tắc thì hai `Border` trắng một chiều cùng chiều có đoạn sơn nối cong ở đầu *(như đoạn cong màu đỏ đánh dấu trong ảnh)* có nối lại với nhau không?

![Ảnh hai Border trắng cùng chiều có đoạn sơn cong ở đầu](../../assets/haiwai-v1.2/qa_08_border_same_dir_arc.jpg)

**Trả lời:**
- **Không nối và không vẽ đoạn cung cong.** Mỗi `Border` trắng vẽ dừng lại tại tiếp điểm (nơi vệt sơn bắt đầu uốn cong), giữ hai đầu mút để hở và **không** bật `F3` để snap hai dây vào nhau.
- **Căn cứ quy chuẩn (`full-spec.md`):**
  1. **Mục `3.1.5 (10)` (bỏ qua cung chữ U):** Mặc dù ví dụ gốc minh họa cho cụm 4 vạch ngược chiều, nguyên tắc chung là không thể hiện phần cung cong nối ngang qua làn; hai vạch dừng ở tiếp điểm bắt đầu cung, và nếu có vạch bên trong bị cắt ngang thì ngắt ở cùng mặt cắt ngang với hai đầu mút đó.
  2. **Mục `3.1.5 (9)`:** Quy tắc snap chung điểm chỉ áp dụng cho giao cắt tách/nhập `1 ↔ nhiều` (3 đường chung 1 điểm); hai `Border` song song cùng chiều không tạo quan hệ tách/nhập với nhau.
- *Lưu ý thực hành:* Luôn kiểm tra lại trên BEV; nếu gặp biến thể cục bộ khác biệt trên mặt đường, xác nhận thêm với QA/leader để thống nhất.

---

## 9. Ô vạch vàng có dấu `X` vàng bên trong (vẫn có xe đỗ): là cấm đỗ hay cấm dừng?

**Hỏi:** Đoạn ven lề kẻ ô viền vàng có dấu `X` vàng bên trong (thực tế vẫn thấy xe ô tô đỗ đè lên) thì gán là khu vực cấm đỗ hay cấm dừng?

![Ảnh ô vạch vàng có dấu X vàng bên trong](../../assets/haiwai-v1.2/qa_09_yellow_x_noparking.jpg)

**Trả lời:**
- **Không cần phân biệt cấm đỗ hay cấm dừng khi gán nhãn** — gán thành `Roadmarker` loại **`Khu vực cấm dừng đỗ`** (`禁停区`, mã `20` theo `300-10`).
- **Phân biệt 2 loại trong spec (`Mục 2.5.2`):**
  - **`Khu vực cấm dừng đỗ` (`禁停区`):** Vạch lưới mắt võng vàng — ô viền vàng có dấu `X` vàng bên trong là dạng thu gọn của lưới mắt võng, dùng loại này *(không chọn `Khu vực cấm dừng đỗ nước ngoài` `海外禁停区`, vốn dành cho vạch zíc-zắc ven lề)*.
- **Quy tắc vẽ & ảnh hưởng của xe đỗ:**
  1. Việc có xe đỗ đè lên không làm thay đổi nhãn — luôn gán theo vạch sơn thực tế trên mặt đường.
  2. Dùng **đa giác (`Polygon`)** vẽ theo **chiều ngược kim đồng hồ** bám **viền ngoài ô vàng**, bắt đầu từ **góc trên bên trái theo hướng quỹ đạo** (`Mục 3.1.8 (6)`), không vẽ riêng dấu `X` bên trong, và kiểm tra cao độ trên ảnh 2D.
  3. **`Border` chạy qua ô (`Mục 3.1.5 (15, 16)`):** Nếu vạch làn trước và sau ô **cùng loại** → bù nối thông bằng đúng loại đó; nếu **khác loại** → đoạn bị đè gán **nét liền** và nối thông; nếu bị che kín hoàn toàn không rõ màu thì gán màu theo màu ô cấm dừng (vàng). Nếu ô nằm tại chỗ mở dải phân cách hoặc vị trí tách/nhập làn thì không cần gán đoạn `Border` bị đè.

---

## 10. Trước mặt xe Ego có 2 vạch dừng (nét liền rồi đến nét đứt) thì xử lý thế nào?

**Hỏi:** Ở trước mặt xe Ego có 2 vạch dừng song song: vạch nét liền ở trước, sau đó đến vạch nét đứt thì xử lý thế nào?

**Trả lời:**
- **Chỉ vẽ `1` `Stopline` duy nhất đặt tại vạch đầu tiên theo chiều xe chạy (tức vạch nét liền gần xe Ego nhất)**; vạch nét đứt phía sau **không gán `Stopline`**.
- **Thuộc tính & cách vẽ (`Mục 2.4.2`, `3.1.7 (1, 4)`, `SOP Mục 3.9.1`):**
  1. Vì vạch gần xe Ego là **nét liền**, chọn `type` = **`Vạch dừng`** (`停止线`). *(Chỉ chọn `Vạch dừng nước ngoài` `海外停止线` khi vạch gần Ego nhất là **nét đứt**.)*
  2. Dùng `Polyline` (`L`) vẽ 1 đoạn thẳng 2 điểm chính giữa vệt sơn của vạch liền (nên vẽ từ trái sang phải), bắt dính vào `Border` hai bên; **không** vẽ `Border` giữa hai vạch dừng.
  3. **`Lane` đi vào dừng tại `Stopline` này**; nếu có `Mặt nút giao`, cạnh đi vào đặt song song và sát khít ngay sau `Stopline` (không bao gồm `Stopline`).
  - *Lưu ý:* Nếu vùng nằm giữa hai vạch có ký hiệu xe đạp (khu chờ xe đạp), áp dụng quy tắc gán `Khu chờ xe phi cơ giới` ở **Câu 12**.

---

## 11. Bên trong giao lộ (nút giao) thì đối tượng nào được vẽ, đối tượng nào không?

**Hỏi:** Bên trong giao lộ (nút giao) thì dây/đối tượng nào được vẽ, đối tượng nào không được vẽ?

**Trả lời:**

| Đối tượng | **ĐƯỢC VẼ** bên trong giao lộ | **KHÔNG VẼ** bên trong giao lộ |
| :--- | :--- | :--- |
| **`Lane`** | • Kéo tới sát vị trí nút giao (`Stopline` / cạnh Mặt nút giao) ngay cả khi đoạn trước/sau thiếu vạch (`3.1.4 (11)`)<br>• **Khu chờ ô tô (`3.8`):** `Lane` đi xuyên qua ngựa vằn và dừng tại `Stopline` của khu chờ ô tô | • `Lane` chiều đi vào **dừng ngay tại `Stopline` xe cơ giới**, không vẽ xuyên qua ngã tư (chỉ vẽ `Lane` mới ở bên kia nút giao)<br>• Không vẽ `Lane` **bên trong vạch dẫn hướng nút giao** hay vạch dẫn hướng xe phi cơ giới (`3.1.4 (12)`)<br>• Không vẽ `Lane` cho **làn phi cơ giới đi ngang qua nút giao** (`3.1.4 (16)`) |
| **`Border`** | Chỉ vẽ khi **có vạch sơn thực tế**:<br>• `Vạch dẫn hướng nút giao` (`路口引导线`)<br>• `Vạch khu chờ tại nút giao` (`路口待行区线`)<br>• `Vạch dẫn hướng xe phi cơ giới` nét đứt / nét liền (`3.1.5 (18)`) | • Không tự suy đoán bù `Border` ảo khi không có sơn<br>• Không vẽ `Border` **ở giữa hai vạch dừng** trong kịch bản vạch dừng kép (`3.1.7 (5)`) |
| **`Roadedge`** | **Mọi góc ngã rẽ đều phải vẽ**, không phân biệt hình thái ngã rẽ, cấp đường hay có vạch dừng/ngựa vằn hay không (`3.1.6 (10)`) | *(Nếu 2 mép đường lân cận ngược chiều nhau thì ngắt đôi, hở `≤ 40 cm` — không phải bỏ không vẽ)* |
| **`Stopline`** | Chỉ vẽ **vạch dừng xe cơ giới**; nếu có nhiều vạch song song vẽ vạch đầu tiên gần Ego nhất (`SOP 3.9.1`) | Không vẽ `Stopline` cho vạch dừng xe phi cơ giới hay xe cỡ lớn trong kịch bản vạch dừng kép (`3.1.7 (5)`) |
| **`Roadmarker`** | • **Mặt nút giao** (đa giác ngược kim đồng hồ; cạnh vào sát khít ngay sau `Stopline`, không gồm `Stopline`; vẽ vòng tránh mảng xám lớn thiếu point cloud — `3.1.8 (7)`)<br>• Ngựa vằn, mũi tên, khu chờ xe phi cơ giới, khu cấm dừng đỗ | **Không vẽ Mặt nút giao** khi:<br>• Nút giao **không thể rẽ trái/phải**, kể cả khi có đèn và ngựa vằn (`3.13 (2)`)<br>• Chỗ mở dải phân cách hoặc ngã rẽ nhỏ mà Ego chỉ đi thẳng, nhánh thiếu point cloud (`3.10.4 (2)` — `Lane` đường chính không ngắt)<br>• Lối vào khu dân cư/khuôn viên xác định không phải nút giao chữ T (`Mục 4`) |

---

## 12. Cụm vạch dừng, ký hiệu xe đạp rồi đến vạch ngựa vằn (không có vạch dừng thứ 2): có vẽ khu chờ xe phi cơ giới không?

**Hỏi:** Trước ngã tư có thứ tự `Vạch dừng → Vùng có ký hiệu xe đạp → Vạch qua đường cho người đi bộ (ngựa vằn)`, nhưng nằm trong giao lộ và không thấy vạch dừng thứ 2 cho xe đạp, vậy có cần vẽ thêm đa giác `Khu chờ xe phi cơ giới` cho vùng xe đạp không?

**Trả lời:**
- **Có.** Theo thực hành xác nhận bởi QA/QC *(và `SOP Mục 3.9.2` quy định Mặt nút giao phải bao gồm cả vạch qua đường và khu chờ xe phi cơ giới)*, vẫn **vẽ thêm 1 `Roadmarker` đa giác loại `Khu chờ xe phi cơ giới`** (`非机动车等待区`) bao trọn vùng chờ xe đạp nằm giữa `Stopline` ô tô và mép vạch ngựa vằn.
- **Lưu ý phân định các lớp đi kèm:**
  1. Việc khu vực này nằm bên trong phạm vi `Mặt nút giao` là bình thường vì `Mặt nút giao` bắt đầu sát ngay sau `Stopline` ô tô và **trùm lên cả `Khu chờ xe phi cơ giới` lẫn vạch ngựa vằn** (`SOP Mục 3.9.2`).
  2. **`Stopline`** chỉ gán cho vạch dừng ô tô phía trước.
  3. **`Lane`** của xe cơ giới **dừng tại `Stopline`**, không vẽ đi xuyên qua `Khu chờ xe phi cơ giới`.
  4. **`Border`** không gán bên trong vùng `Khu chờ xe phi cơ giới` (`3.1.7 (5)`).

---

## 13. Đường có dãy xe đỗ ven lề: khi nào vẽ `Border`, cách đặt `Lane` và chọn thuộc tính `Lane` nào?

**Hỏi:** Trên đường phố châu Âu có dãy xe đỗ song song ven lề (cả trường hợp có vạch sơn dọc mờ và trường hợp không có vạch sơn phân tách chỗ đỗ):
1. Khi nào cần vẽ `Border` dọc theo dãy xe đỗ?
2. Theo bản cập nhật mới `V1.2`, vị trí `Lane` có bỏ qua diện tích phần xe đỗ không?
3. Khi phần xe chạy không có vạch chia làn, thuộc tính `type` của `Lane` chọn **`Làn thông thường`** hay **`Làn đường khu vực không dây`**?

![Ảnh dãy xe đỗ dọc lề đường phố châu Âu](../../assets/haiwai-v1.2/qa_13_parking_border_paris.png)

**Trả lời:**
1. **Khi nào vẽ `Border` dọc dãy xe đỗ:**
   - **Chỉ vẽ `Border` khi trên BEV/mặt đường có vạch sơn dọc thực tế** (ví dụ nét đứt trắng giới hạn dãy ô đỗ, nối liền qua khoảng hở ngắn `H < 10 m` giữa các ô — `Mục 3.4 (1)` và `3.7`).
   - **Nếu không có vạch sơn dọc** (chỉ có mép xe đỗ hoặc khe đá lát) → **tuyệt đối không vẽ `Border` ảo** (`Mục 3.7`). *(Nếu là làn thường có vạch đứt chỗ đỗ mà phần lưu thông còn lại `< 3 m` thì cũng không vẽ vạch đứt biên chỗ đỗ — `Mục 3.4 (2)`.)*
2. **Vị trí vẽ `Lane` theo `V1.2` (`Mục 3.7`):**
   - **Đúng — KHÔNG tính diện tích phần xe đỗ**, áp dụng cho **cả trường hợp có vạch lẫn không có vạch** chỗ đỗ.
   - Đặt `Lane` ở **chính giữa phần mặt đường lưu thông còn lại** (tính từ `Border` chỗ đỗ — hoặc **mép hông/bánh xe ngoài cùng của dãy xe đỗ** nếu không có vạch — tới `Border` trung tâm / `Roadedge` đối diện); giữ `Lane` **thẳng đều theo cả dãy xe**, không lượn theo từng xe hay khoảng trống nhỏ.
   - Không vẽ `Lane` bên trong dãy xe đỗ; `Roadedge` vẫn bám bó vỉa thật phía trong dãy xe. Nếu hết hẳn dãy đỗ mà tổng lòng đường `≥ 6 m`, tạo topo `1 → nhiều` chia đều `~3 m`/làn ngay tại điểm hết chỗ đỗ.
3. **Cách chọn thuộc tính `type` của `Lane` (tránh nhầm do lỗi dịch trên tool):**
   - **KHÔNG chọn `Làn đường khu vực không dây`** (`无线区域车道`): loại này **chỉ** dùng cho các đoạn nối giao cắt trong kịch bản **`N biến M`** ($N, M \ge 2$) ở `Mục 3.1.4 (10)`.
   - Bấm **`M`** đo bề rộng **phần lưu thông còn lại $W$** (đã trừ phần xe đỗ):
     - **`2.5 m ≤ W ≤ 3.5 m`:** chọn **`Làn thông thường`** (`普通车道`).
     - **`W > 3.5 m`** (đoạn không có vạch chia làn): chọn **`Làn siêu rộng không vạch / không dây (nước ngoài)`** (`海外无线超宽车道` — chú ý chọn đúng dòng có chữ **"siêu rộng"** và **"nước ngoài"**). Nếu $W \ge 6\text{ m}$ thì chia đều nhiều đường `~3 m`/làn cùng loại này.

---

## 14. `Roadedge` tạo thành cung tròn tại góc ngã rẽ hoặc mũi đảo phân cách: khi nào nối liền, khi nào ngắt hở?

**Hỏi:** Đối với lề đường tạo bởi 2 `Roadedge` thành cung tròn (góc ngã rẽ hoặc mũi chữ U đầu dải phân cách): khi nào vẽ nối liền / snap, khi nào phải ngắt đôi không snap (và nhận biết theo đầu–đuôi dây thế nào)?

![Ảnh Roadedge tại mũi chữ U đảo phân cách giữa hai làn cùng chiều](../../assets/haiwai-v1.2/qa_14_roadedge_island_unose.jpg)

**Trả lời:**
- Quy chuẩn không xét theo hình dạng "có phải cung tròn hay không", mà xét theo **chiều hướng điểm của hai đoạn `Roadedge` khi gặp nhau** (`Mục 3.1.6 (2, 10, 11)` — thứ tự điểm của `Roadedge` bắt buộc khớp với **hướng xe chạy** của làn cùng phía):

| Kiểu 2 đầu dây gặp nhau | Ý nghĩa | Cách xử lý |
| :--- | :--- | :--- |
| **Điểm cuối dây A gặp điểm đầu dây B** *(đầu nối đuôi — cùng chiều dọc cung, ví dụ góc rẽ phải thuận dòng)* | **Cùng chiều** | Vẽ thành **1 đường liền** chạy qua cả cung (nếu tách 2 đoạn do đổi `type` `Flat_curb` ↔ `Height-varying curb` thì **snap chung 1 điểm**) |
| **Điểm cuối gặp điểm cuối** *(đuôi gặp đuôi)* hoặc **điểm đầu gặp điểm đầu** *(đầu gặp đầu)* | **Ngược chiều** | Vẫn vẽ ôm đủ hết cung chữ U (`3.1.6 (2)`), nhưng bắt buộc **ngắt đôi** tại chính giữa cung hoặc tại góc kẹp lớn nhất, **khe hở ngắt `≤ 40 cm`** và **KHÔNG snap** (`3.1.6 (10)`) |

- **Ví dụ thực tế tại mũi đảo phân cách trong ảnh:** Dù hai luồng xe hai bên đảo đều chạy hướng lên (`↑`), theo quy tắc cùng chiều làn (`3.1.6 (11)`), cả 2 dây `Roadedge` hai bên mép đảo đều đi từ dưới lên rồi uốn vào nhau tại đỉnh chữ U (`→` gặp `←`). Tại đỉnh mũi đảo là **điểm cuối gặp điểm cuối (đuôi gặp đuôi)** → phải **ngắt đôi, để hở `≤ 40 cm`, không bật `F3` snap**.

---

## 15. `Lane` xe buýt có `Border` nét đứt thu hẹp trước `Stopline`: để cụt, kéo tới vạch dừng hay cắt qua `Border` nhập topo?

**Hỏi:** Đường vàng là `Lane` xe buýt (`Làn dành riêng cho xe buýt + Vịnh xe buýt`), bên trái có `Border` trắng nét đứt đang thu hẹp dần về sát `Roadedge` trước `Stopline` (phía trước chỉ còn 1 làn thường dây xanh lá):
1. Dây `Lane` vàng chỉ vẽ dừng lại ở đầu mũi tên đỏ, kéo thẳng riêng tới `Stopline`, hay nhập vào dây xanh?
2. Khi kéo nhập sang dây xanh, dây vàng có được phép cắt ngang qua `Border` nét đứt không?
3. Tại điểm nhập vào dây xanh, có cần ngắt tách dây xanh ra trước khi snap không?
4. Thuộc tính của các đoạn dây sau khi cắt và snap có thay đổi không?

![Ảnh Lane xe buýt thu hẹp dần trước Stopline](../../assets/haiwai-v1.2/qa_15_bus_lane_merge_topo.jpg)

**Trả lời:**
1. **Phải kéo chéo nhập topo (`2 → 1`) vào dây `Lane` xanh lá trước `Stopline`** — **không** để cụt giữa đường và cũng **không** kéo thẳng riêng dây vàng lên tới `Stopline`:
   - Tại `Stopline` chỉ còn 1 làn (`Mục 3.1.4 (3, 6)` cấm giữ `2` `Lane` cho 1 làn hoặc vẽ vào phần thu hẹp `< 2.5 m`).
   - Giữa làn buýt và làn thường ngăn bởi **vạch nét đứt** và cho phép tạo topo (`Mục 3.1.4 (7)` chỉ cấm nối `Làn khẩn cấp` và cấm nối cơ giới với phi cơ giới; tương đồng `Mục 3.3 (1)`).
2. **Được phép cắt băng ngang qua `Border` trắng nét đứt:**
   - Đây là giao cắt chuyển làn hợp lệ qua nét đứt (`Mục 3.3 (1, 3a)`, `3.11.2 (1a)`).
   - Khi vẽ cắt qua, **giữ TẮT `F3`** để đầu/điểm dây vàng **không** hút dính vào `Border`, và **không** ngắt `Border`. Nếu bảng `Warning Tool` báo giao cắt `Lane – Border` tại đây, kiểm tra đúng là cắt nét đứt hợp lệ rồi bấm **`Ignore`** (`SOP Mục 2.3.1`).
3. **Bắt buộc dùng phím `Y` tách đôi dây `Lane` xanh tại điểm nhập, rồi mới snap (`Mục 3.1.4 (5)`, `SOP Mục 3.6.3`):**
   - Không được để dây xanh chạy liền thẳng qua điểm nhập vì topo chỉ nối được tại **đầu mút với đầu mút**.
   - **Thao tác chuẩn:** Chọn dây xanh → bấm **`Y`** cắt ngang tại điểm nhập (khoảng giữa hình, đảm bảo góc kẹp nhập `< 45°` và chiều dài đoạn nhập `< 90 m`) → bật tạm **`F3`** kéo đầu cuối dây vàng hút chung điểm với điểm nối giữa 2 đoạn dây xanh (thành **3 đầu dây chung đúng 1 tọa độ điểm**: `xanh dưới` + `vàng` → `xanh trên`) → tắt **`F3`**.
4. **Thuộc tính giữ nguyên hoàn toàn, không đổi dây nào:**
   - **2 đoạn dây xanh** (trước và sau điểm cắt `Y`): giữ nguyên **`Một chiều` – `Làn thông thường`**.
   - **Toàn bộ dây vàng** (kể cả phần kéo chéo sang đến tận điểm snap): giữ nguyên **`Một chiều` – `Làn dành riêng cho xe buýt + Vịnh xe buýt`**.

---

## 16. Cụm khu chờ xe đạp trên làn ô tô, làn xe đạp tách riêng có 2 vạch dừng và dải caro băng qua giao lộ xử lý thế nào?

**Hỏi:** Tại nút giao có dải bê tông + 2 cột chắn tách riêng làn xe đạp 2 chiều bên phải khỏi 3 làn ô tô bên trái:
- Bên 3 làn ô tô có vạch dừng → dải ô chờ có 2 ký hiệu xe đạp → vạch `Zebra`.
- Bên làn xe đạp tách riêng có 2 vạch dừng liên tiếp + 2 ký hiệu xe đạp trước `Zebra`.
- Ngay sau `Zebra`, xuyên qua miệng ngã rẽ bên phải có một dải ô vuông trắng–đen dạng bàn cờ (**dải caro / `damier`**) nối tiếp làn xe đạp.

Đoạn này xử lý từng phần tử thế nào?

![Ảnh camera góc nhìn làn xe đạp tách riêng có 2 vạch dừng và zebra](../../assets/haiwai-v1.2/qa_16_bike_track_camera.jpg) ![Ảnh BEV toàn cảnh khu chờ xe đạp, làn xe đạp tách riêng và dải caro](../../assets/haiwai-v1.2/qa_16_bike_track_bev_checkerboard.jpg)

![Sơ đồ BEV quy chuẩn gán nhãn khu chờ xe đạp, làn xe đạp tách riêng và dải caro](../../assets/diagrams-vi/qa-bike-track-zebra-checkerboard.svg)

**Trả lời:**
1. **Vạch dừng (`Stopline`) — chỉ gán cho 3 làn ô tô, bỏ 2 vạch dừng bên làn xe đạp:**
   - Theo **Mục `3.1.7 (5)`**, chỉ gán `Stopline` cho **vạch dừng xe cơ giới**; **không** gán `Stopline` cho vạch dừng xe phi cơ giới.
   - Kéo `Stopline` ngang qua 3 làn ô tô và **dừng lại tại mép trái dải bê tông**, tuyệt đối **không** kéo sang làn xe đạp tách riêng và **bỏ không vẽ `Stopline`** ở cả 2 vạch dừng bên trong làn xe đạp *(chọn `Vạch dừng nước ngoài` `海外停止线` nếu vạch bên ô tô là nét đứt, hoặc `Vạch dừng` `停止线` nếu là nét liền)*.
2. **Khu chờ xe phi cơ giới (`sas vélo`) & Biển/ký hiệu xe đạp (`Roadmarker`):**
   - **Bên 3 làn ô tô:** Gán 1 đa giác **`Khu chờ xe phi cơ giới`** (`非机动车等待区`) cho dải ô nằm giữa `Stopline` ô tô và `Zebra` *(và gán khung chữ nhật `Biển/ký hiệu xe đạp` nếu QA yêu cầu)*. `Lane` ô tô dừng tại `Stopline`; không vẽ `Border` bên trong khu chờ.
   - **Bên làn xe đạp tách riêng:** Gán 2 khung chữ nhật **`Biển/ký hiệu xe đạp`** (`自行车标志`, `Mục 3.1.8 (2)`) đúng hướng làn của hình vẽ; **không** gán `Khu chờ xe phi cơ giới` vì cả dải này là làn xe đạp riêng biệt.
3. **Vạch qua đường (`Zebra`) & `Mặt nút giao` (`Roadmarker`):**
   - **`Zebra`:** Vẽ đa giác **ngược chiều kim đồng hồ** bao trọn vệt sọc trắng nằm trong `Goodpolygon`, đảm bảo cạnh `0 → 1` **song song với hướng lưu thông của làn đường** (`Mục 3.1.8 (4)`).
   - **`Mặt nút giao`:** Cạnh đi vào đặt sát khít ngay sau `Stopline` ô tô *(không bao gồm `Stopline`)*, trùm lên cả `Khu chờ xe phi cơ giới`, `Zebra`, lòng nút giao và dải caro (`SOP Mục 3.9.2`).
4. **`Lane`, `Border`, `Roadedge` ở đoạn dải bê tông & làn xe đạp tách riêng:**
   - **`Lane` (`Làn xe phi cơ giới`):** Được miễn ngưỡng bề rộng `≥ 2.5 m` (`Mục 3.1.4 (3)`). Vẽ `2` dây `Một chiều` cho 2 chiều xe đạp ngược nhau (mép sát dải bê tông đi ngược lại `↓`, mép sát hàng rào đi lên `↑` tới `Zebra`); tuyệt đối không nối topo với `Lane` ô tô (`Mục 3.1.4 (7)`).
   - **`Border`:** Vạch nét đứt trắng ở giữa dải xe đạp gán `Hai chiều` – `Nét đứt` – `Trắng` – `Nét mảnh`.
   - **`Roadedge` (`Height-varying curb`):** Dải bê tông + 2 cột chắn ở mũi trên vẽ thành **1 đường `Roadedge` chữ U liền nét** (đi lên `↑` bên mép ô tô → ôm cong mũi chữ U → đi xuống `↓` bên mép làn xe đạp), đúng quy tắc đầu nối đuôi cùng chiều (`Mục 3.1.6 (2, 11)`).
5. **Dải caro bàn cờ (`damier`) băng qua miệng ngã rẽ:**
   - **KHÔNG gán `Roadmarker`:** V1.2 không có loại cho vạch caro này — không gán nhầm thành `Zebra`, `Khu cấm dừng đỗ` hay `Gờ giảm tốc`.
   - **KHÔNG gán `Lane` xuyên qua dải caro:** Làn phi cơ giới đi ngang trong nút giao không vẽ tâm làn (`Mục 3.1.4 (12, 16)`).
   - **Biên `Border` dọc 2 mép caro:** Theo `Mục 3.1.5 (18)`, biên làn phi cơ giới đi ngang dùng **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** (`非机动车引导线-虚线`). Do spec chưa có ảnh mẫu riêng cho kiểu ô bàn cờ đặc của Pháp, cần chốt thống nhất với QA/leader là vẽ 2 dây dẫn hướng nét đứt dọc 2 mép caro hay bỏ qua không vẽ `Border` cho dải caro.

