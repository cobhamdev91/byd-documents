# Thay đổi Quy chuẩn Nước ngoài `V1.5` (Delta so với Bản nền `V1.4`)

> **Bản nền (`Baseline`):** [`versions/haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md) (`2026-12-15`)
> **Nguồn cập nhật:** Feishu Wiki `海外标注规范V1.5中英文对照版` (`2026-12-16`) & `海外案例补充 V1.4–V1.5` (`2026-12-10` / `2026-12-17`)
> **Quay lại:** [Trang chủ](../../README.md) | [Mục lục V1.5](README.md) | [Sổ tay Lane](../../guides/01-lane.md) | [Sổ tay RoadMarker](../../guides/05-roadmarker.md)

---

## 1. Mục sửa đổi / thay thế luật (`V1.4 → V1.5`)

| Mục Spec | Quy định cũ (`V1.4`) | Quy định mới (`V1.5` — `2026-12-16`) | Lưu ý thực hành |
| :--- | :--- | :--- | :--- |
| **`3.1.4 (10)`**<br>Khu vực không vạch `Lane` | Chỉ nêu rõ gán `Làn khu vực không vạch` (`无线区域车道`) cho các đoạn nối giao cắt trong kịch bản **`N → M`** ($N \ne M$). | Mở rộng bắt buộc cho cả kịch bản **`1 → N` và `N → 1`**: các đoạn đường tâm nằm trong vùng không vạch cũng phải gán loại **`Làn khu vực không vạch`** (`Wireless Area Lane`). | Kiểm tra lại các đoạn tách `1 → N` / nhập `N → 1` không có vạch sơn (vd cuối đoạn đỗ xe, chỗ mở rộng làn). |
| **`3.7`**<br>Đường không vạch **`< 6 m`** | Đường không vạch rộng `3.5 m < W < 6 m` (cả 1 chiều và 2 chiều) gán `Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道`). | **Đổi sang `Làn thường` (`普通车道`)**:<br>• Đường **2 chiều** tổng khu xe cơ giới **`< 6 m`**: vẽ `1` đường tâm, loại **`Làn thường`**, hướng **Hai chiều**.<br>• Đường **1 chiều** khu xe cơ giới **`< 6 m`**: vẽ `1` đường tâm, loại **`Làn thường`**, hướng **Một chiều**. | Chỉ kích hoạt `Làn siêu rộng không vạch` khi bề rộng đạt ngưỡng **`≥ 6 m`** (hoặc phía có chỗ đỗ tính gộp `≥ 6 m`). |
| **`3.7`**<br>Kịch bản có **chỗ đỗ xe** (`V1.5`) | Tổng rộng (gồm chỗ đỗ) `< 6 m` nhưng phần không tính chỗ đỗ `> 3.5 m` → gán `Làn siêu rộng không vạch`. | Phân tách rạch ròi theo **tổng bề rộng phía có chỗ đỗ (tính gồm cả chỗ đỗ)**:<br>• **`< 6 m`**: đặt `Lane` chính giữa phần **không tính chỗ đỗ**, gán **`Làn thường`**.<br>• **`≥ 6 m`**: đặt `Lane` chính giữa phần **không tính chỗ đỗ**, gán **`Làn siêu rộng không vạch`**.<br>• Chỗ đỗ xe vẫn **không** vẽ `Lane`. | Đo tổng bề rộng tính cả bề rộng ô/dãy xe đỗ trước khi chọn loại `Lane`; vị trí đặt dây vẫn căn giữa phần làn lưu thông thực tế. |

### Chi tiết quy tắc Mục `3.7` hiện hành (`V1.5`)
- **Điều kiện kích hoạt `Làn siêu rộng không vạch` (`≥ 6 m` không vạch làn):**
  1. Đường 2 chiều có tổng khu xe cơ giới `≥ 6 m`, không có vạch làn xác định chính xác tâm làn.
  2. Đường 2 chiều có một hoặc cả hai chiều rộng `≥ 6 m` không có vạch làn ở chiều đó.
  3. Đường 1 chiều tổng bề rộng `≥ 6 m` không có vạch làn.
- **Vạch làn & Mép đường (`Border` / `Roadedge`):** Chỉ gán theo thực tế hiện hữu, **không** vẽ vạch ảo.
- **Đường tâm (`Lane`) khi `≥ 6 m`:**
  - Đường 2 chiều `> 6 m` không vạch: tách ranh giới hai chiều ở chính giữa, rồi mỗi bên chia đều tâm làn với bề rộng mỗi làn **`≥ 3 m`**, loại **`Làn siêu rộng không vạch`**, hướng **Một chiều**.
  - Đường 2 chiều có 1 bên `≥ 6 m` hoặc đường 1 chiều `≥ 6 m`: chia đều phần `≥ 6 m` với bề rộng mỗi làn **`≥ 3 m`**, loại **`Làn siêu rộng không vạch`**, hướng **Một chiều**.

![Sơ đồ thay đổi Spec V1.5: 1->N/N->1 không vạch và Làn siêu rộng < 6m vs >= 6m](../../assets/diagrams-vi/v15-lane-wireless-and-ultrawide.svg)

---

## 2. Mục bổ sung mới từ `海外案例补充` (`V1.0–V1.5`, cập nhật `2026-12-17`)

### 2.1 Phạm vi & Tính hợp lệ (`标注范围` / `任务有效性`)
1. **Xe thu thập vi phạm luật giao thông (`采集车违规行驶`):** Ví dụ mặt đường chỉ cho rẽ phải nhưng xe thu thập rẽ trái → **Task không hợp lệ (`任务无效`)**.
2. **Loại trừ bằng `Goodpolygon`:** (a) vị trí đầu/cuối thiếu point cloud không đầy đủ → cắt gọn cho vuông vắn; (b) **làn đối diện tổng thể mờ không rõ** (`对向整体模糊`) → chỉ gán chiều có quỹ đạo; (c) **mép đường bị đứt đoạn nghiêm trọng khó suy đoán bù** (`断续严重`) → bỏ phần mờ, loại trừ bằng `Goodpolygon`; (d) **vùng bản đồ nền bị méo/vặn xoắn** (`点云底图扭曲`) → không gán, loại trừ bằng `Goodpolygon`.

### 2.2 Vạch làn đường (`Border`)
1. **Vạch giảm tốc dọc đặc thù nước ngoài (`海外特有的纵向减速线`):** Ký hiệu tam giác cách đều nằm phía ngoài vạch nét đứt → gán **`Vạch giảm tốc dọc`** (`纵向减速线`).
2. **Vạch làn đổi nhiều màu (`颜色变化较多的车道线`):** Ngắt đoạn tại mỗi điểm đổi màu, gán đúng màu thực tế.
3. **Vạch cũ bị mòn (`磨损的旧线`):** Vẫn gán bình thường thuộc tính **`Vạch cũ / vạch bỏ qua`** (`旧线`).
4. **Vạch liền kép đứt đoạn kiểu Úc (`海外双实线案例`):** Hai vạch liền giữa đường ngược chiều bị ngắt → vẽ dừng ở đúng chỗ đứt, **KHÔNG** nối qua khoảng hở.
5. **Đường 2 chiều `< 6 m`:** Thứ tự điểm khi vẽ `Border` **đi theo hướng quỹ đạo xe thu thập**.
6. **Vạch bị gạch chéo (`×`) do thi công:** **KHÔNG** vẽ dấu `×`; vẽ đường liền theo thực tế với thuộc tính **`Vạch cũ`** (`旧线`).
7. **Đảo dẫn hướng viền kép & vạch ngang trong đảo dẫn hướng gần nút giao:** Vẽ `Border` cho **cả hai đường viền** (ngắt tại điểm đổi đơn ↔ kép); **không vẽ** vạch nằm vuông góc với hướng đường bên trong đảo dẫn hướng gần nút giao (`导流面与道路方向垂直的线不制作`).

### 2.3 Mép đường (`Roadedge`)
1. **Dải phân cách gần nút giao có cao độ thay đổi ở đoạn giữa:** Gán liền thành **1 dây** loại **`Mép đường có thay đổi cao độ`** (`Height-varying curb`).
2. **Vật cản/lan can/bó vỉa không di dời liên tiếp sát trong mép phải:** Vẽ dọc theo mép trong dải cách ly vật lý, nối thẳng đoạn giữa.
3. **Dốc xi măng ven lề (`水泥斜坡`):** Vẽ dọc theo **ranh giới giao nhau giữa chân dốc và mặt đường**.
4. **Mép đường không cao độ ở góc cua nút giao (`路口转弯处无高度的路沿`) — Ngưỡng `≥ 3` cột cảnh báo (`警示柱`):**
   - Có **`≥ 3` cột cảnh báo** gần đó → **`Mép đường có thay đổi cao độ`** (`Height-varying curb`).
   - Có **`< 3` cột cảnh báo** hoặc **không có cột cảnh báo** → **`Mép đường phẳng`** (`Flat_curb`).
5. **Dải dừng khẩn cấp trên cao tốc (`高速紧急停靠带`):**
   - *Có cách ly vật lý:* có thể bỏ qua phần mở rộng vịnh dừng, vẽ `Roadedge` theo đường trước khi mở rộng (đoạn phẳng → `Flat_curb`, đoạn có cao độ/lan can → `Height-varying curb`).
   - *Không có cách ly vật lý (chỉ vạch kẻ):* vẽ `Border` và `Roadedge` bám theo biên ngoài đã mở rộng, nhưng **không** tạo kết nối `Lane` đi vào vùng dừng khẩn cấp.

### 2.4 Đường tâm làn (`Lane`)
1. **Trùng nhiều ký hiệu loại làn trên cùng 1 làn:**
   - **Xe buýt + Phi cơ giới** cùng xuất hiện → gán **`Làn dành riêng cho xe buýt`** (`公交专用车道`).
   - **Làn thường + Làn chuyên dụng** cùng xuất hiện → ưu tiên gán **`Làn thường`** (`普通车道`).
2. **Khu vực dừng khẩn cấp (`紧急停靠带`):** **Không** vẽ `Lane` bên trong (vẫn vẽ `Border` và `Roadedge` bình thường).
3. **Đỗ xe hai bên đường khiến phần chạy xe ở giữa `< 2.5 m` (vd `~2.2 m`):** Nếu thực tế xe vẫn lưu thông được → vẽ `Border` biên chỗ đỗ hai bên và vẽ `Lane` theo chiều lưu thông thực tế (`Một chiều` / `Hai chiều`).
4. **Làn xe phi cơ giới 2 chiều có vạch đứt ở giữa (`双向的非机动车道`):** Có vạch đứt giữa và 2 mũi tên ngược chiều hai bên → vẽ **1 dây `Lane` ở chính giữa**, loại **`Làn xe phi cơ giới`**, hướng **`Hai chiều`**; vạch đứt ở giữa vẫn vẽ `Border` bình thường.

### 2.5 Vạch dừng (`Stopline`)
1. **Rà soát phạm vi Mục `3.1.7 (5)` (`双停止线`):** Chỉ áp dụng khi có **2 vạch dừng xếp trước–sau** (xe cơ giới phía sau + xe phi cơ giới/xe cỡ lớn phía trước). Trong cả 3 tài liệu Feishu (`Spec V1.5`, `SOP`, `Case V1.5`) **không** có điều khoản cấm kéo 1 vạch dừng đơn liên tục sang làn xe phi cơ giới bên cạnh — áp dụng theo `3.1.7 (1, 3)` theo vệt sơn thực tế.
2. **Vạch dừng nước ngoài (`海外停止线`) trong nút giao / vị trí rẽ & vạch tổ hợp `đứt + liền`:** Phán đoán theo ngữ nghĩa dừng thực tế, gán **`Vạch dừng nước ngoài`** (`海外停止线`).
3. **Case vạch giảm tốc nhường đường kiểu Úc (`澳大利亚减速让行线案例`):** Vạch nét đứt ngang có ngữ nghĩa nhường đường → `Stopline` (**`Vạch giảm tốc nhường đường`**); vạch nét đứt chia làn dọc liền kề → `Border` (**`Nét đứt`**).

### 2.6 Ký hiệu mặt đường (`RoadMarker`), Nút giao (`路口`) & Vòng xuyến (`环岛`)
1. **Vạch ngựa vằn cắt ngang 2 chiều (`横穿上下行的斑马线`):** Có **2 kết cấu/phân tách rõ ràng** → vẽ **2 đa giác**; không có phân tách rõ → vẽ **1 đa giác**.
2. **Mũi tên nhập làn trái/phải (`向左合流/向右合流` — mũi tên chéo thẳng):** Hướng khung chữ nhật **theo hướng lưu thông của làn**, **không** xoay nghiêng theo thân mũi tên chéo.
3. **Các phần tử KHÔNG cần gán nhãn (`不需要标注`):** Dải ô bàn cờ/caro (`棋盘格样式`); vạch chéo xanh dày ven lề (`路侧蓝色粗斜线`); mũi tên bị **xung đột hướng** (`方向冲突`); mũi tên thi công bị **gạch chéo (`×`)** *(bỏ cả `×` lẫn mũi tên)*; mũi tên dọc/ngang **nằm cạnh/dưới ký hiệu xe đạp**.
4. **Ký hiệu người đi bộ / xe đạp đặc biệt có khung tam giác ngoài:**
   - **Người đi bộ (2 hình người trong khung tam giác):** Gộp vẽ **1 khung chữ nhật** cho cả 2 hình người (`Biển/ký hiệu người đi bộ`), **bỏ khung tam giác ngoài**.
   - **Xe đạp (trong khung tam giác):** Chỉ vẽ khung chữ nhật sát hình xe đạp bên trong, **bỏ khung tam giác ngoài**.
5. **Phân biệt `Khu vực cấm dừng đỗ` (`禁停区`) vs `nước ngoài` (`海外禁停区`):** Hình **`X` / lưới mắt võng / hình tròn gạch chéo giữa ngã tư / kiểu Úc** → **`禁停区`** *(hình tròn vẽ đa giác tròn bám viền ngoài CCW)*; đường **zíc-zắc ven lề (`折线状`)** → **`海外禁停区`**.
6. **Vạch liền nối vào vùng sơn trắng tại điểm tách/nhập làn (`实线连接白色区域`):** Kéo dài `Border` nét liền và gán vùng trắng là **`Vùng đảo dẫn hướng` (`导流面`)**. Đảo dẫn hướng có **viền kép (2 đường song song)**: đa giác bọc **mép trong**, vẽ `Border` cho cả 2 mép.
7. **Nút giao chữ nhất (`一字`) cấm rẽ trái/phải:** Dù có đèn giao thông / vạch dừng *(kể cả chỗ mở chỉ dẫn vào tòa nhà/khuôn viên, không phải đường công cộng)* → **KHÔNG vẽ Mặt nút giao**, nối thẳng `Lane`.
8. **Phân biệt Ngã ba 3 nhánh (`三叉路口`) vs Ngã ba chữ T (`丁字路口`):** Khi cả 3 nhánh đều là đường một chiều và hướng dòng không khớp cấu trúc nhập/tách thuận dòng của chữ T → gán **`Mặt nút giao thường` (`普通路口`)** *(không gán chữ T)*.
9. **Nút giao đặc biệt nước ngoài & siêu lớn (`海外超大路口`):** Có giao cắt luồng xe và vạch dừng (dạng đặc biệt) → **`Mặt nút giao đặc biệt nước ngoài`**; nút giao siêu lớn → vẽ **1 `Mặt nút giao` duy nhất** bao trọn.
10. **Vòng xuyến siêu lớn không vạch (`超大环岛 — 法国凯旋门`):** Bên trong vòng xuyến hoàn toàn **không có vạch kẻ làn** → **KHÔNG vẽ `Lane`** bên trong *(không áp dụng `Làn siêu rộng không vạch` Mục `3.7`)*.

![Sơ đồ bổ sung Case V1.5: Khu cấm dừng tròn, Đảo viền kép, Ngã ba 1 chiều & Vòng xuyến siêu lớn](../../assets/diagrams-vi/v15-special-cases-markers-junctions.svg)

---

## 3. Mục bãi bỏ / giữ nguyên & Ghi chú SOP Web

- **Mục bãi bỏ:** Quy định gán `Làn siêu rộng không vạch` cho đoạn đường không vạch rộng `3.5 m < W < 6 m` (kể cả kịch bản chỗ đỗ tổng bề rộng `< 6 m`) chính thức được thay thế bằng **`Làn thường`** theo `V1.5`.
- **Giữ nguyên theo bản nền `V1.4`:** Toàn bộ các mục còn lại (`1`, `2`, `3.1.1–3.1.3`, `3.1.5–3.1.8`, `3.2–3.6`, `3.8–3.15`, `Goodpolygon`) giữ nguyên theo [`versions/haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md).
- **Lưu ý lệch phiên bản với SOP Web (`海外标注作业SOP`, sửa lần cuối `2026-12-09`):** SOP Web chưa cập nhật theo `V1.4`/`V1.5` (ví dụ Mục `3.8.3` vẫn ghi đỉnh `0` của Đảo dẫn hướng theo hướng quỹ đạo cũ). Khi có mâu thuẫn về quy tắc gán nhãn, **luôn ưu tiên Spec `V1.5` + bản nền `V1.4`**.
