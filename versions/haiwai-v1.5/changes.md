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

## 2. Mục bổ sung mới từ `海外案例补充` (`V1.4` `12-10` & `V1.5` `12-17`)

### 2.1 Ký hiệu mặt đường đặc biệt (`地面标识 — 不太常规的`)
1. **Khu cấm dừng hình tròn giữa ngã tư:** Vòng tròn có gạch chéo bên trong đặt tại trung tâm giao lộ → vẽ **đa giác hình tròn bám dọc viền ngoài** (ngược kim đồng hồ), gán **`Khu vực cấm dừng đỗ` (`禁停区`)**.
2. **Đảo dẫn hướng viền kép (hai mép vạch song song):** Đa giác `Vùng đảo dẫn hướng` bọc theo **mép trong**, đồng thời vẽ **`Border`** cho cả hai đường viền biên.
3. **Ký hiệu người đi bộ / xe đạp có khung tam giác bao ngoài:** Chỉ vẽ khung chữ nhật sát hình người / xe đạp, **bỏ qua khung tam giác ngoài**.
4. **Mũi tên / vạch thi công bị gạch chéo (`×`):** Xử lý đúng theo hiện trạng bỏ qua/thi công, không gán nhầm như mũi tên hoạt động bình thường.
5. **Ký hiệu đặc thù Úc & nước ngoài:** Gồm vạch ngựa vằn kiểu Úc, khu cấm dừng kiểu Úc và khu cấm dừng zíc-zắc ven lề nước ngoài.

### 2.2 Nút giao (`路口`)
1. **Nút giao chữ nhất (`一字`) cấm rẽ trái/phải:** Dù có đèn giao thông / vạch dừng, nếu cấm rẽ hai bên *(kể cả trường hợp chỗ mở chỉ dẫn vào tòa nhà/khuôn viên, không phải đường công cộng)* → **KHÔNG vẽ Mặt nút giao**, nối thẳng đường tâm `Lane`.
2. **Phân biệt Ngã ba 3 nhánh (`三叉路口`) vs Ngã ba chữ T (`丁字路口`):** Khi cả 3 nhánh đều là đường một chiều và hướng dòng không khớp cấu trúc nhập/tách thuận dòng của chữ T → gán **`Mặt nút giao thường` (`普通路口`)** *(không gán chữ T)*.
3. **Nút giao siêu lớn nước ngoài (`海外超大路口`):** Vẽ **một `Mặt nút giao` duy nhất** bao trọn toàn bộ phạm vi nút giao lớn.

### 2.3 Vòng xuyến siêu lớn không vạch (`超大环岛 — 法国凯旋门`)
- Trường hợp vòng xuyến cực rộng kiểu **Khải Hoàn Môn (Pháp)** hoàn toàn **không có vạch kẻ làn** bên trong vòng xuyến → **KHÔNG vẽ đường tâm `Lane`** bên trong vòng xuyến *(phân biệt rõ, **không** áp dụng quy tắc `Làn siêu rộng không vạch` Mục `3.7` cho lòng vòng xuyến)*.

![Sơ đồ bổ sung Case V1.5: Khu cấm dừng tròn, Đảo viền kép, Ngã ba 1 chiều & Vòng xuyến siêu lớn](../../assets/diagrams-vi/v15-special-cases-markers-junctions.svg)

---

## 3. Mục bãi bỏ / giữ nguyên & Ghi chú SOP Web

- **Mục bãi bỏ:** Quy định gán `Làn siêu rộng không vạch` cho đoạn đường không vạch rộng `3.5 m < W < 6 m` (kể cả kịch bản chỗ đỗ tổng bề rộng `< 6 m`) chính thức được thay thế bằng **`Làn thường`** theo `V1.5`.
- **Giữ nguyên theo bản nền `V1.4`:** Toàn bộ các mục còn lại (`1`, `2`, `3.1.1–3.1.3`, `3.1.5–3.1.8`, `3.2–3.6`, `3.8–3.15`, `Goodpolygon`) giữ nguyên theo [`versions/haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md).
- **Lưu ý lệch phiên bản với SOP Web (`海外标注作业SOP`, sửa lần cuối `2026-12-09`):** SOP Web chưa cập nhật theo `V1.4`/`V1.5` (ví dụ Mục `3.8.3` vẫn ghi đỉnh `0` của Đảo dẫn hướng theo hướng quỹ đạo cũ). Khi có mâu thuẫn về quy tắc gán nhãn, **luôn ưu tiên Spec `V1.5` + bản nền `V1.4`**.
