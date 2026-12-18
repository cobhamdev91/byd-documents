# Quy chuẩn Gán nhãn Nước ngoài `V1.5` (Delta — Hiện hành)

> **Ngày phát hành Feishu:** Spec `V1.5` (`2026-12-16`) · Bổ sung Case `V1.5` (`2026-12-17`) · SOP Web (`2026-12-09`, chưa cập nhật `V1.4/V1.5`)
> **Nguồn Feishu Wiki:**
> - Spec `V1.5`: `https://kcnx67wcj2zy.feishu.cn/wiki/IHxhwCwgvi8dUpkyG5qcOVpNn5d` (`海外标注规范V1.5中英文对照版`)
> - SOP Web: `https://kcnx67wcj2zy.feishu.cn/wiki/SmyVw5gL0iltwZk9mnRc8ub7nCh` (`海外标注作业SOP`)
> - Case bổ sung `V1.5`: `https://kcnx67wcj2zy.feishu.cn/wiki/CIa9wNmzniRJeEkyeLNcbJQWn1e` (`海外案例补充`)
> **Bản nền (`Baseline`):** [`versions/haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md) *(theo quy ước Delta-first tại `AGENTS.md`, không chép lại phần không đổi)*

---

## 1. Tài liệu trong thư mục này

- **[`changes.md`](changes.md)** — Chi tiết toàn bộ thay đổi của **`V1.5`** (Mục `3.1.4`, Mục `3.7` và các case mới từ `海外案例补充 V1.4–V1.5`), kèm bảng đối chiếu **V1.4 → V1.5** và sơ đồ SVG tiếng Việt.
- **Bản nền toàn văn (`V1.4`):** [`../haiwai-v1.4/full-spec.md`](../haiwai-v1.4/full-spec.md)
- **SOP nền tảng Web & Q&A:** [`../haiwai-v1.2/sop-nen-tang.md`](../haiwai-v1.2/sop-nen-tang.md) · [`../haiwai-v1.2/qa.md`](../haiwai-v1.2/qa.md)

## 2. Tóm tắt nhanh các thay đổi trọng tâm của `V1.5`

| Nguồn | Mục | Thay đổi cốt lõi |
| :--- | :---: | :--- |
| **Spec `V1.5`** (`12-16`) | **`3.1.4 (10)`** | Kịch bản **`1 → N` và `N → 1`** có đoạn `Lane` nằm trong khu vực không vạch cũng bắt buộc gán **`Làn khu vực không vạch`** *(trước đây chỉ ghi cho `N → M`)*. |
| **Spec `V1.5`** (`12-16`) | **`3.7`** | Đoạn không vạch **`< 6 m`** (cả 2 chiều, 1 chiều và kịch bản có chỗ đỗ tổng bề rộng `< 6 m`) đổi sang gán **`Làn thường`** *(chỉ `≥ 6 m` mới gán `Làn siêu rộng không vạch`)*. |
| **Case `V1.5`** (`12-17`) | **Ký hiệu / Nút giao / Vòng xuyến** | Khu cấm dừng tròn giữa ngã tư (`禁停区`), đảo dẫn hướng viền kép, bỏ khung tam giác ngoài ký hiệu đi bộ/xe đạp, ngã ba 3 nhánh 1 chiều → `Mặt nút giao thường`, nút giao chữ nhất cấm rẽ → không vẽ Mặt nút giao, vòng xuyến siêu lớn không vạch (vd Khải Hoàn Môn) → **không vẽ `Lane`**. |
