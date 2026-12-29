# 05. Sổ tay gán nhãn `Roadmarker` — Ký hiệu mặt đường (V1.6)

> **Nguồn:** Tổng hợp toàn bộ quy định về `Roadmarker` từ [`haiwai-v1.6/changes.md`](../versions/haiwai-v1.6/changes.md) (`V1.6`, `2026-12-22`), [`haiwai-v1.5/changes.md`](../versions/haiwai-v1.5/changes.md) (`Case V1.5`, `2026-12-17`), bản nền [`haiwai-v1.4/full-spec.md`](../versions/haiwai-v1.4/full-spec.md) (`Mục 2.5`, `3.1.8`, `3.5`, `3.6`, `3.10.4`, `3.12`, `3.13`, `3.15`, `4`), [`sop-nen-tang.md`](../versions/haiwai-v1.2/sop-nen-tang.md) (`Mục 3.8`, `3.9.2`) và [`qa.md`](../versions/haiwai-v1.2/qa.md).
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md) | [Phím tắt Web](00-phim-tat-va-thao-tac-web.md) | [Bảng thuộc tính nhanh](07-bang-thuoc-tinh-nhanh.md)

---

## 1. Định nghĩa & Yêu cầu hình học

- **Định nghĩa:** Các phần tử ký hiệu trên mặt đường hỗ trợ việc lưu thông, gồm 2 nhóm lớn: **Mũi tên** và **Các ký hiệu / vùng chức năng khác** (vạch ngựa vằn, khu cấm dừng, đảo dẫn hướng, mặt nút giao...).
- **2 phương thức gán nhãn:**
  - **Khung chữ nhật bao ngoài:** Cho ký hiệu độc lập có biên rõ ràng, mũi tên chỉ hướng, ký hiệu xe đạp/người đi bộ, gờ giảm tốc.
  - **Đa giác (`polygon`):** Cho vùng dạng mặt có hình thái bất quy tắc và phân khu chức năng (vạch ngựa vằn, khu vực dẫn hướng, khu cấm dừng, các loại mặt nút giao). **Bắt buộc vẽ theo chiều ngược kim đồng hồ.**
- **Độ chính xác:** Bám sát ranh giới thực tế của ký hiệu trên mặt đường; kiểm tra ánh xạ ảnh 2D đảm bảo **không có điểm bất thường về cao độ**.

---

## 2. Danh mục đầy đủ 36 loại `Roadmarker` (Mục 2.5.2)

### 2.1 Nhóm Mũi tên chỉ hướng & Ký hiệu cấm (17 loại — Khung chữ nhật)

> **Quy chuẩn V1.4 (`Mục 3.1.8 (1)`) & QA (`2026-12-14`):** **CHỈ gán nhãn mũi tên chỉ hướng cho xe cơ giới**; mọi ký hiệu hướng đi (**mũi tên chỉ hướng**) nằm **bên trong làn xe phi cơ giới** **KHÔNG cần vẽ**.

| Nhóm | Danh sách loại | Ghi chú |
| :--- | :--- | :--- |
| **Mũi tên đơn (6)** | `直行箭头` (Đi thẳng), `左弯或向左合流` (Rẽ cong/nhập trái), `右弯或向右合流` (Rẽ cong/nhập phải), `左转箭头` (Rẽ trái), `右转箭头` (Rẽ phải), `掉头箭头` (Quay đầu) | Hướng khung trùng hướng mũi tên |
| **Mũi tên tổ hợp (7)** | `直行+左转`, `直行+右转`, `直行+掉头`, `直行+左转+右转`, `直行+左转+掉头`, `左转+右转`, `左转+掉头` | Hướng khung trùng hướng mũi tên |
| **Ký hiệu cấm (4)** | `X禁止符` (Ký hiệu cấm `'X'`), `禁止左转箭头` (Cấm rẽ trái), `禁止右转箭头` (Cấm rẽ phải), `禁止掉头箭头` (Cấm quay đầu) | Ký hiệu `'X'` thường đi kèm mũi tên vàng |

### 2.2 Nhóm Ký hiệu & Vùng chức năng phổ thông (12 loại)

