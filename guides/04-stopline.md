# 04. Sổ tay gán nhãn `Stopline` — Vạch dừng (V1.6)

> **Nguồn:** Tổng hợp toàn bộ quy định về `Stopline` từ [`haiwai-v1.6/changes.md`](../versions/haiwai-v1.6/changes.md) (`Case đặc thù Pháp`, `2026-12-22`), [`haiwai-v1.5/changes.md`](../versions/haiwai-v1.5/changes.md) (`Case V1.5`, `2026-12-17`), bản nền [`haiwai-v1.4/full-spec.md`](../versions/haiwai-v1.4/full-spec.md) (`Mục 2.4`, `3.1.7`, `3.1.8 (6.2)`, `3.8`, `3.13`), [`sop-nen-tang.md`](../versions/haiwai-v1.2/sop-nen-tang.md) và [`qa.md`](../versions/haiwai-v1.2/qa.md).
> **Quay lại:** [Trang chủ](../README.md) | [Cổng tra cứu nhanh](README.md) | [Phím tắt Web](00-phim-tat-va-thao-tac-web.md) | [Bảng thuộc tính nhanh](07-bang-thuoc-tinh-nhanh.md)

---

## 1. Định nghĩa & Yêu cầu hình học

- **Định nghĩa:** Vạch liền màu trắng kẻ ngang trước chiều lưu thông tại nút giao hoặc trên đoạn đường, biểu thị vị trí xe phải dừng chờ tín hiệu cho phép đi hoặc dừng nhường đường.
- **Dạng gán nhãn:** Đường (`1` đoạn thẳng gồm **2 điểm nút đầu–cuối** cho các làn thẳng hàng).
- **Độ chính xác:** Vẽ chính giữa phạm vi vệt sơn trên bản đồ nền BEV và không vượt ra ngoài phạm vi vệt sơn trên ảnh 2D.

---

## 2. Bảng thuộc tính `Stopline` (Mục 2.4.2)

| Thuộc tính | Giá trị / Loại | Mô tả & Quy tắc nhận diện | Minh họa |
| :--- | :--- | :--- | :--- |
| `stopline_id` | Tự động (`0, 1, 2...`) | Tự sinh sau khi vẽ | — |
| `type` | **Vạch giảm tốc nhường đường** (`减速让行线`) | Hai vạch nét đứt song song màu trắng kèm tam giác ngược gần đó, đặt tại nút giao yêu cầu giảm tốc nhường xe tuyến chính | ![Vạch giảm tốc nhường đường](../assets/haiwai-v1.2/p13_01_xref169.png) |
| `type` | **Vạch dừng** (`停止线`) | Vạch dừng tiêu chuẩn (nét liền đơn hoặc kép kèm chữ *"停"*) | ![Vạch dừng 1](../assets/haiwai-v1.2/p13_02_xref170.png)<br>![Vạch dừng 2](../assets/haiwai-v1.2/p13_03_xref171.png) |
| `type` | **Vạch dừng nước ngoài** (`海外停止线`) | Thường đặt tại nút giao, giữa lối ra/vào vòng xuyến, yêu cầu dừng xe trước vạch dừng.<br>**Quy tắc đặt vị trí:** Gán nhãn tại **vạch nét đứt gần xe Ego nhất**. | ![Vạch dừng nước ngoài](../assets/haiwai-v1.2/p14_01_xref174.png) |
| `type` | **Khác** (`其他`) | Chọn khi không xếp được vào các loại trên | — |

> *Lưu ý so với bản cũ `300-10 v3.2.1`:* Trong bản nước ngoài V1.2 này, ký hiệu tam giác `slow_warning` (`减速让行标志`) **không** nằm trong `Stopline` mà chuyển hẳn sang [`Roadmarker`](05-roadmarker.md).

---

## 3. 6 Quy tắc gán nhãn `Stopline` (Mục 3.1.7)

1. **Vẽ 1 đường duy nhất** cho mỗi vạch dừng thực tế.
2. **Vạch dừng dạng bậc thang:** Các làn nằm ở vị trí dọc (mặt ngang) lệch nhau → vẽ **mỗi nhóm một vạch dừng riêng**.
3. **Vạch dừng dạng ngang & dạng nghiêng:** Nhiều làn thẳng hàng vẽ chung **1 vạch dừng** (đoạn thẳng gồm 2 điểm đầu–cuối).

   ![Cách vẽ Stopline dạng ngang, nghiêng và bậc thang](../assets/diagrams-vi/stopline-horizontal-slant-step.png)

4. **Vạch dừng làn thủy triều:**
   - Làn thủy triều gần nút giao có vạch nét đứt hoặc tổ hợp *"nét liền + nét đứt"* vuông góc chiều xe chạy → phải gán là **`Stopline`**.
   - Nếu thẳng hàng với vạch dừng thường → vẽ chung **1 đường**; nếu lệch dạng bậc thang → vẽ **tách riêng**.

   ![Vạch dừng làn thủy triều](../assets/haiwai-v1.2/p47_01_xref369.png)

