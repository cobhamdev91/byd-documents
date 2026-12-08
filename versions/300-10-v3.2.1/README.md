# Phiên bản 300-10 Đặc tả Nhận thức Tĩnh (Bản rút gọn Nước ngoài) v3.2.1

> **Quay lại trang chủ:** [`README.md`](../../README.md) | **Cổng tra cứu nhanh:** [`guides/README.md`](../../guides/README.md) | **Phiên bản mới hơn:** [`haiwai-v1.2`](../haiwai-v1.2/README.md)

---

## 1. Danh sách tài liệu trong phiên bản này

| Tài liệu | Nội dung | Đường dẫn |
| :--- | :--- | :--- |
| **Đặc tả đầy đủ (`v3.2.1`)** | Toàn văn 627 dòng: 6 đối tượng (`Lane`, `Border`, `Roadedge`, `Stopline`, `Roadmarker`, `Slot/StopBlock`), yêu cầu gán BEV, kịch bản `2.2–2.11`, yêu cầu độ chính xác & tiên quyết | [`full-spec.md`](full-spec.md) |
| **Sổ tay Chỗ đỗ xe (`Slot / StopBlock`)** | Trích xuất gọn Mục `1.6` và `2.1.6` (chỉ có trong bản `300-10 v3.2.1`, chưa có trong `haiwai-v1.2`) | [`06-slot-cho-do-xe.md`](06-slot-cho-do-xe.md) |
| **Thuật ngữ bổ trợ nội bộ** | Giải thích trực quan 3 khái niệm dễ nhầm (`Làn thủy triều`, `Quan hệ topo`, `entrance_confusion`) | [`guides/thuat-ngu/README.md`](../../guides/thuat-ngu/README.md) |
| **Tài liệu gốc PDF / DOCX** | Bản tiếng Trung gốc và bản Word tiếng Việt để lưu trữ đối chiếu | [`300-10 PDF`](../../sources/300-10%20静态感知规格简化海外版v3.2.1.pdf) · [`300-10 DOCX`](../../sources/300-10-quy-cach-nhan-biet-tinh-ban-nuoc-ngoai-v3.2.1-tieng-Viet.docx) |

---

## 2. Lịch sử sửa đổi nổi bật (`V2.0 → V3.2.1`)

| Phiên bản | Ngày | Điểm mới chính |
| :--- | :---: | :--- |
| **V2.0** | `2026/04/02` | Tái cấu trúc và rút gọn từ *300 - Quy chuẩn cấu trúc đường tĩnh BEV V1.5.13*. |
| **V2.1** | `2026/04/20` | Bổ sung `Lane type = 7` (*Làn khu vực không vạch*) cho kịch bản `N → M`. |
| **V2.2** | `2026/05/29` | Bổ sung `Lane type = 8` (*Làn khu vực không vạch trước trạm thu phí*). |
| **V3.0** | `2026/06/09` | Bổ sung đầy đủ quy tắc gán nhãn chỗ đỗ xe & thanh chặn bánh (`Slot / StopBlock` — Mục `1.6` & `2.1.6`). |
| **V3.1** | `2026/06/25` | Thêm 4 kịch bản: Khu vực chờ (`2.8`), Đường chính–phụ không vạch (`2.9`), Đường cấp thấp (`2.10`), Thi công (`2.11`). |
| **V3.2** | `2026/06/26` | Thêm `Roadmarker type = 22` (*Mặt nút giao chữ T*) và `23` (*Mặt nút giao vòng xuyến*). |
| **V3.2.1** | `2026/07/07` | Thêm `Roadmarker type = 24..27` (*Khu phi cơ giới đỏ*, *Mũi tên vòng xuyến trái/phải*, *Đi thẳng nhường rẽ phải*) và giải thích kịch bản ngựa vằn. |

---

## 3. Đối chiếu nhanh giữa `300-10 v3.2.1` và `Nước ngoài V1.2`

| Hạng mục | `300-10 v3.2.1` | `Nước ngoài V1.2` (`haiwai-v1.2`) |
| :--- | :--- | :--- |
| **Mã số thuộc tính** | Ghi rõ mã số (`0, 1, 2... 99`) và quy tắc remap vạch kép (`101–106`) của phía tích hợp | Dùng tên thuộc tính trực tiếp trên nền tảng gán nhãn nước ngoài |
| **Chỗ đỗ xe (`Slot / StopBlock`)** | **Có đầy đủ** (Mục `1.6`, `2.1.6` & [`06-slot-cho-do-xe.md`](06-slot-cho-do-xe.md)) | Không có đối tượng `Slot` (chỉ có quy tắc vẽ `Lane`/`Border` trên đường có khu đỗ xe dọc lề ở Mục `3.4`, `3.7`) |
| **Đánh giá task hợp lệ & `goodpolygon`** | Chưa tách thành chương riêng (có yêu cầu độ chính xác ở Phụ lục `4.1` và mục `5`) | **Có chương riêng** Mục `1` (6 tiêu chí không hợp lệ) + Mục `3.1.1–3.1.2` (`goodpolygon`, ngưỡng `50 m`) + SOP `3.10` |
| **Đặc thù nước ngoài mới** | Chưa có các loại làn/vạch đặc thù mới | Bổ sung `Làn tàu điện`, `Làn taxi`, `Làn cảnh sát`, `Làn siêu rộng không vạch (3.7)`, `Vịnh xe buýt gộp loại (V1.2)`, `Vạch zíc-zắc nước ngoài`, `Vạch dừng nước ngoài`, `Làn xe máy Brazil (3.15)` và 6 ký hiệu `RoadMarker` nước ngoài |
| **`Stopline type = 2`** | Có `slow_warning` (vẽ 1 đường tại cạnh đáy tam giác) | Thay bằng `Vạch dừng nước ngoài` (vẽ tại vạch nét đứt gần xe Ego nhất) |

