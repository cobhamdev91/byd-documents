# Quy chuẩn Gán nhãn Nước ngoài `V1.6` (Delta — Hiện hành)

> **Ngày phát hành Feishu:** Spec `V1.6` (`2026-12-22`, bổ sung Mục `2.2.1` ngày `2026-12-23`, người cập nhật: `陈丽君`) · SOP Web (`2026-12-23`, đã đồng bộ đỉnh `0` theo `V1.4`) · Case bổ sung đặc thù Pháp & Brazil (`2026-12-22` / `2026-12-24`)
> **Nguồn Feishu Wiki:**
> - Spec `V1.6`: `https://kcnx67wcj2zy.feishu.cn/wiki/IHxhwCwgvi8dUpkyG5qcOVpNn5d` *(tiêu đề trang vẫn giữ `海外标注规范V1.5中英文对照版`, bảng `变更履历` và nội dung đã cập nhật đủ 4 mục `V1.6`)*
> - SOP Web: `https://kcnx67wcj2zy.feishu.cn/wiki/SmyVw5gL0iltwZk9mnRc8ub7nCh` (`海外标注作业SOP`, cập nhật `2026-12-23` — đã đồng bộ `3.8.3` & `3.8.4` đỉnh `0` theo hướng đường)
> - Case bổ sung: `https://kcnx67wcj2zy.feishu.cn/wiki/CIa9wNmzniRJeEkyeLNcbJQWn1e` (`海外案例补充`, cập nhật `2026-12-24` — thêm mục mới `不同国家的特色场景 → 法国 & 巴西`)
> **Bản nền (`Baseline`):** [`versions/haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md) *(theo quy ước Delta-first tại `AGENTS.md`; kế thừa luỹ tiến [`versions/haiwai-v1.5/changes.md`](../haiwai-v1.5/changes.md))*

---

## 1. Tài liệu trong thư mục này

- **[`changes.md`](changes.md)** — Chi tiết toàn bộ thay đổi của **`V1.6`** (`3.1.4 (17)`, `3.1.6 (3)`, `3.13` sơ đồ phân biệt Nhập/tách thường vs Mặt nút giao chữ T, và 3 case đặc thù Pháp mới trong `海外案例补充`), kèm bảng đối chiếu **V1.5 → V1.6** và 2 sơ đồ SVG tiếng Việt.
- **Delta liền trước (`V1.5`):** [`../haiwai-v1.5/changes.md`](../haiwai-v1.5/changes.md)
- **Bản nền toàn văn (`V1.4`):** [`../haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md)
- **SOP nền tảng Web & Q&A:** [`../haiwai-v1.2/sop-nen-tang.md`](../haiwai-v1.2/sop-nen-tang.md) · [`../haiwai-v1.2/qa.md`](../haiwai-v1.2/qa.md)

## 2. Tóm tắt nhanh các thay đổi trọng tâm của `V1.6`

| Nguồn | Mục | Thay đổi cốt lõi |
| :--- | :---: | :--- |
| **Spec `V1.6`** (`12-23`) | **`2.2.1`** | Khi **`Border` có hướng `Hai chiều` (`双向`)**, thứ tự điểm vẽ (chiều vẽ dây) bắt buộc **khớp với hướng quỹ đạo xe thu thập** (`行车轨迹的方向`). |
| **Spec `V1.6`** (`12-22`) | **`3.1.4 (17)`** | Luật hóa chính thức làn hỗn hợp **Xe buýt + Xe phi cơ giới** → `Lane` bắt buộc gán **`Làn dành riêng cho xe buýt`** (`公交车专用道`). |
| **Spec `V1.6`** (`12-22`) | **`3.1.6 (3)`** | **Hai tiểu đảo an toàn bó vỉa cao gần nút giao:** (a) ngoại biên **phẳng / không đổi cao độ** → **tách riêng 2 đảo** + `Zebra` xuyên qua vẽ **1 đa giác liền**; (b) ngoại biên **có cao độ lên xuống** → **gộp thành 1 khối** duy nhất (`Height-varying curb`, đối chiếu Case `4.2`). |
| **Spec `V1.6`** (`12-22`) | **`3.13`** | Bổ sung **2 bộ sơ đồ tiêu chí Mặt nút giao chữ T**: **10 kịch bản** nhập/tách thường *(gồm cả **nhánh phụ 1 chiều** chỉ nhập vào hoặc chỉ tách ra)* → **KHÔNG vẽ Mặt nút giao**; **4 kịch bản** có **nhánh phụ 2 chiều** *(rẽ vào được VÀ nhập ra được, không cắt chiều ngược, kể cả có `硬隔离` trái/phải)* → vẽ **`Mặt nút giao chữ T`**. |
| **SOP Web** (`12-23`) | **`3.8.3`, `3.8.4`** | Đồng bộ `Đảo dẫn hướng` & `Khu vực cấm dừng đỗ` theo `V1.4`: đỉnh `0` đặt tại **góc trên bên trái theo hướng lưu thông thực tế của đường** *(lưu ý làn đối diện đi xuống thì đỉnh `0` nằm góc dưới-phải trên BEV)*. |
| **Case `12-22/24`** | **`不同国家的特色场景 → 法国 & 巴西`** | **Pháp (4 ca):** (1) vạch `liền + đứt dày` tỏa từ đảo tròn → `Vạch dừng nước ngoài`; (2–3) tổ hợp `đứt + liền` không rõ ngữ nghĩa trong nút giao → vẽ thực tế, **nét đứt song song `≥ 3 m` ngắt đồng bộ đơn ↔ kép**, `< 3 m` không ngắt; (4, **`12-24`**) khung chữ `U` chỉ hướng xe đạp trước mũi đảo → **KHÔNG phải `Đảo dẫn hướng`**, chỉ vẽ vạch liền ngoài.<br>**Brazil (`12-24`):** vạch biên xanh–trắng làn xe máy chuyển đổi liền ↔ đứt → **ngắt đổi loại và snap nối liền lại, KHÔNG để hở**. |
