# Hỏi – Đáp thực hành Quy chuẩn Gán nhãn Nước ngoài V1.2 (Q&A)

> **Tài liệu quy chuẩn chính:** [`../haiwai-v1.6/changes.md`](../haiwai-v1.6/changes.md) (Delta `V1.6` hiện hành) + [`../haiwai-v1.5/changes.md`](../haiwai-v1.5/changes.md) + bản nền [`../haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md) *(bản lịch sử V1.2: [`full-spec.md`](full-spec.md))*.
> **Thuật ngữ bổ trợ:** [`guides/thuat-ngu/README.md`](../../guides/thuat-ngu/README.md).

## Mục lục tra cứu nhanh

| STT | Chủ đề / Từ khóa | Mục liên quan trong spec |
| :---: | :--- | :--- |
| 1 | [Khoảng hở hốc vỉa hè lát đá có hàng rào sắt: có đánh `Roadedge` không, để `type` gì?](#1-khoảng-hở-hốc-vỉa-hè-lát-đá-có-hàng-rào-sắt-có-đánh-roadedge-không-để-type-gì) | `2.3`, `3.1.6 (7, 9)` |
| 2 | [`Lane` trên đường có chỗ đỗ xe (V1.2): tính từ khu đỗ xe hay bỏ qua khu đỗ xe?](#2-lane-trên-đường-có-chỗ-đỗ-xe-v12-tính-từ-khu-đỗ-xe-hay-bỏ-qua-khu-đỗ-xe) | `3.7 (V1.2)`, `3.4`, `4` |
| 3 | [`Border` bên phải xe Ego khi không có vạch kẻ & cách căn `Lane` theo bánh xe đỗ](#3-border-bên-phải-xe-ego-khi-không-có-vạch-kẻ--cách-căn-lane-theo-bánh-xe-đỗ) | `3.7`, `3.4` |
| 4 | [Cầu nối `1 tách nhiều` có phải topo không? Tài liệu quy định cách vẽ topo thế nào?](#4-cầu-nối-1-tách-nhiều-có-phải-topo-không-tài-liệu-quy-định-cách-vẽ-topo-thế-nào) | `3.1.4 (5, 7, 8, 14, 15)`, `3.7` |
| 5 | [Hết đoạn đỗ xe đến `Stopline` → vạch dừng xe phi cơ giới → ngã 4: sau `Stopline` có vẽ tiếp `Lane` không?](#5-hết-đoạn-đỗ-xe-đến-stopline--vạch-dừng-xe-phi-cơ-giới--ngã-4-sau-stopline-có-vẽ-tiếp-lane-không) | `3.1.7 (5)`, `3.1.4 (11)`, `3.1.8 (6.2)`, `3.8`, `3.13` |
| 6 | [Các đường khác thuộc tính: khi nào nối liền (`snap`), khi nào để hở / cách đoạn (`≤ 40 cm`)?](#6-các-đường-khác-thuộc-tính-khi-nào-nối-liền-snap-khi-nào-để-hở--cách-đoạn--40-cm) | `3.1.4 (5, 7)`, `3.1.5 (4, 8, 9)`, `3.1.6 (10)`, `3.5`, `3.10.1 (5)` |
| 7 | [Phân biệt nối dây bằng `F3` và hợp dây bằng `U`: những trường hợp nào cần bật `F3`?](#7-phân-biệt-nối-dây-bằng-f3-và-hợp-dây-bằng-u-những-trường-hợp-nào-cần-bật-f3) | `SOP 2.2, 3.4.3.4, 3.6.3`, `3.1.4`, `3.1.5`, `3.1.6` |
| 8 | [Hai `Border` trắng cùng chiều có vệt sơn nối cong ở đầu: có nối với nhau không?](#8-hai-border-trắng-cùng-chiều-có-vệt-sơn-nối-cong-ở-đầu-có-nối-với-nhau-không) | `3.1.5 (9, 10)` |
| 9 | [Ô vạch vàng có dấu `X` vàng bên trong (vẫn có xe đỗ): là cấm đỗ hay cấm dừng?](#9-ô-vạch-vàng-có-dấu-x-vàng-bên-trong-vẫn-có-xe-đỗ-là-cấm-đỗ-hay-cấm-dừng) | `2.5.2`, `3.1.8 (5)`, `3.1.5 (15, 16)` |
| 10 | [Trước mặt xe Ego có 2 vạch dừng (nét liền rồi đến nét đứt) thì xử lý thế nào?](#10-trước-mặt-xe-ego-có-2-vạch-dừng-nét-liền-rồi-đến-nét-đứt-thì-xử-lý-thế-nào) | `2.4.2`, `3.1.7 (1, 4, 5)`, `SOP 3.9.1` |
| 11 | [Bên trong giao lộ (nút giao) thì đối tượng nào được vẽ, đối tượng nào không?](#11-bên-trong-giao-lộ-nút-giao-thì-đối-tượng-nào-được-vẽ-đối-tượng-nào-không) | `3.1.4 (11, 12, 16)`, `3.1.6 (10)`, `3.1.8 (6)`, `3.8`, `3.10.4`, `3.13` |
| 12 | [Cụm vạch dừng, ký hiệu xe đạp rồi đến vạch ngựa vằn (không có vạch dừng thứ 2): có vẽ khu chờ xe phi cơ giới không?](#12-cụm-vạch-dừng-ký-hiệu-xe-đạp-rồi-đến-vạch-ngựa-vằn-không-có-vạch-dừng-thứ-2-có-vẽ-khu-chờ-xe-phi-cơ-giới-không) | `3.1.7 (5)`, `SOP 3.9.2`, `Xác nhận QA/QC` |
| 13 | [Đường có dãy xe đỗ ven lề: khi nào vẽ `Border`, cách đặt `Lane` và chọn thuộc tính `Lane` nào?](#13-đường-có-dãy-xe-đỗ-ven-lề-khi-nào-vẽ-border-cách-đặt-lane-và-chọn-thuộc-tính-lane-nào) | `2.1.2`, `3.1.4 (10)`, `3.4`, `3.7 (V1.5)` |
| 14 | [`Roadedge` tạo thành cung tròn tại góc ngã rẽ hoặc mũi đảo phân cách: khi nào nối liền, khi nào ngắt hở?](#14-roadedge-tạo-thành-cung-tròn-tại-góc-ngã-rẽ-hoặc-mũi-đảo-phân-cách-khi-nào-nối-liền-khi-nào-ngắt-hở) | `3.1.6 (2, 10, 11)` |
| 15 | [`Lane` xe buýt có `Border` nét đứt thu hẹp trước `Stopline`: để cụt, kéo tới vạch dừng hay cắt qua `Border` nhập topo?](#15-lane-xe-buýt-có-border-nét-đứt-thu-hẹp-trước-stopline-để-cụt-kéo-tới-vạch-dừng-hay-cắt-qua-border-nhập-topo) | `3.1.4 (3, 5, 6, 7, 14)`, `3.3 (1, 3a)`, `3.11.2 (1a)`, `SOP 2.3.1, 3.6.3` |
| 16 | [Cụm khu chờ xe đạp trên làn ô tô, làn xe đạp tách riêng có 2 vạch dừng và dải caro băng qua giao lộ xử lý thế nào?](#16-cụm-khu-chờ-xe-đạp-trên-làn-ô-tô-làn-xe-đạp-tách-riêng-có-2-vạch-dừng-và-dải-caro-băng-qua-giao-lộ-xử-lý-thế-nào) | `3.1.4 (12, 16)`, `3.1.5 (18)`, `3.1.6 (2, 11)`, `3.1.7 (1, 3, 5)`, `3.1.8 (2, 3, 6)`, `SOP 3.9.2`, `Case V1.5` |
| 17 | [Quy tắc có vẽ và không vẽ các ký hiệu trong làn xe phi cơ giới và khu chờ xe phi cơ giới (Cập nhật 2026-12-14)](#17-quy-tắc-có-vẽ-và-không-vẽ-các-ký-hiệu-trong-làn-xe-phi-cơ-giới-và-khu-chờ-xe-phi-cơ-giới-cập-nhật-2026-12-14) | `2.1–2.5`, `3.1.4–3.1.8`, `Cập nhật 2026-12-14` |
| 18 | [Ký hiệu 2 dấu mũi tên chevron trỏ tới hình xe đạp ở giao lộ là gì và gán thế nào?](#18-ký-hiệu-2-dấu-mũi-tên-chevron-trỏ-tới-hình-xe-đạp-ở-giao-lộ-là-gì-và-gán-thế-nào) | `2.5.2`, `3.1.8 (2)`, `Cập nhật 2026-12-14` |
| 19 | [Làn xe phi cơ giới tách cứng ngoài dải bê tông có mặt sau bị khuất: có vẽ Roadedge ngoài cùng, mặt sau, Border và Lane không?](#19-làn-xe-phi-cơ-giới-tách-cứng-ngoài-dải-bê-tông-có-mặt-sau-bị-khuất-có-vẽ-roadedge-ngoài-cùng-mặt-sau-border-và-lane-không) | `3.1.1 (2)`, `3.1.2 (2)`, `3.1.4 (3, 7)`, `3.1.6 (2, 7, 8, 10)` |
| 20 | [Hàng ô vuông trắng sau Zebra ở nhánh 1 chiều gầm cầu vượt đi ra đường chính 2 làn cùng chiều là vạch gì và có phải Mặt nút giao chữ T không?](#20-hàng-ô-vuông-trắng-sau-zebra-ở-nhánh-1-chiều-gầm-cầu-vượt-đi-ra-đường-chính-2-làn-cùng-chiều-là-vạch-gì-và-có-phải-mặt-nút-giao-chữ-t-không) | `2.4.2`, `2.5.2`, `3.1.5 (18)`, `3.1.8 (6.2)`, `3.13 (V1.4 / V1.6)` |
| 21 | [Cụm Zebra và vạch dừng kéo dài sang cả làn xe đạp bên phải với Khu chờ xe phi cơ giới nằm giữa Zebra và Stopline vẽ thế nào?](#21-cụm-zebra-và-vạch-dừng-kéo-dài-sang-cả-làn-xe-đạp-bên-phải-với-khu-chờ-xe-phi-cơ-giới-nằm-giữa-zebra-và-stopline-vẽ-thế-nào) | `2.4.2`, `3.1.4 (11)`, `3.1.7 (1, 3, 5)`, `3.1.8 (3, 6.2)`, `Case V1.5` |

---

## 1. Khoảng hở hốc vỉa hè lát đá có hàng rào sắt: có đánh `Roadedge` không, để `type` gì?

**Hỏi:** Phần khoảng hở giữa đoạn `30124-Roadedge - Flat_curb` và `30125-Roadedge - Height-varying curb` (có hốc lát đá lùi vào và hàng rào sắt phía sau) có đánh `Roadedge` không, để `type` gì?

![Ảnh tình huống khoảng hở Roadedge tại hốc vỉa hè](..\..\assets\diagrams-vi/roadedge-snap-vs-40cm-gap.svg)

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
- Theo Mục `3.7` (**đã cập nhật theo `V1.5` `2026-12-16`** — xem [`../haiwai-v1.5/changes.md`](../haiwai-v1.5/changes.md)):
  - **Tổng bề rộng phía có chỗ đỗ (gồm cả chỗ đỗ) `< 6 m`:** Vẽ `1` đường `Lane` chính giữa **phần không tính chỗ đỗ xe** và gán `type =` **`Làn thường`** (`普通车道`). *(Quy tắc cũ `V1.2–V1.4` gán `Làn siêu rộng không vạch` khi phần còn lại `> 3.5 m` đã bị thay thế ở `V1.5`.)*
  - **Tổng bề rộng (gồm cả chỗ đỗ) `≥ 6 m`:**
    - Đoạn **có chỗ đỗ xe**: vẫn đặt `Lane` chính giữa phần không tính chỗ đỗ và gán **`Làn siêu rộng không vạch nước ngoài`** (`海外无线超宽车道`).
    - Đoạn **hết chỗ đỗ xe** (nếu chỗ đỗ không kéo dài suốt tuyến): tại vị trí chỗ đỗ kết thúc, vẽ kết nối **`1 tách nhiều`** để chia đều lại toàn bộ bề rộng theo chuẩn `3 m`/làn (đoạn nối trong vùng không vạch cũng gán `Làn khu vực không vạch` theo `V1.5 Mục 3.1.4 (10)`).
- Đối chiếu Mục `3.4` và Mục `4`:
  - Có bồn hoa cách ly cứng + xe đỗ nhưng chỉ còn duy nhất `1` làn xe chạy → bỏ qua chỗ đỗ xe, vẽ `Lane` vào giữa làn lưu thông còn lại như làn thường.
  - Dãy ô đỗ xe ven lề rộng `< 3 m` → không gộp vào làn xe chạy thành làn siêu rộng.

![Ảnh minh họa vị trí Lane giữa vạch làn và ranh giới chỗ đỗ xe](../../assets/diagrams-vi/lane-parking-split-ge6m.svg)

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
  2. **Mặt nút giao & điểm dừng `Lane` (Mục `3.1.4 (11)`, `3.1.8 (6.2)`, `3.13`):** Cạnh đi vào của **Mặt nút giao** (`路口面`) song song và sát khít ngay sau `Stopline` xe cơ giới (không bao gồm `Stopline`). Do đó `Lane` đi vào nút giao kết thúc tại `Stopline` xe cơ giới, chỉ vẽ tiếp `Lane` mới ở **bên kia ngã 4** (chiều thoát ra từ cạnh đối diện của Mặt nút giao).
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

![Ảnh hai Border trắng cùng chiều có đoạn sơn cong ở đầu](..\..\assets\diagrams-vi/border-split-gap-and-4line-uturn.svg)

**Trả lời:**
- **Không nối và không vẽ đoạn cung cong.** Mỗi `Border` trắng vẽ dừng lại tại tiếp điểm (nơi vệt sơn bắt đầu uốn cong), giữ hai đầu mút để hở và **không** bật `F3` để snap hai dây vào nhau.
- **Căn cứ quy chuẩn (`full-spec.md`):**
  1. **Mục `3.1.5 (10)` (bỏ qua cung chữ U):** Mặc dù ví dụ gốc minh họa cho cụm 4 vạch ngược chiều, nguyên tắc chung là không thể hiện phần cung cong nối ngang qua làn; hai vạch dừng ở tiếp điểm bắt đầu cung, và nếu có vạch bên trong bị cắt ngang thì ngắt ở cùng mặt cắt ngang với hai đầu mút đó.
  2. **Mục `3.1.5 (9)`:** Quy tắc snap chung điểm chỉ áp dụng cho giao cắt tách/nhập `1 ↔ nhiều` (3 đường chung 1 điểm); hai `Border` song song cùng chiều không tạo quan hệ tách/nhập với nhau.
- *Lưu ý thực hành:* Luôn kiểm tra lại trên BEV; nếu gặp biến thể cục bộ khác biệt trên mặt đường, xác nhận thêm với QA/leader để thống nhất.

---

## 9. Ô vạch vàng có dấu `X` vàng bên trong (vẫn có xe đỗ): là cấm đỗ hay cấm dừng?

**Hỏi:** Đoạn ven lề kẻ ô viền vàng có dấu `X` vàng bên trong (thực tế vẫn thấy xe ô tô đỗ đè lên) thì gán là khu vực cấm đỗ hay cấm dừng?

![Ảnh ô vạch vàng có dấu X vàng bên trong](..\..\assets\diagrams-vi/rm-surface-polygons.svg)

**Trả lời:**
- **Không cần phân biệt cấm đỗ hay cấm dừng khi gán nhãn** — gán thành `Roadmarker` loại **`Khu vực cấm dừng đỗ`** (`禁停区`, mã `20` theo `300-10`).
- **Phân biệt 2 loại trong spec (`Mục 2.5.2`):**
  - **`Khu vực cấm dừng đỗ` (`禁停区`):** Vạch lưới mắt võng vàng — ô viền vàng có dấu `X` vàng bên trong là dạng thu gọn của lưới mắt võng, dùng loại này *(không chọn `Khu vực cấm dừng đỗ nước ngoài` `海外禁停区`, vốn dành cho vạch zíc-zắc ven lề)*.
- **Quy tắc vẽ & ảnh hưởng của xe đỗ:**
  1. Việc có xe đỗ đè lên không làm thay đổi nhãn — luôn gán theo vạch sơn thực tế trên mặt đường.
  2. Dùng **đa giác (`Polygon`)** vẽ theo **chiều ngược kim đồng hồ** bám **viền ngoài ô vàng**, bắt đầu từ **góc trên bên trái theo hướng lưu thông thực tế của đường** *(cập nhật **`V1.4` Mục `3.1.8 (5)`**; bản `V1.2` trước đây ghi theo hướng quỹ đạo)*, không vẽ riêng dấu `X` bên trong, và kiểm tra cao độ trên ảnh 2D.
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
| **`Lane`** | • Kéo tới sát vị trí nút giao (`Stopline` / cạnh Mặt nút giao) ngay cả khi đoạn trước/sau thiếu vạch (`3.1.4 (11)`)<br>• Chiều đi ra nút giao kéo dài **tề biên** với mép `Mặt nút giao` (`V1.4` `3.1.4 (11.3)`)<br>• **`Mặt nút giao chữ T` (`V1.4` `3.13`):** vẽ `Lane` bình thường không ngắt nếu đủ 2 biên trái/phải<br>• **Khu chờ ô tô (`3.8`, `3.13`):** `Lane` đi xuyên qua ngựa vằn và dừng tại `Stopline` của khu chờ ô tô | • `Lane` chiều đi vào **dừng ngay tại `Stopline` xe cơ giới**, không vẽ xuyên qua ngã tư<br>• Bên trong **`Mặt nút giao thường` (`V1.4` `3.13`)**: **KHÔNG vẽ bất kỳ `Lane` nào khác** ngoài `Làn khu chờ`<br>• Không vẽ `Lane` **bên trong vạch dẫn hướng nút giao** hay vạch dẫn hướng xe phi cơ giới (`3.1.4 (12, 16)`) |
| **`Border`** | Chỉ vẽ khi **có vạch sơn thực tế**:<br>• **`Mặt nút giao chữ T` (`V1.4` `3.13`):** liên tục thực tế thì **không ngắt** (`Nét liền` / `Nét đứt`)<br>• **`Mặt nút giao thường` (`V1.4` `3.13`):** `Vạch dẫn hướng nút giao`, `Vạch khu chờ tại nút giao`, `Vạch dẫn hướng xe phi cơ giới` nét đứt / nét liền (`3.1.5 (18)`) | • Không tự suy đoán bù `Border` ảo khi không có sơn<br>• Không vẽ `Border` **ở giữa hai vạch dừng** trong kịch bản vạch dừng kép (`3.1.7 (5)`) |
| **`Roadedge`** | **Mọi góc ngã rẽ đều phải vẽ**, không phân biệt hình thái ngã rẽ, cấp đường hay có vạch dừng/ngựa vằn hay không (`3.1.6 (10)`) | *(Nếu 2 mép đường lân cận ngược chiều nhau thì ngắt đôi, hở `≤ 40 cm` — không phải bỏ không vẽ)* |
| **`Stopline`** | Chỉ vẽ **vạch dừng xe cơ giới**; nếu có nhiều vạch song song vẽ vạch đầu tiên gần Ego nhất (`SOP 3.9.1`) | Không vẽ `Stopline` cho vạch dừng xe phi cơ giới hay xe cỡ lớn trong kịch bản vạch dừng kép (`3.1.7 (5)`) |
| **`Roadmarker`** | • **Mặt nút giao** (đa giác ngược kim đồng hồ; cạnh vào sát khít ngay sau `Stopline`, không gồm `Stopline`; vẽ vòng tránh mảng xám lớn thiếu point cloud — `3.1.8 (6)`)<br>• Ngựa vằn, mũi tên, khu chờ xe phi cơ giới, khu cấm dừng đỗ | **Không vẽ Mặt nút giao** khi:<br>• Nút giao **không thể rẽ trái/phải**, kể cả khi có đèn và ngựa vằn (`3.13 (2)`)<br>• Chỗ mở dải phân cách hoặc ngã rẽ nhỏ mà Ego chỉ đi thẳng, nhánh thiếu point cloud (`3.10.4 (2)` — `Lane` đường chính không ngắt)<br>• Lối vào khu dân cư/khuôn viên xác định không phải nút giao chữ T (`Mục 4`) |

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
  5. **`Biển/ký hiệu xe đạp`** *(cập nhật `2026-12-14`)*: **KHÔNG vẽ** khung `Biển/ký hiệu xe đạp` nằm bên trong vùng `Khu chờ xe phi cơ giới` — chỉ vẽ đa giác `Khu chờ xe phi cơ giới`.

---

## 13. Đường có dãy xe đỗ ven lề: khi nào vẽ `Border`, cách đặt `Lane` và chọn thuộc tính `Lane` nào?

**Hỏi:** Trên đường phố châu Âu có dãy xe đỗ song song ven lề (cả trường hợp có vạch sơn dọc mờ và trường hợp không có vạch sơn phân tách chỗ đỗ):
1. Khi nào cần vẽ `Border` dọc theo dãy xe đỗ?
2. Theo bản cập nhật mới `V1.2`, vị trí `Lane` có bỏ qua diện tích phần xe đỗ không?
3. Khi phần xe chạy không có vạch chia làn, thuộc tính `type` của `Lane` chọn **`Làn thông thường`** hay **`Làn đường khu vực không dây`**?

![Ảnh dãy xe đỗ dọc lề đường phố châu Âu](../../assets/diagrams-vi/spec-qa-paris-parking-border.svg)

**Trả lời:**
1. **Khi nào vẽ `Border` dọc dãy xe đỗ:**
   - **Chỉ vẽ `Border` khi trên BEV/mặt đường có vạch sơn dọc thực tế** (ví dụ nét đứt trắng giới hạn dãy ô đỗ, nối liền qua khoảng hở ngắn `H < 10 m` giữa các ô — `Mục 3.4 (1)` và `3.7`).
   - **Nếu không có vạch sơn dọc** (chỉ có mép xe đỗ hoặc khe đá lát) → **tuyệt đối không vẽ `Border` ảo** (`Mục 3.7`). *(Nếu là làn thường có vạch đứt chỗ đỗ mà phần lưu thông còn lại `< 3 m` thì cũng không vẽ vạch đứt biên chỗ đỗ — `Mục 3.4 (2)`.)*
2. **Vị trí vẽ `Lane` theo `V1.2` (`Mục 3.7`):**
   - **Đúng — KHÔNG tính diện tích phần xe đỗ**, áp dụng cho **cả trường hợp có vạch lẫn không có vạch** chỗ đỗ.
   - Đặt `Lane` ở **chính giữa phần mặt đường lưu thông còn lại** (tính từ `Border` chỗ đỗ — hoặc **mép hông/bánh xe ngoài cùng của dãy xe đỗ** nếu không có vạch — tới `Border` trung tâm / `Roadedge` đối diện); giữ `Lane` **thẳng đều theo cả dãy xe**, không lượn theo từng xe hay khoảng trống nhỏ.
   - Không vẽ `Lane` bên trong dãy xe đỗ; `Roadedge` vẫn bám bó vỉa thật phía trong dãy xe. Nếu hết hẳn dãy đỗ mà tổng lòng đường `≥ 6 m`, tạo topo `1 → nhiều` chia đều `~3 m`/làn ngay tại điểm hết chỗ đỗ.
3. **Cách chọn thuộc tính `type` của `Lane` (cập nhật `V1.5` — tránh nhầm do lỗi dịch trên tool):**
   - **`Làn đường khu vực không dây` / `Làn khu vực không vạch`** (`无线区域车道`): theo **`V1.5 Mục 3.1.4 (10)`**, dùng cho các đoạn nối nằm trong vùng không vạch của kịch bản **`N → M`**, **`1 → N` và `N → 1`** *(không dùng cho 1 làn đi thẳng có chỗ đỗ cố định)*.
   - Bấm **`M`** đo **tổng bề rộng phía có chỗ đỗ xe `W_total` (tính gộp cả bề rộng chỗ đỗ)** theo **`V1.5 Mục 3.7`** (xem [`../haiwai-v1.5/changes.md`](../haiwai-v1.5/changes.md)):
     - **`W_total < 6 m`:** chọn **`Làn thường`** (`普通车道`) — *đặt `Lane` ở chính giữa phần lưu thông không tính chỗ đỗ; quy tắc cũ `V1.2–V1.4` (`> 3.5 m`) đã bị bãi bỏ ở `V1.5`*.
     - **`W_total ≥ 6 m`** (không vạch chia làn): chọn **`Làn siêu rộng không vạch (nước ngoài)`** (`海外无线超宽车道`) — *đoạn có chỗ đỗ vẫn đặt `Lane` ở giữa phần không tính chỗ đỗ; khi hết chỗ đỗ tách topo `1 → N` chia đều `≥ 3 m`/làn*.
     - *(Lưu ý `Case V1.5`: nếu đường có chỗ đỗ **cả hai bên** khiến phần lưu thông còn lại ở giữa `< 2.5 m`, vd `~2.2 m`, nhưng thực tế xe vẫn đi được → vẽ `Border` biên chỗ đỗ hai bên và vẽ `Lane` theo chiều lưu thông thực tế.)*

---

## 14. `Roadedge` tạo thành cung tròn tại góc ngã rẽ hoặc mũi đảo phân cách: khi nào nối liền, khi nào ngắt hở?

**Hỏi:** Đối với lề đường tạo bởi 2 `Roadedge` thành cung tròn (góc ngã rẽ hoặc mũi chữ U đầu dải phân cách): khi nào vẽ nối liền / snap, khi nào phải ngắt đôi không snap (và nhận biết theo đầu–đuôi dây thế nào)?

![Ảnh Roadedge tại mũi chữ U đảo phân cách giữa hai làn cùng chiều](..\..\assets\diagrams-vi/spec-roadedge-island-direction.svg)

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

![Ảnh Lane xe buýt thu hẹp dần trước Stopline](..\..\assets\diagrams-vi/lane-bus-bay-nonmotor.svg)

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

![Ảnh camera góc nhìn làn xe đạp tách riêng có 2 vạch dừng và zebra](..\..\assets\diagrams-vi/qa-bike-track-zebra-checkerboard.svg) ![Ảnh BEV toàn cảnh khu chờ xe đạp, làn xe đạp tách riêng và dải caro](..\..\assets\diagrams-vi/qa-bike-track-zebra-checkerboard.svg)

![Sơ đồ BEV quy chuẩn gán nhãn khu chờ xe đạp, làn xe đạp tách riêng và dải caro](../../assets/diagrams-vi/qa-bike-track-zebra-checkerboard.svg)

**Trả lời:**
1. **Vạch dừng (`Stopline`) — chỉ gán cho 3 làn ô tô, bỏ 2 vạch dừng bên làn xe đạp tách riêng:**
   - Theo **Mục `3.1.7 (5)`**, trong **kịch bản vạch dừng kép (`双停止线`)** *(2 vạch dừng xếp trước–sau trên cùng nhóm làn)* chỉ gán `Stopline` cho **vạch dừng xe cơ giới** và **bỏ không gán vạch dừng xe phi cơ giới**.
   - Ở đây làn xe đạp tách riêng bằng dải bê tông cứng và có 2 vạch dừng riêng bên trong làn xe đạp → kéo `Stopline` ngang qua 3 làn ô tô và **dừng lại tại mép trái dải bê tông**, bỏ 2 vạch dừng bên trong làn xe đạp *(chọn `Vạch dừng nước ngoài` `海外停止线` nếu vạch bên ô tô là nét đứt, hoặc `Vạch dừng` `停止线` nếu là nét liền)*. *(Lưu ý: `3.1.7 (5)` không cấm kéo 1 vạch dừng đơn liền mạch sang làn xe đạp liền kề không có dải ngăn — xem Câu 21.)*
2. **Khu chờ xe phi cơ giới (`sas vélo`) & Biển/ký hiệu xe đạp (`Roadmarker`):**
   - **Bên 3 làn ô tô:** Gán 1 đa giác **`Khu chờ xe phi cơ giới`** (`非机动车等待区`) cho dải ô nằm giữa `Stopline` ô tô và `Zebra`; **KHÔNG vẽ khung `Biển/ký hiệu xe đạp` bên trong vùng chờ này** *(cập nhật `2026-12-14`)*. `Lane` ô tô dừng tại `Stopline`; không vẽ `Border` bên trong khu chờ.
   - **Bên làn xe đạp tách riêng:** Gán 2 khung chữ nhật **`Biển/ký hiệu xe đạp`** (`自行车标志`, `Mục 3.1.8 (2)`) đúng hướng làn của hình vẽ; **không** gán `Khu chờ xe phi cơ giới` vì cả dải này là làn xe đạp riêng biệt; đồng thời **KHÔNG cần vẽ** các ký hiệu hướng đi (mũi tên hướng) nằm bên trong làn xe phi cơ giới *(cập nhật `2026-12-14`)*.
3. **Vạch qua đường (`Zebra`) & `Mặt nút giao` (`Roadmarker`):**
   - **`Zebra`:** Vẽ đa giác **ngược chiều kim đồng hồ** bao trọn vệt sọc trắng nằm trong `Goodpolygon`, đảm bảo cạnh `0 → 1` **song song với hướng lưu thông của làn đường** (`Mục 3.1.8 (3)`).
   - **`Mặt nút giao`:** Cạnh đi vào đặt sát khít ngay sau `Stopline` ô tô *(không bao gồm `Stopline`)*, trùm lên cả `Khu chờ xe phi cơ giới`, `Zebra`, lòng nút giao và dải caro (`SOP Mục 3.9.2`).
4. **`Lane`, `Border`, `Roadedge` ở đoạn dải bê tông & làn xe đạp tách riêng:**
   - **`Lane` (`Làn xe phi cơ giới`):** Được miễn ngưỡng bề rộng `≥ 2.5 m` (`Mục 3.1.4 (3)`). Tuyệt đối không nối topo với `Lane` ô tô (`Mục 3.1.4 (7)`). *Lưu ý đối chiếu **`海外案例补充` (`双向的非机动车道`)**:* nếu là làn xe đạp 2 chiều hẹp có vạch đứt ở giữa và 2 mũi tên ngược chiều hai bên → quy chuẩn chính thức vẽ **1 dây `Lane` `Hai chiều` ở chính giữa** (chỉ tách 2 dây `Một chiều` khi QA lô task yêu cầu tách riêng 2 làn độc lập rõ rệt).
   - **`Border`:** Vạch nét đứt trắng ở giữa dải xe đạp gán `Hai chiều` – `Nét đứt` – `Trắng` – `Nét mảnh`.
   - **`Roadedge` (`Height-varying curb`):** Dải bê tông + 2 cột chắn ở mũi trên vẽ thành **1 đường `Roadedge` chữ U liền nét** (đi lên `↑` bên mép ô tô → ôm cong mũi chữ U → đi xuống `↓` bên mép làn xe đạp), đúng quy tắc đầu nối đuôi cùng chiều (`Mục 3.1.6 (2, 11)`).
5. **Dải caro bàn cờ (`damier`) băng qua miệng ngã rẽ:**
   - **KHÔNG gán `Roadmarker`:** Được xác nhận chính thức tại `海外案例补充` (`棋盘格样式的地面标识` → `不需要标注`) — không gán nhầm thành `Zebra`, `Khu cấm dừng đỗ` hay `Gờ giảm tốc`.
   - **KHÔNG gán `Lane` xuyên qua dải caro:** Làn phi cơ giới đi ngang trong nút giao không vẽ tâm làn (`Mục 3.1.4 (12, 16)`).
   - **Biên `Border` dọc 2 mép caro:** Theo `Mục 3.1.5 (18)`, biên làn phi cơ giới đi ngang dùng **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** (`非机动车引导线-虚线`). Do spec chưa có ảnh mẫu riêng cho kiểu ô bàn cờ đặc của Pháp, cần chốt thống nhất với QA/leader là vẽ 2 dây dẫn hướng nét đứt dọc 2 mép caro hay bỏ qua không vẽ `Border` cho dải caro.

---

## 17. Quy tắc có vẽ và không vẽ các ký hiệu trong làn xe phi cơ giới và khu chờ xe phi cơ giới (Cập nhật 2026-12-14)

**Hỏi:** Những đối tượng, vạch và ký hiệu nào **CÓ vẽ** và **KHÔNG vẽ** ở làn xe phi cơ giới (bao gồm làn tách cứng ngoài dải bê tông có mặt sau bị khuất) và trong `Khu chờ xe phi cơ giới`?

**Trả lời:**
- **Hai quy tắc cập nhật mới (`2026-12-14` & `V1.4 Mục 3.1.8 (1)`):**
  1. **KHÔNG vẽ ký hiệu xe đạp** (`Biển/ký hiệu xe đạp`) **bên trong vùng `Khu chờ xe phi cơ giới`** nữa — chỉ vẽ đa giác `Khu chờ xe phi cơ giới`.
  2. **KHÔNG cần vẽ ký hiệu hướng đi (mũi tên chỉ hướng)** nằm **bên trong làn xe phi cơ giới** *(đã chính thức đưa vào **`V1.4` Mục `3.1.8 (1)`**: chỉ gán mũi tên xe cơ giới, bỏ mũi tên xe phi cơ giới)*.
- **Bảng tổng hợp CÓ VẼ / KHÔNG VẼ tại Làn xe phi cơ giới *(khi nằm trong `Goodpolygon`)*:**

| Đối tượng | **CÓ VẼ** | **KHÔNG VẼ** |
| :--- | :--- | :--- |
| **`Lane`** | Vẽ `Làn xe phi cơ giới` (miễn ngưỡng `≥ 2.5 m`, 2 dây `Một chiều` nếu làn 2 chiều tách riêng — `3.1.4 (3)`) | • **KHÔNG** nối topo với làn cơ giới (`3.1.4 (7)`)<br>• **KHÔNG** vẽ qua vạch dẫn hướng / dải caro trong nút giao (`3.1.4 (12, 16)`)<br>• **KHÔNG** kéo `Lane` ô tô vào `Khu chờ xe phi cơ giới` |
| **`Border`** | • Vạch chia giữa 2 chiều xe đạp (`Hai chiều · Nét đứt · Trắng · Nét mảnh`)<br>• `Vạch dẫn hướng xe phi cơ giới` qua nút giao nếu có sơn (`3.1.5 (18)`) | • **KHÔNG** vẽ `Border` trong `Khu chờ xe phi cơ giới` (`3.1.7 (5)`)<br>• **KHÔNG** vẽ `Border` ảo khi không có sơn |
| **`Stopline`** | • Vạch dừng xe cơ giới<br>• Vạch dừng **đơn** kéo liền mạch sang làn xe đạp liền kề → vẽ theo sơn thực tế (`3.1.7 (1, 3)`) | **Trong kịch bản vạch dừng kép (`双停止线`, `3.1.7 (5)`):** KHÔNG gán vạch dừng xe phi cơ giới thứ 2 phía trước |
| **`Roadedge`** | • Bám chân rào/bó vỉa ngoài cùng & ôm chữ U quanh mũi dải bê tông (`3.1.6 (2, 7)`)<br>• **Mặt sau dải bê tông bị khuất 1 phần:** vẫn **suy đoán bù** nếu trong `Goodpolygon` và xác định chắc chắn hình dạng/bề rộng từ BEV/2D (`3.1.6 (8)`) | • **KHÔNG** suy đoán bù nếu BEV mất hoàn toàn đám mây điểm cả đoạn hoặc hình thái phức tạp (`3.1.6 (8)`)<br>• Nếu **loại trừ** dải xe đạp khỏi `Goodpolygon` (`3.1.1 (2)`) → chỉ vẽ `Roadedge` mép trong phía ô tô |
| **`Roadmarker`** | • `Khu chờ xe phi cơ giới` (đa giác trên làn ô tô)<br>• `Biển/ký hiệu xe đạp` trên làn phi cơ giới *(ngoài vùng chờ)* | • **KHÔNG vẽ** `Biển/ký hiệu xe đạp` trong `Khu chờ xe phi cơ giới`<br>• **KHÔNG vẽ** ký hiệu hướng đi (mũi tên hướng) / chevron `>>` trong làn phi cơ giới<br>• **KHÔNG vẽ** `Roadmarker` cho dải caro (`damier`) |

---

## 18. Ký hiệu 2 dấu mũi tên chevron trỏ tới hình xe đạp ở giao lộ là gì và gán thế nào?

**Hỏi:** Hình 2 dấu mũi tên chữ `V` (`>>`) trỏ tới hình xe đạp sơn trên mặt đường tại giao lộ là ký hiệu gì và gán nhãn thế nào?

![Ảnh ký hiệu chevron dẫn hướng xe đạp ở giao lộ](..\..\assets\diagrams-vi/qa-bike-track-zebra-checkerboard.svg)

**Trả lời:**
- Đây là **vạch chỉ hướng / dẫn đường cho xe đạp (`chevrons de guidage cyclable` / *sharrow*)** phổ biến ở Paris và châu Âu, báo hướng lưu thông cho xe đạp qua giao lộ.
- **Cách gán trong V1.2 (`Mục 2.5.2`, `3.1.8 (2)`, cập nhật `2026-12-14`):**
  1. **Hình xe đạp:** Nếu nằm trong vùng đám mây điểm hợp lệ (`Goodpolygon`), gán khung chữ nhật **`Biển/ký hiệu xe đạp`** (`自行车标志`) có hướng khung trùng theo hướng chỉ của 2 dấu mũi tên. *(Nếu nằm ngoài vùng point cloud hợp lệ của BEV thì bỏ qua không gán.)*
  2. **2 dấu mũi tên (`>>`) đi kèm:** **KHÔNG** gán thành `Mũi tên đi thẳng` (`直行箭头`) và **KHÔNG cần vẽ** ký hiệu hướng đi nằm trong làn xe phi cơ giới.

---

## 19. Làn xe phi cơ giới tách cứng ngoài dải bê tông có mặt sau bị khuất: có vẽ Roadedge ngoài cùng, mặt sau, Border và Lane không?

**Hỏi:** Tuyến đường có làn xe ô tô Ego chạy ở giữa (`2` làn cùng chiều), ngăn cách bởi dải bê tông cứng có dây `Roadedge` `10→13` ở mép trong; bên phải dải bê tông là làn xe phi cơ giới 2 chiều có vạch đứt ở giữa và hàng rào ngoài cùng, nhưng phần chân mặt sau dải bê tông bị khuất:
1. Bên làn phi cơ giới có cần vẽ `Roadedge` rìa ngoài cùng, `Roadedge` rìa trong cùng (nối chữ U với `10→13`), `Border` và `Lane` không?
2. Phần `Roadedge` mặt sau dải bê tông bị khuất thì xử lý thế nào?

![Ảnh làn xe phi cơ giới tách cứng ngoài dải bê tông có dây 10-13](..\..\assets\diagrams-vi/v16-safety-islands-and-france-cases.svg)

**Trả lời:**
1. **Kiểm tra phạm vi `Goodpolygon` trước (`Mục 3.1.1 (2)`, `3.1.2 (2)`):**
   - Nếu làn xe phi cơ giới ngoài dải bê tông bị **mờ / đứt đoạn `< 50 m`** trên BEV hoặc task **loại trừ** khỏi `Goodpolygon` → **KHÔNG** vẽ gì bên làn xe đạp (chỉ giữ dây `Roadedge` `10→13` phía ô tô).
   - Nếu BEV rõ (`≥ 50 m`) và **bao gồm trong `Goodpolygon`** → **CÓ vẽ đủ** các phần tử sau:
     - **`Roadedge` rìa ngoài cùng:** Gán `Height-varying curb` bám sát chân bó vỉa/hàng rào sắt, thứ tự điểm khớp hướng chạy nửa làn xe đạp sát rào (`↑`).
     - **`Roadedge` rìa trong cùng (nối với dây `10→13`):** Ôm **cung chữ U qua mũi dải bê tông + cột chắn** (`Mục 3.1.6 (2)`). Trong ảnh, nửa xe đạp sát dải bê tông chạy ngược chiều Ego (`↓`) → dây `10→13` đi lên (`↑`), ôm mũi chữ U rồi đi xuống (`↓`) dọc mặt sau dải bê tông là **đầu nối đuôi cùng chiều**, nên **nối liền thành 1 dây `Roadedge` chữ U duy nhất**. *(Chỉ ngắt hở `≤ 40 cm` nếu hai mép tại mũi ngược chiều đầu–đuôi với nhau theo `3.1.6 (10)`.)*
     - **`Border`:** Vạch nét đứt trắng chia đôi làn xe đạp gán `Hai chiều` – `Nét đứt` – `Trắng` – `Nét mảnh`.
     - **`Lane`:** Miễn ngưỡng `≥ 2.5 m`, cấm nối topo với `Lane` ô tô (`3.1.4 (7)`), dừng trước dải caro (`damier`). Theo `海外案例补充` (`双向的非机动车道`): nếu làn xe đạp 2 chiều có vạch đứt ở giữa và 2 mũi tên ngược chiều hai bên → vẽ **1 dây `Làn xe phi cơ giới` (`Hai chiều`) ở chính giữa** *(chỉ tách 2 dây `Một chiều` khi QA lô task chốt tách 2 làn riêng)*.
2. **Xử lý mặt sau dải bê tông bị khuất (`Mục 3.1.6 (8)` — Suy đoán bù mép đường):**
   - **VẪN vẽ (suy đoán bù)** khi nằm trong `Goodpolygon` và trên BEV/2D xác định chắc chắn hình dạng thẳng đều và bề rộng dải bê tông. *(Mẹo `SOP`: copy dây `10→13`, dời ra giữa mặt nhựa làn xe đạp bấm `H` bám chuẩn cao độ mặt đất, sau đó mới dời trả sát chân mặt sau dải bê tông rồi nối chữ U.)*
   - Chỉ bỏ không suy đoán bù nếu đám mây điểm BEV mất trắng/đen hoàn toàn cả đoạn hoặc hình thái phía sau phức tạp.

---

## 20. Hàng ô vuông trắng sau Zebra ở nhánh 1 chiều gầm cầu vượt đi ra đường chính 2 làn cùng chiều là vạch gì và có phải Mặt nút giao chữ T không?

**Hỏi:** Trên nhánh đường 1 chiều từ dưới gầm cầu vượt đi ra (hai bên có biển cấm đi ngược chiều), ngay sát sau `Zebra` là hàng ô vuông trắng dày (`T'2`):
1. Hàng ô vuông trắng này là vạch gì, gán thế nào?
2. Đoạn đường chính có 2 làn cùng chiều nối với nhánh đi ra đó và băng qua đèn đỏ phía trước không có vạch dừng thì có gọi là `Mặt nút giao chữ T` (`T-junction`) không?

![Ảnh cận cảnh hàng ô vuông trắng T'2 sau Zebra](..\..\assets\diagrams-vi/qa-zebra-waitzone-stopline-bike.svg) ![Ảnh toàn cảnh nhánh 1 chiều từ gầm cầu vượt đi ra với 2 biển cấm ngược chiều](..\..\assets\diagrams-vi/v16-t-junction-vs-merge-diverge.svg)

**Trả lời:**
1. **Hàng ô vuông trắng sau `Zebra` (`T'2`):**
   - Vì nhánh đường dưới gầm cầu vượt chỉ có vỉa hè đi bộ hai bên (không phải lối xe đạp nối từ vỉa hè này sang vỉa hè kia) và ngay miệng nhánh có đèn tín hiệu → đây là **`Stopline`** loại **`Vạch dừng nước ngoài`** (`海外停止线`, `Mục 2.4.2`) *(chỉ đổi sang `Vạch giảm tốc nhường đường` nếu có biển/ký hiệu tam giác ngược đi kèm)*.
   - **Cách vẽ:** Vẽ `1` đoạn thẳng 2 điểm chính giữa hàng ô vuông trắng nối hai mép nhánh; **`Lane` của nhánh đi ra** *(nếu trong `Goodpolygon`)* kéo **xuyên qua `Zebra`** và dừng ngay tại `Stopline` này; **`Zebra`** nằm hoàn toàn bên ngoài `Mặt nút giao`.
   - *(Phân biệt: chỉ gán `Border` loại `Vạch dẫn hướng xe phi cơ giới - nét đứt` theo `3.1.5 (18)` khi hàng ô vuông chạy xuyên hai bên vỉa hè nối vào làn xe đạp tạo thành hành lang xe đạp băng ngang nút giao.)*
2. **Có gọi là `Mặt nút giao chữ T` (`丁字路口面`) không? — CẬP NHẬT QUAN TRỌNG THEO `Spec V1.6` (`Mục 3.13`, `2026-12-22`):**
   - **Quy định mới `V1.6 Mục 3.13` (xem sơ đồ [`v16-t-junction-vs-merge-diverge.svg`](../../assets/diagrams-vi/v16-t-junction-vs-merge-diverge.svg)):** Điều kiện bắt buộc của **`Mặt nút giao chữ T`** là **nhánh phụ phải đi được 2 chiều** (từ đường chính rẽ thuận dòng vào nhánh phụ **VÀ** từ nhánh phụ nhập thuận dòng ra đường chính, không cắt chiều ngược). Các giao điểm hình chữ T có **nhánh phụ chỉ 1 chiều** (chỉ nhập vào hoặc chỉ tách ra) được xếp vào nhóm **nhập/tách luồng thông thường (`普通汇入汇出`) → KHÔNG vẽ Mặt nút giao (`无需制作路口面`)**.
   - **Áp dụng vào ca gầm cầu này:** Vì nhánh dưới gầm cầu có 2 biển cấm đi ngược chiều (**nhánh phụ 1 chiều chỉ nhập vào**), theo nguyên tắc chung của **`Spec V1.6` là KHÔNG vẽ `Mặt nút giao chữ T`** (nhánh 1 chiều nhập thuận dòng bình thường). *Lưu ý:* Riêng trường hợp miệng nhánh có **đèn giao thông + `Zebra` + vạch dừng `T'2`** như ảnh này, nếu QA lô task yêu cầu khoanh mặt nút giao để khớp với hệ thống đèn/vạch dừng *(theo cách làm cũ `V1.4`)* thì mới gán theo xác nhận QA; khi vẽ `Mặt nút giao chữ T`, cạnh tiếp giáp nhánh phụ đặt sát khít ngay sau `Stopline` `T'2`, và các làn đường chính đủ cả 2 biên trái/phải vẫn giữ `Lane` liên tục không ngắt đoạn (`V1.4 Mục 3.13`).

---

## 21. Cụm Zebra và vạch dừng kéo dài sang cả làn xe đạp bên phải với Khu chờ xe phi cơ giới nằm giữa Zebra và Stopline vẽ thế nào?

**Hỏi:** Trên BEV theo chiều xe Ego chạy lên (`↑`) có thứ tự: **`1. Zebra` → `2. Dải xe đạp chắn ngang 3 làn ô tô` → `3. Vạch dừng nét đứt`**, đồng thời sọc trắng `Zebra` (`1`) và vệt sơn đứt (`3`) kéo dài sang cả làn xe đạp riêng bên phải cùng (trước dải caro): đoạn này vẽ từng phần tử thế nào?

![Ảnh BEV cụm 1-Zebra, 2-Khu chờ và 3-Vạch dừng kéo sang làn xe đạp](..\..\assets\diagrams-vi/qa-zebra-waitzone-stopline-bike.svg)

![Sơ đồ BEV quy chuẩn gán nhãn cụm Zebra kéo dài, Khu chờ và Stopline](../../assets/diagrams-vi/qa-zebra-waitzone-stopline-bike.svg)

**Trả lời:**
1. **`1. Zebra` (Vạch qua đường) — KÉO DÀI trọn sang cả làn xe đạp bên phải:**
   - Theo quy tắc *"thấy gì vẽ nấy"* (`Mục 3.1.8 (3)`), gán **1 đa giác `Vạch qua đường`** ngược chiều kim đồng hồ trùm hết toàn bộ sọc trắng qua cả 3 làn ô tô lẫn làn xe đạp bên phải (cạnh `0 → 1` song song chiều làn `↑`).
2. **`2. Khu chờ xe phi cơ giới` (`非机动车等待区`) — CHỈ ngang 3 làn ô tô:**
   - Gán đa giác `Khu chờ xe phi cơ giới` cho vùng giữa `Zebra` (`1`) và `Stopline` (`3`), **dừng thẳng hàng tại ranh giới hết 3 làn ô tô**, **KHÔNG kéo sang làn xe đạp riêng bên phải**.
   - **Theo luật mới `2026-12-14`:** **KHÔNG vẽ** khung `Biển/ký hiệu xe đạp` bên trong đa giác `Khu chờ xe phi cơ giới` này.
3. **`3. Stopline` (`Vạch dừng nước ngoài`) — Vẽ theo vệt sơn thực tế (`Mục 3.1.7 (1, 3)`):**
   - **Rà soát chính xác `Spec V1.5`:** Mục `3.1.7 (5)` (`双停止线`) **chỉ cấm gán vạch dừng xe phi cơ giới khi đó là vạch dừng thứ 2 xếp trước–sau** (trong cụm vạch dừng kép). Cả 3 tài liệu gốc Feishu (`Spec V1.5`, `SOP`, `Case V1.5`) **không** có điều khoản cấm kéo 1 vạch dừng đơn liền mạch sang làn xe đạp liền kề.
   - Do đó nếu vệt sơn nét đứt chạy **thẳng hàng liên tục** sang cả làn xe đạp bên phải (không có dải ngăn cứng) → **kéo thẳng `1` dây `Stopline` 2 điểm theo đúng toàn bộ vệt sơn thực tế** (`3.1.7 (1, 3)`). *(Chỉ dừng ở hết 3 làn ô tô nếu QA riêng của lô task yêu cầu ngắt trước làn xe đạp.)*
4. **`Lane`, `Border`, `Mặt nút giao` & Làn xe đạp bên phải:**
   - **`Border`** chia 3 làn ô tô dừng tại mép trước `Zebra` (`1`).
   - **3 dây `Lane` ô tô** đi **xuyên qua `1` (`Zebra`) và `2` (`Khu chờ`)**, dừng đúng tại **`Stopline` (`3`)** (`Mục 3.1.4 (11)`).
   - **`Mặt nút giao`** đặt cạnh đi vào **sát khít ngay sau `Stopline` (`3`)** (`Mục 3.1.8 (6.2)` — không gồm `3`, không trùm ngược xuống `2` và `1`), bao trùm lòng giao lộ và dải caro phía trên.
   - **Làn xe đạp bên phải:** Hình xe đạp nằm **riêng trên làn xe đạp (ngoài vùng chờ `2`)** vẫn gán khung chữ nhật **`Biển/ký hiệu xe đạp`**; dải caro phía trên bỏ `Lane` và bỏ `Roadmarker` (`海外案例补充`).

