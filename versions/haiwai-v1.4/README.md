# Phiên bản Quy chuẩn Gán nhãn Thị trường Nước ngoài V1.4 (`haiwai-v1.4`)

> **Quay lại trang chủ:** [`README.md`](../../README.md) | **Cổng tra cứu nhanh:** [`guides/README.md`](../../guides/README.md) | **Phiên bản trước:** [`haiwai-v1.2`](../haiwai-v1.2/README.md) · [`300-10 v3.2.1`](../300-10-v3.2.1/README.md)

---

## 1. Danh sách tài liệu trong phiên bản này

| Tài liệu | Ngày cập nhật | Nội dung | Đường dẫn |
| :--- | :---: | :--- | :--- |
| **Quy chuẩn đầy đủ V1.4** | `2026-12-15` | Toàn văn bản song ngữ Trung–Anh trên Feishu Wiki: Đánh giá hợp lệ (`Mục 1`), 5 nhóm đối tượng (`Mục 2`), Quy tắc & Kịch bản `3.1–3.15` (`Mục 3`, khôi phục bảng lõi `3.1.3` và toàn bộ cập nhật `V1.3` + `V1.4`), Ví dụ đặc biệt (`Mục 4`) | [`full-spec.md`](full-spec.md) |
| **SOP Tác nghiệp Nền tảng Web** *(dùng chung)* | `2026-12-02` | Giao diện web, 15 công cụ toolbar, phím tắt, `Warning/Settings Tool`, quy trình 11 bước, mẹo vẽ từng đối tượng và `Goodpolygon` | [`haiwai-v1.2/sop-nen-tang.md`](../haiwai-v1.2/sop-nen-tang.md) |
| **Hỏi – Đáp thực hành (Q&A)** *(dùng chung)* | `2026-12-15` | 21 tình huống thực tế trên BEV đã đồng bộ ghi chú `V1.4` (`Q9`, `Q11`, `Q17`): hốc vỉa hè, khu đỗ xe, giao lộ, làn xe đạp & dải caro, vạch `T'2`, `F3` vs `U`, `snap` vs hở `≤ 40 cm` | [`haiwai-v1.2/qa.md`](../haiwai-v1.2/qa.md) |
| **Nguồn Feishu Wiki V1.4** | `2026-12-15` | Tài liệu gốc `海外标注规范V1.4中英文对照版` của Trần Lệ Quân (`陈丽君`) | [Feishu Wiki V1.4](https://kcnx67wcj2zy.feishu.cn/wiki/IHxhwCwgvi8dUpkyG5qcOVpNn5d) |

---

## 2. Lịch sử cập nhật (`V1.0 → V1.1 → V1.2 → V1.3 → V1.4`)

| Phiên bản | Ngày | Nội dung cập nhật chính |
| :--- | :---: | :--- |
| **V1.0** | — | Ban hành toàn văn Quy chuẩn gán nhãn thị trường nước ngoài. |
| **V1.1** | `2026-11-20` | • Bổ sung Mục `3.11.2`: cách vẽ `Lane` khi thi công/che khuất 1 phần làn.<br>• Bổ sung hướng dẫn kết nối topo & thuộc tính `1→N`, `N→1`, `N→N`, `N→M`.<br>• Bổ sung Mục `3.7`: Làn siêu rộng không vạch tại nước ngoài.<br>• Bổ sung Mục `3.15`: Làn xe máy Brazil. |
| **V1.2** | `2026-11-30` | • Đổi loại `Lane`: **`Làn dành riêng cho xe buýt + Vịnh xe buýt`** (áp dụng luôn cho vịnh xe buýt ở Mục `3.3`).<br>• Làm rõ kịch bản quay đầu (Mục `3.2`), cấm xung đột quy tắc lưu thông.<br>• Chi tiết hóa quy tắc vòng xuyến (Mục `3.5`).<br>• Bổ sung cách vẽ làn siêu rộng không vạch khi có **chỗ đỗ xe** (Mục `3.7`). |
| **V1.3** | `2026-12-02` | • Bổ sung Mục `3.1.3`: cách chọn vị trí bắt đầu gán nhãn (bỏ đoạn đầu/cuối thiếu point cloud, `Goodpolygon` vuông góc hướng đường) & bảng lõi 6 lớp đối tượng.<br>• Bổ sung Mục `3.1.6`: suy đoán bù `Roadedge` khi bị che khuất từng phần trên đường thẳng & tính liên tục loại `Roadedge` (lẫn cao/phẳng cự ly ngắn → vẽ liền `Height-varying curb`).<br>• Bổ sung Mục `3.1.7`: quy tắc phân biệt `Vạch giảm tốc nhường đường` và `Vạch dừng` khi vạch dừng là nét đứt.<br>• Bổ sung Mục `3.5`: yêu cầu gán nhãn vòng xuyến nhỏ đặc biệt nước ngoài (2 ví dụ → gán `Mặt nút giao thường`). |
| **V1.4** | `2026-12-15` | • Cập nhật Mục `3.1.8`: mọi ký hiệu mặt đường yêu cầu đỉnh góc trên bên trái (`Đảo dẫn hướng`, `Khu vực cấm dừng đỗ`) đổi từ theo hướng quỹ đạo sang **theo hướng lưu thông thực tế của đường**; riêng `Mặt nút giao` giữ theo hướng quỹ đạo đi vào và chi tiết hóa phạm vi 3 nhóm cạnh; chỉ gán **mũi tên xe cơ giới** (bỏ mũi tên xe phi cơ giới).<br>• Bổ sung Mục `3.1.4 (11)`: tiếp giáp `Lane` với `Mặt nút giao` (chiều vào dừng tại `Stopline`, chiều ra kéo tề biên mặt nút giao).<br>• Bổ sung Mục `3.13`: quy tắc vẽ `Border` và `Lane` bên trong `Mặt nút giao chữ T` vs `Mặt nút giao thường`, và nhấn mạnh tách riêng `Mặt nút giao vòng xuyến` vào/ra (`3.5 (1.3)`, `3.13 (4)`). |

---

## 3. Tóm tắt 8 điểm mới trọng tâm từ `V1.3` & `V1.4`

| Mục quy chuẩn | Phiên bản | Quy tắc mới / sửa đổi cốt lõi |
| :--- | :---: | :--- |
| **`3.1.3 (1–2)`** | `V1.3` | Được bỏ đoạn đầu/cuối quỹ đạo thiếu point cloud để chọn vị trí bắt đầu/kết thúc bằng phẳng (cạnh đầu/cuối `Goodpolygon` vuông góc hướng đường). Khôi phục bảng tổng hợp 6 lớp đối tượng (`核心内容`). |
| **`3.1.4 (11)`** | `V1.4` | `Lane` đi vào dừng tại `Stopline` (trừ khu chờ); `Lane` **đi ra kéo dài tề biên** với mép `Mặt nút giao`. |
| **`3.1.6 (8, 12)`** | `V1.3` | Đường thẳng có `Roadedge` bị che từng đoạn → **kéo thẳng qua**; mép có cao độ và mép phẳng xen kẽ cự ly ngắn → không ngắt đoạn, gán chung `Height-varying curb`. |
| **`3.1.7 (6)`** | `V1.3` | Vạch dừng nét đứt gần tam giác ngược → **`Vạch giảm tốc nhường đường`** (kể cả khi có đèn giao thông); gần biển mang ý nghĩa dừng (như `STOP`) → **`Vạch dừng`** (kể cả khi không có đèn). |
| **`3.1.8 (1)`** | `V1.4` | Chỉ gán **mũi tên chỉ hướng cho xe cơ giới**; **mũi tên xe phi cơ giới không cần gán**. |
| **`3.1.8 (4, 5)`** | `V1.4` | Điểm đầu `Đảo dẫn hướng` & `Khu cấm dừng đỗ`: đổi sang **góc trên trái theo hướng lưu thông thực tế của đường**. |
| **`3.1.8 (7)`** | `V1.4` | Điểm đầu `Mặt nút giao`: **góc trên trái theo hướng quỹ đạo đi vào**. Cạnh vào sát sau `Stopline`; cạnh ra lấy **vạch làn đầu tiên** làm ranh giới tề biên; cạnh chuyển tiếp áp sát `Roadedge` (không cắt) hoặc kéo thẳng nối tránh vùng xám nếu không có `Roadedge`. |
| **`3.5` & `3.13`** | `V1.3 / V1.4` | **Vòng xuyến (`V1.3`/`V1.4`):** tách riêng mặt nút giao vào và ra; vòng xuyến nhỏ đặc biệt nước ngoài gán `Mặt nút giao thường`. **Nút giao chữ T:** `Border` liên tục không ngắt, `Lane` đủ 2 biên trái/phải vẽ liên tục. **Nút giao thường:** `Border` chỉ 4 loại dẫn hướng/khu chờ; **không vẽ `Lane`** trừ `Làn khu chờ`. |

---

## 4. Tra cứu nhanh theo mục (Sổ tay cập nhật `V1.4`)

- [00. Phím tắt & Thao tác nền tảng Web](../../guides/00-phim-tat-va-thao-tac-web.md)
- [01. `Lane` — Đường tâm làn](../../guides/01-lane.md)
- [02. `Border` — Vạch làn đường](../../guides/02-border.md)
- [03. `Roadedge` — Mép đường](../../guides/03-roadedge.md)
- [04. `Stopline` — Vạch dừng](../../guides/04-stopline.md)
- [05. `RoadMarker` — Ký hiệu mặt đường & Mặt nút giao](../../guides/05-roadmarker.md)
- [06. `Goodpolygon` & Kiểm duyệt (Task hợp lệ / Warning QC)](../../guides/06-goodpolygon-va-kiem-duyet.md)
- [07. Bảng tra cứu thuộc tính nhanh (1 trang)](../../guides/07-bang-thuoc-tinh-nhanh.md)
