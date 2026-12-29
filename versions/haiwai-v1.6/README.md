# Quy chuẩn Gán nhãn Nước ngoài `V1.6` (Delta — Hiện hành)

> **Ngày phát hành Feishu:** Spec `V1.6` (`2026-12-22`, bổ sung Mục `2.2.1` ngày `12-23`, chính thức đổi tên & hoàn thiện bản Anh–Trung ngày `2026-12-29`, người cập nhật: `陈丽君`) · SOP Web (`2026-12-28`) · Case bổ sung `V1.6` (`2026-12-29` — `法国`, `巴西`, `欧洲S弯`)
> **Nguồn Feishu Wiki:**
> - Spec `V1.6`: `https://kcnx67wcj2zy.feishu.cn/wiki/IHxhwCwgvi8dUpkyG5qcOVpNn5d` (`海外标注规范V1.6中英文对照版`, cập nhật `2026-12-29`)
> - SOP Web: `https://kcnx67wcj2zy.feishu.cn/wiki/SmyVw5gL0iltwZk9mnRc8ub7nCh` (`海外标注作业SOP`, cập nhật `2026-12-28` — đồng bộ `3.8.3`/`3.8.4` đỉnh `0` theo hướng đường & bổ sung `2.3.2` tự động làm dày điểm `自动加密`)
> - Case bổ sung: `https://kcnx67wcj2zy.feishu.cn/wiki/CIa9wNmzniRJeEkyeLNcbJQWn1e` (`海外案例补充`, cập nhật `2026-12-29` — `1. 履历` thêm `V1.6 (12-21)` & `12-28`, thêm mục **`不同国家的特色场景 → 法国 / 巴西 / 欧洲S弯`**)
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
| **SOP Web** (`12-23/28`) | **`2.3.2`, `3.8.3`, `3.8.4`** | Bổ sung bật **`自动加密` (tự động làm dày điểm)** & cấu hình hiển thị nhãn Mode 1/2 (`2.3.2`); đồng bộ `Đảo dẫn hướng` & `Khu vực cấm dừng đỗ` theo `V1.4`: đỉnh `0` tại **góc trên bên trái theo hướng lưu thông thực tế của đường**. |
| **Case `V1.6` (`12-21..29`)** | **`不同国家的特色场景 → 法国 / 巴西 / 欧洲S弯`** | • **Pháp (4 ca):** `海外停止线` đảo tròn; `đứt + liền` không rõ ngữ nghĩa trong nút giao ngắt đơn↔kép khi `≥ 3 m`; khung chữ `U` chỉ hướng xe đạp trước mũi đảo → **KHÔNG phải `Đảo dẫn hướng`**.<br>• **Brazil (1 ca):** vạch biên xanh–trắng làn xe máy đổi liền ↔ đứt → **snap nối liền, KHÔNG để hở**.<br>• **Châu Âu S-Curve (`欧洲S弯`, 3 ca mới `12-28/29`):** (1) vạch liền làn khẩn cấp phải có khoảng hở đứt quãng kiểu Pháp → **KHÔNG ngắt**, nối 1 dây liền + vẽ `Làn khẩn cấp`; (2) nút giao đặc biệt kiểu Đức → **KHÔNG vẽ Mặt nút giao**, ngắt cụt/rời tâm làn chờ rẽ trái & nhánh vào (không nối chuyển làn); (3) cụm 3 vạch đứt ngang sau `Stopline` kiểu Đức → dải 1–2 gán **`Zebra`** (không vẽ Border 1–2), vạch đứt 3 gán **`Border` — `Vạch dẫn hướng phi cơ giới - nét đứt`**. |