5. **Kịch bản vạch dừng kép (`双停止线` — 2 vạch dừng xếp trước–sau: vạch dừng ô tô + vạch dừng xe phi cơ giới / xe cỡ lớn):**
   - **Chỉ gán `Stopline` cho vạch dừng xe cơ giới**; **không** gán `Stopline` cho vạch dừng xe phi cơ giới và vạch dừng xe cỡ lớn phía trước.
   - **Không** gán `Border` giữa hai vạch dừng.
   - Vùng nằm giữa hai vạch dừng gán thành `Roadmarker` — **`Khu chờ xe phi cơ giới`** (`非机动车等待区`), và **không** vẽ khung `Biển/ký hiệu xe đạp` bên trong vùng chờ này *(cập nhật `2026-12-14`)*.
   - **Phạm vi áp dụng:** Mục này **chỉ** áp dụng cho cụm **vạch dừng kép xếp trước–sau**; trong cả 3 tài liệu gốc Feishu (`Spec V1.5`, `SOP`, `Case V1.5`) **không** có điều khoản cấm kéo 1 **vạch dừng đơn** liền mạch sang làn xe phi cơ giới bên cạnh (áp dụng `3.1.7 (1, 3)` theo vệt sơn thực tế).

   ![Kịch bản vạch dừng kép](../assets/haiwai-v1.2/p47_02_xref370.png)

6. **`(V1.3)` Phân biệt Vạch giảm tốc nhường đường và Vạch dừng trên vạch nét đứt:**
   - Vị trí dừng là **nét đứt** và gần đó có **ký hiệu tam giác ngược giảm tốc nhường đường** → gán **`Vạch giảm tốc nhường đường`** (`减速让行线`), **kể cả khi nút giao có đèn giao thông hoặc biển báo khác**.
   - Vị trí dừng là **nét đứt** và gần đó có **biển báo mang ý nghĩa dừng** *(như biển `STOP` / dừng nhường đường)* → gán **`Vạch dừng`** (`停止线`), **kể cả khi nút giao không có đèn giao thông**.

7. **Bổ sung `海外案例补充 V1.0–V1.6`:**
   - **`Vạch dừng nước ngoài` (`海外停止线`) trong nút giao / vị trí rẽ & vạch `đứt + liền`:** Phán đoán theo ngữ nghĩa dừng thực tế, gán **`Vạch dừng nước ngoài`**.
   - **Case đặc thù Pháp (`2026-12-22` — Đảo sơn tròn giữa nút giao):** Các vạch trắng tổ hợp `nét liền + nét đứt dày` tỏa ra quanh đảo tròn trung tâm nút giao kiểu Pháp → gán **`Vạch dừng nước ngoài`** (`海外停止线`).
   - **Vạch giảm tốc nhường đường kiểu Úc:** Vạch nét đứt ngang có ngữ nghĩa nhường đường → `Stopline` (**`Vạch giảm tốc nhường đường`**); vạch nét đứt chia làn dọc liền kề → `Border` (**`Nét đứt`**).

---

## 4. Quan hệ giữa `Stopline` với `Lane` và Mặt nút giao (`Mục 3.1.8`, `3.8`, `3.13`, `Q&A`)

- **Ranh giới Mặt nút giao (`3.1.8 (6.2)`, `3.13`, `V1.4`):** Cạnh đi vào của Mặt nút giao (`路口面`) vẽ song song và sát khít ngay sau `Stopline` *(không bao gồm `Stopline`)*.
- **Vạch dừng bậc thang & Mặt nút giao (`3.13 (1)`, `V1.1`):** Vẽ Mặt nút giao tại **vạch dừng gần nút giao nhất**.
- **Điểm dừng của `Lane` (`3.1.4 (11.2)`, `V1.4` & `Q&A`):** `Lane` chiều đi vào nút giao **dừng lại ngay tại `Stopline` xe cơ giới**, không vẽ vượt qua `Stopline` *(ngoại trừ `Làn khu chờ`)*; chiều đi ra kéo tề biên với cạnh thoát của `Mặt nút giao` (`3.1.4 (11.3)`).
- **Khu chờ ô tô (`3.8`):** Riêng đường tâm làn của khu chờ rẽ trái/đi thẳng cho ô tô đi xuyên qua vạch ngựa vằn và **ngắt đoạn kết thúc tại `Stopline` của chính khu chờ đó**.

![Quan hệ Stopline, Lane, Khu chờ phi cơ giới và Mặt nút giao trong kịch bản vạch dừng kép](../assets/diagrams-vi/stopline-double-and-junction.png)

---

## 5. Mẹo thao tác trên web (SOP) & Đối chiếu `300-10 v3.2.1`

- **Công cụ & hướng vẽ (`SOP Mục 3.9.1`):** Dùng `Polyline` (**`L`**), vẽ `1` đoạn thẳng 2 điểm; không bắt buộc hướng vẽ nghiêm ngặt nhưng nên vẽ thống nhất từ **trái sang phải** và bắt dính vào `Border` hai bên.
- **Nhiều vạch song song** *(như vạch giảm tốc nhường đường / vạch dừng nước ngoài)*: luôn vẽ tại **vạch đầu tiên theo chiều xe chạy** (vạch gần xe Ego nhất).
- **Đối chiếu `300-10 v3.2.1`:** Bản `300-10` có `type = 2` (`slow_warning` — vẽ 1 đường tại cạnh đáy tam giác) và chưa có `Vạch dừng nước ngoài`; sang bản `V1.2`, `slow_warning` chuyển hẳn sang [`05-roadmarker.md`](05-roadmarker.md).
