# 01. Sổ tay gán nhãn `Lane` — Đường tâm làn (V1.6)

> **Nguồn:** Tổng hợp toàn bộ quy định về `Lane` từ [`haiwai-v1.6/changes.md`](../versions/haiwai-v1.6/changes.md) (`V1.6`, `2026-12-22`), [`haiwai-v1.5/changes.md`](../versions/haiwai-v1.5/changes.md) (`V1.5`, `2026-12-16`), bản nền [`haiwai-v1.4/full-spec.md`](../versions/haiwai-v1.4/full-spec.md) (`Mục 2.1`, `3.1.4`, `3.2–3.15`, `4`), [`sop-nen-tang.md`](../versions/haiwai-v1.2/sop-nen-tang.md) và [`qa.md`](../versions/haiwai-v1.2/qa.md).
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md) | [Phím tắt Web](00-phim-tat-va-thao-tac-web.md) | [Thuật ngữ topo](thuat-ngu/quan-he-topo.md) | [Làn thủy triều](thuat-ngu/lan-thuy-trieu.md)

---

## 1. Định nghĩa & Yêu cầu hình học

- **Định nghĩa:** Đường nối **ảo** biểu đạt vị trí chính giữa làn đường, thể hiện hướng đi của làn và mối quan hệ kết nối giữa các làn với nhau.
- **Dạng gán nhãn:** Đường (`polyline`).
- **Hướng điểm:** Thứ tự điểm bắt buộc **khớp với hướng xe chạy** thực tế của làn đường.

![Minh họa đường tâm làn](../assets/diagrams-vi/spec-lane-intro.svg)

---

## 2. Bảng thuộc tính `Lane` (Mục 2.1.2)

| Thuộc tính | Giá trị / Loại | Mô tả & Quy tắc nhận diện | Minh họa |
| :--- | :--- | :--- | :--- |
| `lane_id` | Tự động (`0, 1, 2...`) | Tự sinh sau khi vẽ | — |
| `direction` | `Một chiều` (`单向`) / `Hai chiều` (`双向`) | Hướng lưu thông của làn | — |
| `type` | **Làn thường** (`普通车道`) | Làn xe cơ giới thông thường | — |
| `type` | **Làn thủy triều** (`潮汐车道`) | Làn đổi hướng theo lưu lượng, biên thường là 2 cặp vạch đứt kép vàng | ![Làn thủy triều](../assets/diagrams-vi/spec-lane-tidal.svg) |
| `type` | **Làn biến đổi** (`可变车道`) | Chủ yếu tại nút giao, có chữ *"可变车道"* hoặc vạch răng cưa | ![Làn biến đổi](../assets/diagrams-vi/spec-lane-variable.svg) |
| `type` | **Làn khẩn cấp** (`应急车道`) | Làn lưu thông/dừng đỗ khẩn cấp | — |
| `type` | **Làn xe phi cơ giới** (`非机动车道`) | Dành riêng cho xe phi cơ giới và xe máy | ![Làn xe phi cơ giới](../assets/diagrams-vi/spec-lane-nonmotor-emerg.svg) |
| `type` | **Làn dành riêng cho xe buýt + Vịnh xe buýt `(V1.2 / V1.6)`** (`公交专用车道+公交港湾`) | Làn xe buýt độc lập (2 bên vạch đứt vàng, chữ *"公交专用车道"* / *"BUS"*, hoặc biển xanh xe buýt), **làn hỗn hợp xe buýt + phi cơ giới (`3.1.4 (17)` `V1.6`)** và **toàn bộ phần vịnh dừng xe buýt ở Mục 3.3** | ![Làn xe buýt 1](../assets/diagrams-vi/spec-lane-bus.svg) |
| `type` | **Làn chờ** (`等待车道`) | Làn khu chờ rẽ trái/đi thẳng/rẽ phải tại nút giao | — |
| `type` | **Làn khu vực không vạch** (`无线区域车道`) | Dùng cho các đường nối trong vùng không vạch của kịch bản `N biến M`, **`1 biến N` và `N biến 1` `(V1.5)`** | — |
| `type` | **Làn khu vực không vạch trước trạm thu phí** (`收费站前无线区域车道`) | Đoạn không vạch dẫn vào/ra trạm thu phí | — |
| `type` | **Làn tàu điện (nước ngoài)** (`海外有轨电车车道`) | Chỉ gán khi có **cách ly vật lý** với làn cơ giới (áp dụng cả Hồng Kông) | ![Làn tàu điện](../assets/diagrams-vi/spec-lane-tram-ultrawide.svg) |
| `type` | **Làn xe taxi (nước ngoài)** (`海外出租车道`) | Làn dành riêng cho taxi | — |
| `type` | **Làn dành riêng cho xe cảnh sát (nước ngoài)** (`海外警车专用道`) | Làn dành riêng cho xe cảnh sát | — |
| `type` | **Làn siêu rộng không vạch (nước ngoài)** (`海外无线超宽车道`) | Áp dụng theo **Mục 3.7 `(V1.5)`** cho khu vực không vạch **`≥ 6 m`** *(đoạn `< 6 m` đổi sang `Làn thường` ở `V1.5`)* | ![Làn siêu rộng không vạch](../assets/diagrams-vi/spec-lane-tram-ultrawide.svg) |
| `type` | **Khác** (`其他`) | Không thuộc các loại trên | — |

