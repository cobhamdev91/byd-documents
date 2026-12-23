# Thay đổi Quy chuẩn Nước ngoài `V1.6` (Delta so với `V1.5` & Bản nền `V1.4`)

> **Bản nền (`Baseline`):** [`versions/haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md) (`2026-12-15`) · **Delta liền trước:** [`versions/haiwai-v1.5/changes.md`](../haiwai-v1.5/changes.md) (`2026-12-16/17`)
> **Nguồn cập nhật:** Feishu Wiki `海外标注规范` bản `V1.6` (`2026-12-22`, cập nhật trang `2026-12-23`, tác giả `陈丽君`) & `海外案例补充` (`2026-12-22`, mục mới `不同国家的特色场景 → 法国`)
> **Quay lại:** [Trang chủ](../../README.md) | [Mục lục V1.6](README.md) | [Sổ tay Roadedge](../../guides/03-roadedge.md) | [Sổ tay RoadMarker](../../guides/05-roadmarker.md)

---

## 1. Mục bổ sung mới (`Spec V1.6` & Case đặc thù Pháp `2026-12-22`)

### 1.1 Mục `3.1.4 (17)` — Làn hỗn hợp Xe buýt và Xe phi cơ giới (`V1.6` bổ sung)
- **Nguyên văn quy định:** `公交车与非机动车混用一个车道场景，中心线的类型赋值为【公交车专用道】。`
- **Quy tắc thực hành:** Khi trên cùng 1 làn đường xuất hiện đồng thời ký hiệu/chữ xe buýt (`BUS`) và ký hiệu xe đạp/phi cơ giới (dùng chung làn) → đường tâm làn (`Lane`) bắt buộc gán thuộc tính **`Làn dành riêng cho xe buýt`** (`公交专用车道` / `公交专用车道+公交港湾`). *(Quy định này trước đây chỉ ghi ở tài liệu Case `4.3`, nay được chính thức luật hóa vào Spec Mục `3.1.4 (17)`; đối chiếu thêm Case `4.3` dòng 2: khi `Làn thường` và `Làn chuyên dụng` cùng tồn tại → ưu tiên gán **`Làn thường`**.)*

### 1.2 Mục `3.1.6 (3)` — Hai tiểu đảo an toàn có bó vỉa cao gần nút giao (`V1.6` bổ sung)
Khi gần nút giao có tổ hợp **2 tiểu đảo an toàn nhỏ có bó vỉa cao rõ rệt** (`由两个带明显高路沿的小安全岛组合而成的场景`), xử lý dựa theo việc **mép ngoài (ngoại biên) nối giữa 2 tiểu đảo có thay đổi cao độ hay không**:
- **`3.1.6 (3a)` — Ngoại biên 2 tiểu đảo bằng phẳng, không có thay đổi cao độ** *(khoảng giữa là mặt đường nhựa phẳng ngang để lối đi bộ băng qua)*:
  - **Tách riêng 2 tiểu đảo** để gán `Roadedge` độc lập cho từng đảo.
  - Vạch qua đường (`Zebra crossing`) cắt ngang qua khe giữa 2 đảo được gán thành **1 đa giác duy nhất (nguyên khối liền mạch)**.
- **`3.1.6 (3b)` — Ngoại biên 2 tiểu đảo có sự lên xuống / nhấp nhô cao độ (`存在高度起伏`)** *(mép đá bó vỉa chạy liên tục, hạ thấp/dốc nhẹ ở giữa rồi dâng cao trở lại sang đầu bên kia)*:
  - **Gộp 2 tiểu đảo thành 1 khối duy nhất** khi gán `Roadedge`.
  - Đối chiếu `海外案例补充` Mục `4.2` dòng 1 (`路口附近隔离带，中间有高低变化`): vẽ liền 1 đường bao quanh toàn bộ đảo, gán loại **`Mép đường có thay đổi cao độ`** (`Height-varying curb`).

### 1.3 Mục `3.13` — Sơ đồ tiêu chí phân biệt Nhập/tách thường (KHÔNG vẽ) vs `Mặt nút giao chữ T` (`V1.6` bổ sung)
Bổ sung ngay sau định nghĩa Mục `3.13 (2)` để chốt dứt khoát ranh giới giữa cảnh nhập/tách thông thường và `Mặt nút giao chữ T` (`丁字路口面`):

- **A. 10 kịch bản nhập/tách luồng thông thường (`普通汇入汇出场景`) → KHÔNG CẦN vẽ Mặt nút giao (`无需制作路口面`):**
  1. Đường 1 chiều đi thẳng;
  2. Đường 2 chiều đi thẳng;
  3. Đường 1 chiều nhập làn `2 → 1`;
  4. Đường 2 chiều có 1 bên nhập làn `2 → 1`;
  5. Đường 1 chiều tách làn `1 → 2`;
  6. Đường 2 chiều có 1 bên tách làn `1 → 2`;
  7. **Đường chính 1 chiều + nhánh phụ 1 chiều chỉ NHẬP vào** *(không có chiều rẽ xuống nhánh phụ)*;
  8. **Đường chính 2 chiều + nhánh phụ 1 chiều chỉ NHẬP vào** *(thuận dòng, không cắt chiều đối diện)*;
  9. **Đường chính 1 chiều + nhánh phụ 1 chiều chỉ TÁCH ra** *(không có chiều nhập từ nhánh phụ)*;
  10. **Đường chính 2 chiều + nhánh phụ 1 chiều chỉ TÁCH ra** *(thuận dòng, không cắt chiều đối diện)*.
  > **Nguyên tắc chốt:** Mọi giao điểm hình chữ T có **nhánh phụ chỉ 1 chiều** (chỉ nhập vào **HOẶC** chỉ tách ra) đều là cảnh nhập/tách thông thường → **KHÔNG vẽ Mặt nút giao**.

- **B. 4 kịch bản CẦN vẽ `Mặt nút giao chữ T` (`丁字路口面`):**
  Tất cả 4 kịch bản đều có **nhánh phụ 2 chiều** (xe từ đường chính có thể rẽ thuận dòng vào nhánh phụ **VÀ** xe từ nhánh phụ có thể nhập thuận dòng ra đường chính, **không** giao cắt với chiều đối diện của đường chính):
  1. **Đường chính 1 chiều + nhánh phụ 2 chiều**;
  2. **Đường chính 2 chiều + nhánh phụ 2 chiều** *(chỉ nối với chiều cùng phía, không cắt ngang chiều ngược lại)*;
  3. **Đường chính nhập `2 → 1` có dải phân cách cứng (`硬隔离`) bên trái + nhánh phụ 2 chiều** *(làn chính phía trên vẫn rẽ xuống nhánh phụ và nhánh phụ nhập ra đường chính)*;
  4. **Đường chính tách `1 → 2` có dải phân cách cứng (`硬隔离`) bên phải + nhánh phụ 2 chiều** *(đường chính rẽ xuống nhánh phụ và nhánh phụ có thể nhập ra cả 2 nhánh đi tiếp)*.

![Sơ đồ V1.6 Mục 3.13: 10 kịch bản nhập tách thường KHÔNG vẽ vs 4 kịch bản vẽ Mặt nút giao chữ T](../../assets/diagrams-vi/v16-t-junction-vs-merge-diverge.svg)

### 1.4 Mục mới trong `海外案例补充` (`2026-12-22`): Kịch bản đặc thù theo quốc gia — Pháp (`不同国家的特色场景 → 法国`)
1. **Vạch dừng nước ngoài tại đảo tròn giữa nút giao kiểu Pháp (`海外停止线`):**
   - Các vệt sơn trắng tổ hợp `nét liền + nét đứt dày` tỏa ra xung quanh đảo sơn tròn ở giữa giao lộ → gán **`Stopline`** loại **`Vạch dừng nước ngoài`** (`海外停止线`).
2. **Tổ hợp `đứt + liền` không rõ ngữ nghĩa trong nút giao (`路口内不明确的虚线+实线` — Trường hợp 1):**
   - Khi trong nút giao xuất hiện tổ hợp vạch `liền + đứt` mà **không xác định rõ** thuộc `Vạch dừng nước ngoài`, `Vạch dẫn hướng nút giao` hay `Vạch dẫn hướng xe phi cơ giới` → gán `Border` trung thực theo **hình thái thực tế** (`Nét đứt` hoặc `Nét liền`).
   - **Quy tắc ngắt đoạn:** phần vạch kép **dài** thì **ngắt đồng bộ** tại vị trí chuyển tiếp; phần vạch kép **ngắn** thì **KHÔNG ngắt đồng bộ**.
3. **Tổ hợp `đứt + liền` có đoạn nét đứt dài `≥ 3 m` (`路口内不明确的虚线+实线` — Trường hợp 2):**
   - Cùng nguyên tắc vẽ theo thực tế; khi đoạn nét đứt chạy song song vạch liền có chiều dài lớn (**thường `≥ 3 m`**, ví dụ giữa làn xe đạp và làn ô tô kẹp giữa 2 vạch ngựa vằn) → bắt buộc áp dụng quy tắc chuyển đổi đơn ↔ kép, **ngắt đoạn đồng bộ (`Y`) tại vị trí đơn biến kép / kép biến đơn**.

![Sơ đồ V1.6: Hai tiểu đảo an toàn (3.1.6), Làn hỗn hợp (3.1.4) và Case đặc thù Pháp](../../assets/diagrams-vi/v16-safety-islands-and-france-cases.svg)

---

## 2. Mục sửa đổi / thay thế luật (`V1.5 → V1.6`)

| Mục Spec / Case | Quy định trước (`V1.4 / V1.5`) | Quy định mới (`V1.6` — `2026-12-22`) | Lý do & Lưu ý thực hành |
| :--- | :--- | :--- | :--- |
| **`3.1.4 (17)`**<br>Làn hỗn hợp Buýt + Phi cơ giới | Chưa có điều khoản chính thức trong Spec; chỉ ghi nhận ở tài liệu `海外案例补充` (`4.3`). | Chính thức đưa vào Spec `3.1.4 (17)`: xe buýt + phi cơ giới dùng chung 1 làn → **`Làn dành riêng cho xe buýt`**. | Áp dụng thống nhất trên toàn bộ lô task, ưu tiên hơn các cách hiểu cục bộ. |
| **`3.1.6 (3)`**<br>Hai tiểu đảo an toàn gần nút giao | Chỉ có case ngắn `4.2` về dải phân cách giữa có thay đổi cao độ; chưa phân định rõ khi nào tách 2 tiểu đảo vs gộp 1 khối & cách vẽ `Zebra`. | Phân tách rõ **2 trường hợp theo ngoại biên**:<br>• **`3a` Ngoại biên phẳng:** tách 2 tiểu đảo `Roadedge` + gộp **1 `Zebra` liền mạch**.<br>• **`3b` Ngoại biên lên xuống cao độ:** gộp **1 khối `Roadedge`** (`Height-varying curb`). | Kiểm tra kỹ ảnh camera 2D tại khe giữa 2 tiểu đảo để xem mặt đường phẳng hoàn toàn hay có mép bó vỉa hạ cốt liên tục. |
| **`3.13`**<br>Tiêu chí `Mặt nút giao chữ T` vs Nhập/tách thường | Chỉ có mô tả chữ *"vào được và ra được"* kèm 3 hình ví dụ ngắn; dễ gây nhầm các nhánh phụ **1 chiều** (chỉ nhập hoặc chỉ tách) thành `Mặt nút giao chữ T` *(kể cả trong `Q&A #20` trước đây)*. | Chốt bằng **10 sơ đồ KHÔNG vẽ** và **4 sơ đồ CẦN vẽ chữ T**:<br>• **Nhánh phụ 1 chiều** (chỉ nhập hoặc chỉ tách) → nhập/tách thường, **KHÔNG vẽ Mặt nút giao**.<br>• **`Mặt nút giao chữ T`** bắt buộc **nhánh phụ 2 chiều** (rẽ vào được VÀ nhập ra được, không cắt chiều đối diện; giữ nguyên kể cả khi có `硬隔离` ở nhánh nhập/tách). | Kiểm tra chiều lưu thông của nhánh phụ trước khi đặt `Mặt nút giao chữ T`; rà soát lại các ca như `Q&A #20` (nhánh 1 chiều gầm cầu có đèn/vạch dừng → xác nhận QA lô task nếu cần). |
| **Case `法国`**<br>Vạch `đứt + liền` không rõ trong nút giao | Chưa có ngưỡng độ dài cụ thể cho việc ngắt đồng bộ đơn ↔ kép với các tổ hợp `đứt + liền` bất thường trong nút giao kiểu Pháp. | Chốt vẽ thực tế (`Đứt`/`Liền`) và ấn định **ngưỡng `≥ 3 m`**: đoạn nét đứt dài `≥ 3 m` song song vạch liền → **ngắt đồng bộ đơn ↔ kép**; ngắn hơn (`< 3 m`) → **không ngắt đồng bộ**. | Áp dụng trực tiếp khi gặp dải vạch hỗn hợp kiểu Paris giữa 2 vạch ngựa vằn hoặc sát làn xe đạp. |

---

## 3. Mục bãi bỏ / giữ nguyên & Ghi chú phiên bản

- **Mục bãi bỏ / đính chính cách hiểu cũ:** Loại bỏ cách hiểu gán `Mặt nút giao chữ T` cho các giao điểm chữ T có **nhánh phụ chỉ 1 chiều** (chỉ nhập hoặc chỉ tách không có chiều ngược lại) theo sơ đồ `V1.6 Mục 3.13`.
- **Giữ nguyên theo bản nền `V1.4` và Delta `V1.5`:** Toàn bộ các mục khác của [`versions/haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md) và toàn bộ thay đổi của [`versions/haiwai-v1.5/changes.md`](../haiwai-v1.5/changes.md) *(gồm `3.1.4 (10)` mở rộng `1→N / N→1` không vạch, `3.7` đổi ngưỡng `< 6 m` sang `Làn thường`, và các Case `V1.5` như vòng xuyến Khải Hoàn Môn không vẽ `Lane`, khu cấm dừng tròn, đảo viền kép...)* **đều giữ nguyên hiệu lực**.
- **Trạng thái SOP Web (`海外标注作业SOP`):** Không thay đổi kể từ `2026-12-09` (chưa cập nhật các điểm đổi mới của `V1.4–V1.6`). Khi có xung đột về quy tắc gán nhãn, **luôn ưu tiên `Spec V1.6` + `Delta V1.5` + bản nền `V1.4`**.
