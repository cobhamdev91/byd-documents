# Phiên bản Quy chuẩn Gán nhãn Thị trường Nước ngoài V1.2 (`haiwai-v1.2`)

> **Quay lại trang chủ:** [`README.md`](../../README.md) | **Cổng tra cứu nhanh:** [`guides/README.md`](../../guides/README.md) | **Phiên bản mới hơn:** [`haiwai-v1.4`](../haiwai-v1.4/README.md) | **Phiên bản trước:** [`300-10 v3.2.1`](../300-10-v3.2.1/README.md)

---

## 1. Danh sách tài liệu trong phiên bản này

| Tài liệu | Ngày cập nhật | Nội dung | Đường dẫn |
| :--- | :---: | :--- | :--- |
| **Quy chuẩn đầy đủ V1.2** | `2026-11-30` | Toàn văn 83 trang PDF gốc: Đánh giá hợp lệ (`Mục 1`), 5 nhóm đối tượng (`Mục 2`), Quy tắc & Kịch bản `3.1–3.15` (`Mục 3`), Ví dụ đặc biệt (`Mục 4`) | [`full-spec.md`](full-spec.md) |
| **SOP Tác nghiệp Nền tảng Web** | `2026-12-02` | Giao diện web, 15 công cụ toolbar, phím tắt, `Warning/Settings Tool`, quy trình 11 bước, mẹo vẽ từng đối tượng và `Goodpolygon` *(đã cắt tách sạch 5 ảnh BEV từ bảng gốc Feishu)* | [`sop-nen-tang.md`](sop-nen-tang.md) |
| **Hỏi – Đáp thực hành (Q&A)** | — | 21 tình huống thực tế trên BEV: hốc vỉa hè `Roadedge`, khu đỗ xe, giao lộ, làn xe đạp & dải caro, vạch `T'2`, quy tắc `2026-12-14`, `F3` vs `U`, `snap` vs hở `≤ 40 cm` | [`qa.md`](qa.md) |
| **Tài liệu gốc PDF & Ảnh Feishu raw** | `2026-11-30` | Bản PDF gốc tiếng Trung và 3 ảnh bảng/whiteboard Feishu gốc dùng để đối chiếu | [`海外标注规范V1.2.pdf`](../../sources/海外标注规范V1.2.pdf) · [`sources/feishu-raw/`](../../sources/feishu-raw/) |

---

## 2. Lịch sử cập nhật (`V1.0 → V1.1 → V1.2`)

| Phiên bản | Ngày | Nội dung cập nhật chính |
| :--- | :---: | :--- |
| **V1.0** | — | Ban hành toàn văn Quy chuẩn gán nhãn thị trường nước ngoài. |
| **V1.1** | `2026-11-20` | • Bổ sung Mục `3.11.2`: cách vẽ `Lane` khi thi công/che khuất 1 phần làn.<br>• Bổ sung hướng dẫn kết nối topo & thuộc tính `1→N`, `N→1`, `N→N`, `N→M`.<br>• Bổ sung Mục `3.7`: Làn siêu rộng không vạch tại nước ngoài.<br>• Bổ sung Mục `3.15`: Làn xe máy Brazil. |
| **V1.2** | `2026-11-30` | • Đổi loại `Lane`: **`Làn dành riêng cho xe buýt + Vịnh xe buýt`** (áp dụng luôn cho vịnh xe buýt ở Mục `3.3`).<br>• Làm rõ kịch bản quay đầu (Mục `3.2`), cấm xung đột quy tắc lưu thông.<br>• Chi tiết hóa quy tắc vòng xuyến (Mục `3.5`).<br>• Bổ sung cách vẽ làn siêu rộng không vạch khi có **chỗ đỗ xe** (Mục `3.7`). |

---

## 3. Tra cứu nhanh theo mục (Sổ tay trích xuất từ V1.2 + SOP)

Nếu đang làm việc trên nền tảng và cần tìm nhanh một quy tắc, mở trực tiếp các sổ tay trong [`guides/`](../../guides/README.md):

- [00. Phím tắt & Thao tác nền tảng Web](../../guides/00-phim-tat-va-thao-tac-web.md)
- [01. `Lane` — Đường tâm làn](../../guides/01-lane.md)
- [02. `Border` — Vạch làn đường](../../guides/02-border.md)
- [03. `Roadedge` — Mép đường](../../guides/03-roadedge.md)
- [04. `Stopline` — Vạch dừng](../../guides/04-stopline.md)
- [05. `RoadMarker` — Ký hiệu mặt đường & Mặt nút giao](../../guides/05-roadmarker.md)
- [06. `Goodpolygon` & Kiểm duyệt (Task hợp lệ / Warning QC)](../../guides/06-goodpolygon-va-kiem-duyet.md)
- [07. Bảng tra cứu thuộc tính nhanh (1 trang)](../../guides/07-bang-thuoc-tinh-nhanh.md)