---

## 3. Quy tắc chung & Quy tắc Topo (Mục 3.1.4)

1. **Tính đầy đủ:** Gán toàn bộ tâm làn trong vùng hợp lệ (nhìn thấy rõ → gán trực tiếp; che khuất một phần nhưng suy luận liên tục được → suy đoán bù; che kín không có căn cứ → không gán).
2. **Ngưỡng bề rộng:** Bề rộng làn **`≥ 2.5 m`** *(trừ làn khẩn cấp, phi cơ giới, xe máy)*.
3. **Thi công tạm thời:** Làn bị cọc tiêu ngăn nhưng vẫn lưu thông bình thường → **vẫn gán**; làn bị rào kín không thể đi → **không gán**.
4. **Ngắt đoạn & bắt dính (Topo):**
   - Ngắt đoạn tại vị trí **đổi thuộc tính** hoặc **tách/nhập topo**.
   - Hai đoạn trước và sau phải **dùng chung đúng 1 tọa độ điểm (snap khớp)** tại chỗ ngắt.
   - Góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`**.
5. **Số tâm làn:** Trừ làn phi cơ giới, bên trong nút giao và vị trí biến đổi số làn, mỗi làn chỉ có duy nhất **1** đường tâm làn khớp đầu–cuối thực tế.
6. **Quy tắc nối `1 biến N` / `N biến 1` (`V1.1`):**
   - **Cấm nối:** Tâm làn khẩn cấp với bất kỳ loại làn nào khác; tâm làn cơ giới với tâm làn phi cơ giới.
   - **Cho phép nối:** Cùng loại với nhau; làn loại khác với làn thường (trừ trường hợp cấm trên).

   ![Kết nối topo 1 biến N và quy tắc cấm nối làn khẩn cấp](../assets/diagrams-vi/lane-topo-1-to-n-emergency.svg)

7. **Làn mở rộng / thu hẹp dần:** Điểm kết thúc đoạn biến đổi là nơi vạch biên bắt đầu song song hướng đường:
   - Sau biến đổi **`≥ 6 m`**: chia đều gần `3 m`/làn ($N = \lfloor W/3 \rfloor$).
   - Sau biến đổi **`< 6 m`**: không tách, nối `1-1`.

   ![Mở rộng bề rộng làn >= 6m và < 6m](../assets/diagrams-vi/lane-width-expand-6m.svg)

8. **Khu vực không vạch `N → N` (số làn không đổi) (`V1.1`):**
   - Thuộc tính trước/sau **giống nhau** → **không ngắt đoạn**, vẽ 1 đường liên tục. *(Lưu ý: Ảnh cũ tại Mục 4 trang 82 có vẽ ngắt đoạn gán `Làn khu vực không vạch`, cần ưu tiên quy tắc mới V1.1 này hoặc xác nhận QA.)*
   - Thuộc tính **thay đổi** → ngắt đoạn; vùng không vạch **ưu tiên gán loại làn cơ giới đặc biệt** (xe buýt / thủy triều / biến đổi).

   ![Khu vực không vạch N sang N cùng loại vs đổi loại](../assets/diagrams-vi/lane-lineless-n-to-n.svg)

9. **Khu vực không vạch `N → M`, `1 → N` và `N → 1` (`V1.1` / cập nhật `V1.5`):**
   - Kịch bản `N → M` ($N \ne M$): nối tất cả các cặp khả dĩ; đoạn nối trong vùng không vạch gán **`Làn khu vực không vạch`**.
   - **Cập nhật `V1.5` (`3.1.4 (10)`):** Trong kịch bản **`1 → N` và `N → 1`**, các đoạn đường tâm nằm trong khu vực không vạch **cũng bắt buộc gán `Làn khu vực không vạch` (`无线区域车道`)**.

   ![Kịch bản khu vực không vạch N biến M nối đủ cặp](../assets/diagrams-vi/lane-lineless-n-to-m.svg)
   ![Sơ đồ thay đổi Spec V1.5: 1->N/N->1 không vạch và Làn siêu rộng < 6m vs >= 6m](../assets/diagrams-vi/v15-lane-wireless-and-ultrawide.svg)

10. **Thông số hình học khi tách `1 → 2` / nhập `2 → 1`:** Cách vạch làn bên cạnh **`> 1.3 m`**, chiều dài đoạn tách/nhập **`< 90 m`**.
11. **Nhiều làn nhập vào:** Có vạch phân tách giữa các làn → nhập từng điểm riêng; không có vạch phân tách → gộp thành `1` đường rồi mới nhập vào làn chính.
12. **Tiếp giáp với nút giao & vạch dẫn hướng (`Mục 3.1.4 (11–12, 16)`, `Mục 3.13` — `V1.4`):**
    - Đường tâm làn phải được vẽ tới vị trí nút giao (kể cả khi trước/sau nút giao không có vạch làn) để bảo đảm kết nối nút giao hoàn chỉnh (`3.1.4 (11.1)`).
    - **Đi vào nút giao (`3.1.4 (11.2)`):** Vẽ tới **`Stopline`**, **không được vượt quá `Stopline`** *(ngoại trừ `Làn khu chờ`)*.
    - **Đi ra khỏi nút giao (`3.1.4 (11.3)`):** Kéo dài **tề biên (căn thẳng hàng)** với mép của **`Mặt nút giao`**.
    - **Bên trong `Mặt nút giao` (`3.13` `V1.4`):**
      - *Mặt nút giao chữ T (`丁字路口面`):* Khi vạch biên trái và phải của làn bên trong đầy đủ → vẽ `Lane` **bình thường, không cần ngắt đoạn**.
      - *Mặt nút giao thường (`常规路口面`):* Ngoại trừ **`Làn khu chờ`** (`待行区车道`), **KHÔNG vẽ bất kỳ `Lane` nào khác**.
    - **Không** gán `Lane` bên trong vạch dẫn hướng nút giao và vạch dẫn hướng xe phi cơ giới đi ngang.

    ![Tiếp giáp Lane với Mặt nút giao, phạm vi 3 cạnh và nút giao chữ T vs thường (V1.4)](../assets/diagrams-vi/v14-intersection-lane-scope.svg)

13. **Làn hỗn hợp Xe buýt + Xe phi cơ giới (`Mục 3.1.4 (17)`, `V1.6` bổ sung):** Khi xe buýt và xe phi cơ giới dùng chung một làn đường (trên cùng làn có cả ký hiệu/chữ `BUS` và hình xe đạp) → đường tâm làn bắt buộc gán **`Làn dành riêng cho xe buýt`** (`公交车专用道`). *(Đối chiếu thêm `Case 4.3`: khi làn thường và làn chuyên dụng cùng xuất hiện trên 1 làn → ưu tiên gán **`Làn thường`**.)*

---

## 4. Quy tắc `Lane` theo từng kịch bản đặc biệt

### 4.1 Làn quay đầu chuyên biệt (`Mục 3.2`, `V1.2`)
- Kết nối topo với tâm làn khác; đối diện nhiều làn cũng chỉ vẽ **1 làn quay đầu**.
- **`(V1.2)`** Cấm xung đột luật giao thông: **cấm quay đầu** qua vạch liền đơn / vạch liền kép; vạch kép liền–đứt chỉ được quay đầu từ phía **nét đứt**.

![Làn quay đầu chuyên biệt và quy tắc cấm xung đột luật giao thông](../assets/diagrams-vi/lane-uturn-rules.svg)

### 4.2 Vịnh dừng xe (`Mục 3.3`, `V1.2`)
- **`(V1.2)`** Tâm làn biểu diễn vịnh xe buýt gán loại **`Làn dành riêng cho xe buýt + Vịnh xe buýt`**.
- **Vịnh dừng khẩn cấp:** Không vẽ tâm làn.
- **Vịnh dừng nằm ngoài làn phi cơ giới:** Vạch ngăn là **nét đứt** → vẽ nối thông vào vịnh, ngắt làn phi cơ giới trước/sau chỗ chuyển làn; vạch ngăn là **nét liền** → không vẽ tâm làn vào vịnh. Nếu song song mở thẳng không tách nhập → không tạo topo.

![Vịnh dừng xe buýt nằm ngoài làn xe phi cơ giới: nét đứt vs nét liền](../assets/diagrams-vi/lane-bus-bay-nonmotor.svg)

### 4.3 Đường có chỗ đỗ xe & Làn siêu rộng không vạch nước ngoài (`Mục 3.4`, `3.7`, cập nhật `V1.5`)
- **Đường không vạch siêu rộng (`Mục 3.7`, `V1.5`):**
  - **Không vẽ vạch ảo:** Chỉ gán `Border`/`Roadedge` thực tế hiện hữu.
  - **Ngưỡng `≥ 6 m` → `Làn siêu rộng không vạch nước ngoài`:**
    - Hai chiều rộng `≥ 6 m`: chia đôi ranh giới hai chiều ở giữa, mỗi bên chia đều `≥ 3 m`/làn, hướng **Một chiều**, loại **`Làn siêu rộng không vạch nước ngoài`**.
    - Hai chiều có 1 bên `≥ 6 m` hoặc một chiều `≥ 6 m`: chia đều phần `≥ 6 m` với mỗi làn `≥ 3 m`, hướng **Một chiều**, loại **`Làn siêu rộng không vạch nước ngoài`**.
  - **Thay đổi mới `V1.5` — Ngưỡng `< 6 m` → `Làn thường` (`普通车道`):**
    - Đường **2 chiều** tổng khu xe cơ giới **`< 6 m`**: vẽ `1` đường tâm, loại **`Làn thường`**, hướng **Hai chiều**.
    - Đường **1 chiều** khu xe cơ giới **`< 6 m`**: vẽ `1` đường tâm, loại **`Làn thường`**, hướng **Một chiều**.
- **Kịch bản có chỗ đỗ xe (`Mục 3.7`, cập nhật `V1.5`):**
  - **Không tính khu đỗ xe vào vị trí đặt tâm làn** — đặt `Lane` chính giữa phần mặt đường lưu thông thực tế (từ `border` trung tâm / mép đường bên kia tới vạch biên chỗ đỗ xe hoặc mép hông/bánh xe của dãy xe đỗ). **Chỗ đỗ xe không vẽ tâm làn.**
  - **Tính tổng bề rộng phía có chỗ đỗ (bao gồm cả bề rộng chỗ đỗ):**
    - Tổng rộng **`< 6 m`** (`V1.5`): đặt `Lane` giữa phần không tính chỗ đỗ, gán **`Làn thường`** *(thay cho quy tắc cũ `> 3.5 m` ở V1.2–V1.4)*.
    - Tổng rộng **`≥ 6 m`** (`V1.5`): đoạn có chỗ đỗ vẽ giữa phần không tính chỗ đỗ và gán **`Làn siêu rộng không vạch nước ngoài`**; tại nơi **chỗ đỗ kết thúc** tạo kết nối topo **`1 tách nhiều`** chia đều `3 m`/làn cho đoạn rộng phía sau.

  ![Vị trí Lane có chỗ đỗ xe < 6m](../assets/diagrams-vi/lane-parking-split-ge6m.svg)
  *Chú thích ảnh thực tế: Đường tâm làn (mũi tên xanh lá) đặt chính giữa khoảng từ ranh giới chỗ đỗ xe tới vạch làn đường bên trái (không tính phần khu đỗ xe).*

  ![Sơ đồ tách topo 1 sang nhiều khi hết chỗ đỗ W >= 6m](../assets/diagrams-vi/lane-parking-split-ge6m.svg)

- **Đường thường có chỗ đỗ (`Mục 3.4` & `Mục 4`):**
  - Bề rộng phần làn lưu thông `W ≥ 3 m` và khe hở giữa ô đỗ `H < 10 m`: tách thành 2 làn; `W < 3 m`: giữ `1` làn thường.
  - Dãy ô đỗ ven lề bản thân rộng `< 3 m` hoặc đường có bồn hoa ngăn cứng chỉ còn 1 làn chạy → **bỏ qua chỗ đỗ**, không gộp thành làn siêu rộng.

### 4.4 Vòng xuyến (`Mục 3.5`, `V1.2` / `V1.4` / Case `V1.5`)
- **Trong vòng xuyến (`3.5 (1.1, 2.1)`):** Có ít nhất **1 bên** vạch làn → gán tâm làn; nếu vạch làn mòn → gán tâm làn khi phần còn nhìn thấy **`> 40%`** chu vi (hoặc có ký hiệu/đảo dẫn hướng xác nhận). **Lưu ý `V1.4` & Case `V1.5` (vd Khải Hoàn Môn — Pháp):** Chỉ vẽ tâm làn bên trong vòng xuyến khi thực tế **có vạch sơn mặt đường** và các làn được phân tách đạt bề rộng thông thường (**khoảng `2.5–3 m`**); với **vòng xuyến siêu lớn không có vạch làn**, **KHÔNG vẽ `Lane`** bên trong *(phân biệt rõ, không áp dụng quy tắc `Làn siêu rộng không vạch` Mục `3.7`)*.
- **Khép kín & ưu tiên:** Tâm làn trong vòng xuyến **không nối khớp (`不挂接`)** với tâm làn ngoài vòng xuyến; nối thành vòng tròn khép kín *(trừ khi bị vạch đi thẳng cắt qua)*; **ưu tiên tâm làn trong vòng xuyến** khi xung đột với làn ra/vào.
- **Ra/vào vòng xuyến:** Đủ 2 bên vạch → gán bình thường; chỉ có 1 bên vạch → áp dụng quy tắc làn siêu rộng + số làn trước/sau ngựa vằn, ngắt theo vạch làn ngắn hơn, **không nối/không topo**.
- **Không đè lên khu vực dẫn hướng.**
- **Nhánh rẽ phải vòng xuyến:** Khoảng cách tới vạch vòng xuyến ngoài cùng **`< 4 m`** → vẽ `1` tâm làn ở giữa nối cả hai; **`> 4 m`** → vẽ tách riêng liên tục, không ngắt.

![Nhánh rẽ phải vòng xuyến: khoảng cách < 4m vs > 4m](../assets/diagrams-vi/lane-roundabout-right-turn.svg)

### 4.5 Trạm thu phí (`Mục 3.6`)
- Đoạn vào/ra không vạch → suy đoán bù tâm làn, gán **`Làn khu vực không vạch trước trạm thu phí`**, nối thành **instance dài liên tục** với tâm làn trong trạm.
- Mở rộng lối vào / thu hẹp lối ra: nối `1-1` instance dài theo **"nguyên tắc gần nhất"** (góc kẹp nhỏ nhất), các làn dư nối topo theo nguyên tắc gần nhất.

### 4.6 Khu chờ, Đường chính–phụ, Đường cấp thấp (`Mục 3.8–3.10`)
- **Khu chờ ô tô (`3.8`):** Tâm làn xuyên qua vạch ngựa vằn nối với tâm làn ngoài nút giao, **ngắt đoạn và kết thúc tại vạch dừng** của khu chờ.
- **Đường chính–phụ không vạch (`3.9`):** Nối ngang ở chính giữa hai mép đường nhánh nối, snap vào tâm làn hai bên, hướng từ đường xe Ego sang đường phụ, gán **`Làn thường hai chiều`**.
- **Đường cấp thấp (`3.10.1`):**
  - Rộng `< 6 m` → `1` làn hai chiều; rộng `> 6 m` → `2` làn **một chiều** (`单向双车道`).
  - Đoạn đổi bề rộng dài `< 60 m` giữ nguyên; `> 60 m` mới nối topo `1 ↔ 2`.
  - Không vẽ `Lane` trên mặt đường chưa trải mặt (đường đất).
  - Đường nhánh (ngưỡng dài `10 m`, rộng `≥ 2.5 m`): vẽ song song mép đường, **không cần nối topo**.

### 4.7 Thi công, Vạch ngựa vằn, Tàu điện, Xe máy Brazil (`Mục 3.11–3.15`, `4`)
- **Thi công (`3.11.2`, `V1.1`):**
  - Một phần làn bị chặn: vạch ngăn làn bên cạnh là **nét đứt** (hoặc nét liền nhưng có biển báo chuyển làn rõ) → chuyển làn sang làn đi được; vạch ngăn là **nét liền** và không có biển chỉ dẫn → cho phép **cụt đầu**.
  - Toàn tuyến bị rào kín (hoặc cọc tiêu/rào nước bít đường) → **ngắt cụt** ngang cạnh ngắn vạch làn/mép đường, không chuyển sang đường khác.
- **Vạch ngựa vằn không topo (`3.12`):** `1` hoặc `2` vạch ngựa vằn không rẽ trái/phải (và nhánh rẽ phải riêng) → `Lane` **xuyên qua liên tục, không ngắt** và không gán Mặt nút giao. **Ngoại lệ `> 7 m`:** nếu khoảng cách giữa `2` vạch ngựa vằn **`> 7 m`** và ở giữa có vạch làn thực tế → xử lý như `2` kịch bản `1` vạch qua đường độc lập. *(Đối chiếu `300-10`: bản cũ gán 2 vạch ngựa vằn + phần giữa thành Mặt nút giao và ngắt đoạn `Lane`.)*

![Đường cấp thấp ngưỡng 60m và Thi công chắn một phần làn](../assets/diagrams-vi/lane-lowgrade-and-construction.svg)
- **Vạch dừng kép + khu chờ xe phi cơ giới trước ngã 4 (`Q&A`):** `Lane` **dừng tại `Stopline` xe cơ giới**, không vẽ qua khu chờ xe phi cơ giới hay vào trong ngã 4.
- **Làn tàu điện (`3.14`):** Chỉ gán `Làn tàu điện nước ngoài` khi có cách ly vật lý; dùng chung làn cơ giới hoặc trong khu cấm dừng → gán **`Làn thường`**.
- **Làn xe máy Brazil (`3.15`, `V1.1`):** **Không** vẽ `Lane` bên trong.
- **Bổ sung `Spec V1.6` & `Case V1.5` (`海外案例补充`):**
  - **Trùng ký hiệu loại làn trên cùng 1 làn:** Xe buýt + Phi cơ giới → **`Làn dành riêng cho xe buýt`** *(đã chính thức luật hóa ở `Spec V1.6 Mục 3.1.4 (17)`)*; Làn thường + Làn chuyên dụng → ưu tiên **`Làn thường`**.
  - **Đỗ xe hai bên khiến phần chạy ở giữa `< 2.5 m` (vd `~2.2 m`):** Nếu thực tế vẫn lưu thông được → vẽ `Border` biên chỗ đỗ hai bên và vẽ `Lane` theo chiều lưu thông thực tế (`Một chiều`/`Hai chiều`).
  - **Làn xe phi cơ giới 2 chiều có vạch đứt ở giữa (`双向的非机动车道`):** Có vạch đứt giữa + 2 mũi tên ngược chiều hai bên → vẽ **1 dây `Làn xe phi cơ giới` (`Hai chiều`) ở chính giữa**, vạch đứt ở giữa vẫn vẽ `Border` bình thường.
  - **Khu vực dừng khẩn cấp (`紧急停靠带`):** **Không** vẽ `Lane` bên trong (vẫn vẽ `Border` và `Roadedge` bình thường). *Phân biệt với **Làn dừng khẩn cấp dọc cao tốc kiểu Pháp (`欧洲S弯`, `12-28`)** có vạch liền phải đứt quãng định kỳ:* nối liền vạch biên thành `1` dây `Nét liền` và **CÓ vẽ `Lane` loại `Làn khẩn cấp`** ở giữa vạch liền đó và `Roadedge` phải.
  - **Nút giao đặc biệt kiểu Châu Âu (`欧洲S弯 — 特殊的交叉口`, `12-28`):** **KHÔNG vẽ Mặt nút giao**; các làn đi thẳng đường chính chạy liên tục, còn đầu **làn chờ rẽ trái riêng** (dừng ở `Stopline` ngang) và đầu **nhánh phụ đi vào** (dừng ở vạch nét đứt trên tiểu đảo tam giác) **để ngắt rời, KHÔNG nối chuyển làn**.
- **Thiếu đám mây điểm (`Mục 4`):** Kéo `Lane` bằng cạnh ngắn của vạch làn bên cạnh, không cần ngắt đồng bộ.

---

## 5. Mẹo thao tác trên web (SOP) & Đối chiếu `300-10 v3.2.1`

- **Sinh `Lane` nhanh bằng phím `K` (`Generate Lane`):** Để hiệu quả nhất, **chưa vội ngắt nhỏ `Border` biên** trong lúc đang sinh `Lane`. Bấm `K` → giữ `Ctrl` + click `Border` trái (thả `Ctrl`) → giữ `Ctrl` + click `Border` phải (thả `Ctrl`) để tự tạo `Lane` ở giữa.
- **Vẽ thủ công / tái sử dụng:** Dùng `Polyline` (`L`), hoặc với đoạn thẳng dài có thể **copy 1 `Border`**, dời vào chính giữa làn, bấm **`H`** bám cao độ rồi đổi thuộc tính thành `Lane`.
- **Thứ tự vẽ với `Roadedge`:** Nếu `Roadedge` đồng thời là biên của `Lane`, **vẽ `Roadedge` trước** rồi mới vẽ `Lane`.
- **Thiết lập mặc định:** Luôn **TẮT `F3`** (chỉ bật tạm khi snap đầu–cuối topo) và **BẬT `R`** (khóa kéo cả đường).
- **Đối chiếu `300-10 v3.2.1`:** Bản `300-10` dùng mã số `0..8, 99` (chi tiết xem [`07-bang-thuoc-tinh-nhanh.md`](07-bang-thuoc-tinh-nhanh.md#1-lane--đường-tâm-làn-polyline-khớp-hướng-xe-chạy)); chưa có 4 loại làn đặc thù nước ngoài (`tàu điện`, `taxi`, `cảnh sát`, `siêu rộng không vạch`) và ở `300-10` vịnh xe buýt chưa gộp chung thuộc tính với làn xe buýt như `V1.2`.