| Loại | Hình dạng | Mô tả & Minh họa |
| :--- | :--- | :--- |
| **Mặt nút giao** (`路口面`) | Đa giác | Phạm vi nút giao thường (2+ tuyến giao nhau có thể đổi hướng) — ![Mặt nút giao](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Vùng đảo dẫn hướng** (`导流面` / `导流区`) | Đa giác | Vùng vạch xương cá / chữ V dẫn hướng — ![Đảo dẫn hướng](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Vạch qua đường (ngựa vằn)** (`斑马线`) | Đa giác | ![Ngựa vằn](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Khu vực cấm dừng đỗ** (`禁停区`) | Đa giác | Thường là vạch lưới mắt võng vàng — ![Cấm dừng](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Khu chờ xe phi cơ giới** (`非机动车等待区`) | Đa giác | Vùng giữa vạch dừng ô tô và vạch dừng xe phi cơ giới *(**không** vẽ khung `Biển/ký hiệu xe đạp` bên trong)* — ![Khu chờ phi cơ giới](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Mặt nút giao chữ T** (`丁字路口面`) | Đa giác | Nhánh phụ **2 chiều** (rẽ từ chính vào phụ VÀ từ phụ nhập ra chính, không cắt chiều ngược — `3.13 V1.6`) — ![Chữ T](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Mặt nút giao vòng xuyến** (`环岛路口面`) | Đa giác | Lối vào và lối ra vòng xuyến vẽ tách riêng — ![Vòng xuyến](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Ký hiệu báo trước vạch qua đường** (`人行横道预告图案`) | Khung/Ký hiệu | Hình thoi trắng báo trước vạch ngựa vằn — ![Hình thoi](../assets/diagrams-vi/rm-symbols-misc.svg) |
| **Ký hiệu giảm tốc nhường đường (`slow_warning`)** (`减速让行标志`) | Khung/Ký hiệu | Tam giác ngược đặt trước nút giao — ![slow_warning](../assets/diagrams-vi/rm-symbols-misc.svg) |
| **Gờ giảm tốc** (`减速带`) | Khung chữ nhật | Sọc vàng-đen hoặc đỏ-trắng, rộng `25–45 cm`, cao `3.5–6.5 cm` — ![Gờ giảm tốc](../assets/diagrams-vi/rm-symbols-misc.svg) |
| **Biển/ký hiệu người đi bộ** (`行人标志`) | Khung chữ nhật | Hình người trắng — ![Người đi bộ](../assets/diagrams-vi/rm-symbols-misc.svg) |
| **Biển/ký hiệu xe đạp** (`自行车标志`) | Khung chữ nhật | Khung hình xe đạp chỉ làn phi cơ giới *(không vẽ bên trong `Khu chờ xe phi cơ giới`)* — ![Xe đạp](../assets/diagrams-vi/rm-symbols-misc.svg) |

### 2.3 Nhóm Đặc thù Thị trường Nước ngoài & Khác (7 loại)

| Loại | Mô tả | Minh họa |
| :--- | :--- | :--- |
| **Mũi tên vòng xuyến chếch trái (nước ngoài)** (`海外左前环岛箭头`) | Mũi tên vòng xuyến hướng chếch trái | ![Vòng xuyến trái](../assets/diagrams-vi/rm-roundabout-arrows.svg) |
| **Mũi tên vòng xuyến chếch phải (nước ngoài)** (`海外右前环岛箭头`) | Mũi tên vòng xuyến hướng chếch phải | ![Vòng xuyến phải](../assets/diagrams-vi/rm-roundabout-arrows.svg) |
| **Đi thẳng nhường rẽ phải (nước ngoài)** (`海外直行让右转`) | Ký hiệu hàng tam giác nhường đường hướng phải | ![Nhường rẽ phải](../assets/diagrams-vi/rm-roundabout-arrows.svg) |
| **Ký hiệu giảm tốc nhường đường (nước ngoài)** (`海外减速让行标志`) | Đặt trước nút giao gần chỗ kết thúc làn | ![Giảm tốc nước ngoài](../assets/diagrams-vi/rm-symbols-misc.svg) |
| **Khu vực cấm dừng đỗ (nước ngoài)** (`海外禁停区`) | Đường zíc-zắc ven lề (vàng hoặc trắng), cách gán giống `禁停区` | ![Cấm dừng nước ngoài](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Mặt nút giao đặc biệt (nước ngoài)** (`海外特殊路口面`) | Chỉ có đèn giao thông, thiếu ngựa vằn/vạch dừng, không phải ngã tư/ngã ba thường (giống cảnh nhập/tách) | ![Mặt nút giao đặc biệt](../assets/diagrams-vi/rm-surface-polygons.svg) |
| **Khác** (`其他`) | Loại chưa định nghĩa / không thể nhận diện | — |

---

## 3. Quy tắc chi tiết điểm đầu, hướng & biên vẽ (Mục 3.1.8)

1. **Mũi tên chỉ hướng (`3.1.8 (1)`, `V1.4`):** Khung chữ nhật, hướng trùng hướng mũi tên. **Lưu ý:** chỉ gán mũi tên chỉ hướng **xe cơ giới**; **KHÔNG cần vẽ** mũi tên chỉ hướng cho **xe phi cơ giới**.
2. **Ký hiệu xe đạp & người đi bộ:** Khung chữ nhật — xe đạp theo hướng làn của hình vẽ; người đi bộ theo hướng quay mặt của hình người. *(Cập nhật `2026-12-14`: **KHÔNG vẽ** khung `Biển/ký hiệu xe đạp` nằm bên trong **`Khu chờ xe phi cơ giới`**; chỉ vẽ đối với hình xe đạp trên làn phi cơ giới ngoài vùng chờ.)*
3. **Gờ giảm tốc:** Khung chữ nhật — cắt ngang làn một chiều → hướng trùng hướng lưu thông của làn đó; cắt ngang đường hai chiều → hướng theo hướng quỹ đạo hoặc mặt đường quỹ đạo đi qua.
4. **Vạch qua đường (ngựa vằn):** Đa giác, **ngược kim đồng hồ**, **2 điểm đầu tiên (cạnh đầu tiên)** phải **song song với hướng làn đường**. *(Cập nhật `V1.6 Mục 3.1.6 (3a)`: khi cắt qua khe phẳng giữa **2 tiểu đảo an toàn ngoại biên bằng phẳng**, gán thành **1 đa giác nguyên khối liền mạch**.)*

   ![Vạch ngựa vằn cạnh 0-1 song song hướng đường](../assets/diagrams-vi/sop-roadmarker-polygons.svg)

5. **Khu vực dẫn hướng (`导流区`, `3.1.8 (4)`, `V1.4`):** Đa giác, **ngược kim đồng hồ**, điểm đầu (đỉnh `0`) đổi sang **góc trên bên trái tương đối theo hướng lưu thông thực tế của đường** *(không còn lấy theo hướng quỹ đạo)*. Bao trọn hoàn toàn vệt sơn vạch biên; chỗ kết thúc chữ V/đường chéo không có vạch biên thì bám chéo sát theo phần đặc trưng.

   ![Khu vực dẫn hướng](../assets/diagrams-vi/sop-roadmarker-polygons.svg)

6. **Khu vực cấm dừng đỗ (`禁停区`, `3.1.8 (5)`, `V1.4` & SOP `12-23`):** Đa giác, **ngược kim đồng hồ**, điểm đầu (đỉnh `0`) đổi sang **góc trên bên trái tương đối theo hướng lưu thông thực tế của đường** *(lưu ý theo SOP `12-23`: nếu khu cấm dừng nằm trên làn đối diện đi xuống trên BEV, góc trên bên trái theo hướng làn đó sẽ nằm ở **góc dưới-phải** trên màn hình)*.
7. **Mặt nút giao (`路口面`, `3.1.8 (6)` / `V1.4`):** Đa giác, **ngược kim đồng hồ**, điểm đầu (đỉnh `0`) **vẫn giữ** là **góc trên bên trái theo hướng quỹ đạo đi vào nút giao**:
   - **a.** Không giao cắt với `Goodpolygon` / `Roadedge` *(trừ dải cách ly cứng giữa 2 chiều)*.
   - **b. Xác định phạm vi 3 nhóm cạnh (`V1.4`):**
     - **Vị trí đi vào nút giao:** Có `Stopline` → vẽ áp sát dọc theo `Stopline`, **không** bao gồm `Stopline`.
     - **Vị trí đi ra khỏi nút giao:** Lấy **vạch làn đường (`Border`) xuất hiện đầu tiên theo hướng đi ra** làm ranh giới, căn **tề biên (thẳng hàng)** với vạch làn đó *(tương ứng với `Lane` đi ra kéo tề biên theo `3.1.4 (11.3)`)*.
     - **Cạnh chuyển tiếp trung gian:** Có `Roadedge` → vẽ áp sát dọc theo `Roadedge` nhưng **không được giao cắt** với `Roadedge`; Không có `Roadedge` → vẽ vòng tránh mảng màu xám không có point cloud, biên có thể **kéo đường thẳng nối** mà không cần cố đồ theo đường viền lồi lõm của vùng xám.
   - **c.** Có dải cách ly cứng giữa 2 chiều → **kéo thẳng qua bằng 2 điểm**, không cần thêm điểm vòng tránh.
   - **d.** Kiểm tra ánh xạ ảnh 2D đảm bảo không điểm cao độ bất thường.

   ![Kéo thẳng qua dải phân cách cứng](../assets/diagrams-vi/v14-intersection-lane-scope.svg)

---

## 4. Quy tắc `Roadmarker` trong các kịch bản đặc biệt

- **Mặt nút giao (`Mục 3.5`, `3.13`, `3.10.4`, `3.12`, `4` — `V1.3 / V1.4 / V1.6`):**
  - Vạch dừng bậc thang (`V1.1`) → vẽ Mặt nút giao tại **vạch dừng gần nút giao nhất**.
  - **Không thể rẽ trái/phải** (kể cả có đèn giao thông và 1 hoặc 2 vạch ngựa vằn không topo) → **không gán Mặt nút giao**.
  - **Tiêu chí phân biệt Nhập/tách thường (KHÔNG vẽ) vs `Mặt nút giao chữ T` (`Mục 3.13`, `V1.6` bổ sung):**
    - **10 kịch bản nhập/tách thông thường → KHÔNG CẦN vẽ Mặt nút giao:** đi thẳng 1/2 chiều, nhập `2→1` (1/2 chiều), tách `1→2` (1/2 chiều), và **toàn bộ 4 trường hợp chữ T có nhánh phụ 1 chiều** (chỉ nhập vào HOẶC chỉ tách ra, trên đường chính 1 chiều hoặc 2 chiều không cắt chiều ngược).
    - **4 kịch bản CẦN vẽ `Mặt nút giao chữ T` (`丁字路口面`):** bắt buộc **nhánh phụ 2 chiều** (rẽ thuận dòng vào nhánh phụ VÀ từ nhánh phụ nhập thuận dòng ra đường chính, không giao cắt chiều đối diện): (1) đường chính 1 chiều + phụ 2 chiều; (2) đường chính 2 chiều + phụ 2 chiều (không cắt chiều ngược); (3) đường chính nhập `2→1` có dải cách ly cứng (`硬隔离`) bên trái + phụ 2 chiều; (4) đường chính tách `1→2` có dải cách ly cứng bên phải + phụ 2 chiều.

  ![Sơ đồ V1.6 Mục 3.13: 10 kịch bản nhập tách thường KHÔNG vẽ vs 4 kịch bản vẽ Mặt nút giao chữ T](../assets/diagrams-vi/v16-t-junction-vs-merge-diverge.svg)
  - **Vòng xuyến (`Mục 3.5 (1.3–1.4)`, `3.13 (3–4)`, `4`):**
    - Mặt nút giao **vào** vòng xuyến và **ra** khỏi vòng xuyến bắt buộc **vẽ tách riêng**, **không dùng chung 1 mặt** (`V1.4`).
    - **Vòng xuyến nhỏ đặc biệt nước ngoài (`海外特殊小环岛`, `V1.3`)** *(chỉ trông giống vòng xuyến, xe không chạy vòng quanh đảo trung tâm)* → gán **`Mặt nút giao thường`**: (1) nếu ở giữa là ký hiệu đảo an toàn thì vẽ vạch trái đứt phải liền + nét liền đúng thực tế (ngắt tại điểm đổi kiểu nét); (2) nếu ở giữa có cách ly vật lý thì vẽ `Roadedge` bình thường, vùng nút giao vẫn gán `Mặt nút giao thường`.
  - **Quy tắc `Border` & `Lane` bên trong Mặt nút giao (`Mục 3.13`, `V1.4`):**
    - **`Mặt nút giao chữ T`:** `Border` liên tục thực tế → **không ngắt đoạn** (gán `Nét liền`/`Nét đứt` đúng thực tế); `Lane` có đủ 2 biên trái/phải → vẽ **bình thường, không ngắt đoạn**.
    - **`Mặt nút giao thường`:** `Border` chỉ gán theo 4 loại (`Vạch dẫn hướng nút giao`, `Vạch khu chờ tại nút giao`, `Vạch dẫn hướng phi cơ giới - đứt / - liền`); **`Lane` KHÔNG vẽ thêm bất kỳ đường nào ngoại trừ `Làn khu chờ`**.
  - **Đường cấp thấp (`3.10.4`):** Ngã ba xe Ego có rẽ và đủ point cloud → gán Mặt nút giao thường; chỗ mở/ngã rẽ nhỏ xe Ego đi thẳng và nhánh thiếu point cloud → **không gán Mặt nút giao**.
  - **Lối vào khu dân cư/khuôn viên (`Mục 4`):** Chắc chắn là chữ T → gán **`Mặt nút giao chữ T`**; không phải chữ T → **không gán Mặt nút giao**.
  - **Đường chính–phụ tách bằng khu dẫn hướng (`Mục 4`):** Phạm vi Mặt nút giao chữ T có thể lấy **khu vực dẫn hướng làm biên**.
- **Khu vực dẫn hướng trong vòng xuyến (`3.5.4a`) & trạm thu phí (`3.6.5`):** Bắt buộc gán trung thực; `Lane` tuyệt đối không được vẽ đè lên khu vực dẫn hướng.
- **Làn xe máy Brazil (`3.15`, `V1.1`):** **Không** gán các ký hiệu khác nằm bên trong làn xe máy này.
- **Case bổ sung đặc biệt (`海外案例补充 V1.0–V1.6`, cập nhật `2026-12-24`):**
  - **Vạch ngựa vằn cắt ngang 2 chiều (`横穿上下行的斑马线`):** Có 2 kết cấu/phân tách rõ ràng → vẽ **2 đa giác**; không có phân tách rõ → vẽ **1 đa giác**.
  - **Mũi tên nhập làn trái/phải (`向左合流/向右合流`):** Hướng khung chữ nhật **theo hướng lưu thông của làn**, **không** xoay nghiêng theo thân mũi tên chéo.
  - **KHÔNG cần gán nhãn (`不需要标注`):** Dải ô bàn cờ/caro (`棋盘格样式`); vạch chéo xanh dày ven lề; mũi tên xung đột hướng; mũi tên thi công bị gạch chéo (`×`, bỏ cả `×` lẫn mũi tên); mũi tên dọc/ngang cạnh/dưới ký hiệu xe đạp; **khung vạch liền trắng chữ `U` có ký hiệu `>` tăng cường làn xe đạp trước mũi đảo (Pháp `12-24`: `不属于导流区`, chỉ vẽ `Border` vạch liền ngoài, không gán `Vùng đảo dẫn hướng`)**.
  - **Phân biệt `Khu vực cấm dừng đỗ` (`禁停区`) vs `nước ngoài` (`海外禁停区`):** Hình `X` / lưới mắt võng / **hình tròn gạch chéo giữa ngã tư** (đa giác tròn viền ngoài CCW) / kiểu Úc → **`禁停区`**; đường zíc-zắc ven lề → **`海外禁停区`**.
  - **Vạch liền nối vùng sơn trắng đặc tại tách/nhập làn & Đảo dẫn hướng viền kép:** Kéo dài `Border` nét liền + gán vùng sơn trắng đặc (`白色区域`) là `Vùng đảo dẫn hướng`; với viền kép, đa giác bọc **mép trong** và vẽ `Border` cho cả 2 mép.
  - **Ký hiệu người đi bộ / xe đạp có khung tam giác bao ngoài:** Với **2 hình người trong khung tam giác**, gộp vẽ **1 khung chữ nhật** cho cả 2 hình người; với **xe đạp**, vẽ khung sát hình xe đạp — đều **bỏ khung tam giác ngoài**.
  - **Nút giao chữ nhất (`一字`) cấm rẽ** *(kể cả lối chỉ dẫn vào tòa nhà)* → **không vẽ Mặt nút giao**, nối thẳng `Lane`.
  - **Châu Âu S-Curve (`欧洲S弯`, mới `2026-12-28/29`):**
    - *Nút giao đặc biệt (`特殊的交叉口` — kiểu Đức có làn chờ rẽ trái riêng & tiểu đảo tam giác bên nhánh phụ):* **KHÔNG vẽ Mặt nút giao**; làn đi thẳng giữ liên tục, đầu làn chờ rẽ trái & nhánh phụ đi vào **ngắt rời**, không nối chuyển làn.
    - *Cụm 3 vạch nét đứt ngang sau `Stopline` (`路口斑马线与非机动车引导线`):* Dải giữa **vạch đứt ngang 1 & 2** gán đa giác **`Vạch qua đường` (`斑马线`)** *(không vẽ `Border` cho vạch 1 & 2)*; **vạch đứt ngang thứ 3** gán `Border` **`Vạch dẫn hướng xe phi cơ giới - nét đứt`**.
  - **Ngã ba 3 nhánh đều một chiều (`三叉路口`)** không khớp cấu trúc chữ T → gán **`Mặt nút giao thường`**; **nút giao đặc biệt nước ngoài** (giao cắt luồng + vạch dừng dạng đặc biệt) → **`Mặt nút giao đặc biệt nước ngoài`**; **nút giao siêu lớn** → vẽ **1 Mặt nút giao bao trọn**.

![Sơ đồ bổ sung Case V1.5: Khu cấm dừng tròn, Đảo viền kép, Ngã ba 1 chiều & Vòng xuyến siêu lớn](../assets/diagrams-vi/v15-special-cases-markers-junctions.svg)

---

## 5. Mẹo thao tác trên web (SOP) & Đối chiếu `300-10 v3.2.1`

- **Vẽ nhanh nhóm Mũi tên (`Rotated Rectangle` — phím `T`):**
  1. Giữ **`Ctrl` + chuột phải** xoay bản đồ nền cho thẳng hướng đường.
  2. Vẽ chuẩn 1 mũi tên → **copy & paste** sang các làn bên cạnh → bấm **`H`** để bám cao độ.
  3. Dùng **`Q`** (xoay ngược kim đồng hồ) / **`W`** (xoay cùng kim đồng hồ) và **phím mũi tên lên/xuống** để tinh chỉnh độ khớp.
- **4 lỗi hay gặp nhất ở Mặt nút giao (`SOP Mục 3.9.2`):**
  1. Vẽ nhầm **cùng chiều kim đồng hồ** *(bắt buộc ngược kim đồng hồ)*.
  2. **Điểm đầu và điểm cuối trùng nhau**.
  3. Cạnh đi vào vẽ cách quá xa `Stopline` (không khít).
  4. **Vẽ thừa Mặt nút giao** ở nơi không thể rẽ trái/rẽ phải (kể cả có đèn và ngựa vằn) — trường hợp này để `Lane` chạy xuyên thẳng qua ngựa vằn.

  ![Lỗi vẽ nhầm cùng chiều kim đồng hồ](../assets/diagrams-vi/sop-intersection-ok-vs-errors.svg)

- **Kiểm tra cao độ sau khi vẽ:** Luôn bật `2D Focus` (`Alt + 1`) rà lại để bảo đảm không có đỉnh nào bị vọt cao độ bất thường.
- **Đối chiếu `300-10 v3.2.1`:** Bản `300-10` có `28` loại (`0..27, 99`, gồm thêm `24` *Khu phi cơ giới màu đỏ*); bản `V1.2` mở rộng lên `36` loại (thêm *Báo trước ngựa vằn*, *`slow_warning`*, *Gờ giảm tốc*, *Người đi bộ*, *Xe đạp*, *Giảm tốc nhường đường nước ngoài*, *Cấm dừng nước ngoài*, *Mặt nút giao đặc biệt nước ngoài*). Xem đối chiếu gọn tại [`07-bang-thuoc-tinh-nhanh.md`](07-bang-thuoc-tinh-nhanh.md#5-roadmarker--ký-hiệu-mặt-đường-rotated-rectangle--polygon-ngược-kim-đồng-hồ).
