# Bộ Tri Thức Chuẩn Hóa Gán Nhãn Đường BEV / 4D BYD (Phiên bản V1.6 (2026-12-29 · SOP 12-28))

> **Hướng dẫn sử dụng cho Trợ lý AI (ChatGPT / Gemini / NotebookLM):**
> 1. **Quy chuẩn ưu tiên hiện hành:** Luôn lấy **Quy chuẩn Thị trường Nước ngoài `V1.6` (`2026-12-29` + Case đặc thù Pháp / Brazil / Châu Âu S-Curve `12-29`, Delta luỹ tiến trên `V1.5` và bản nền `V1.4`) + SOP Nền tảng Web (`2026-12-28`) + 21 tình huống Q&A thực hành** làm chuẩn trả lời chính.
> 2. **Phạm vi dùng `300-10 v3.2.1`:** Chỉ dùng để đối chiếu **mã số thuộc tính (`0..99`, remap `101–106`)**, **KPI nghiệm thu (Phụ lục `4.1`)**, và **Chỗ đỗ xe / Thanh chặn bánh (`Slot / StopBlock`)** mà bản `V1.6` không có. Mọi quy tắc đường (như ngưỡng chiều dài `≥ 150 m`, đường cấp thấp `> 6 m`, 2 vạch ngựa vằn không topo...) đều ưu tiên `V1.6`.
> 3. **Khi trả lời người gán nhãn:** Trích dẫn rõ số **Mục** (ví dụ `Mục 2.2.1`, `3.1.4 (10, 11, 17)`, `3.1.6 (3)`, `3.7`, `3.1.5 (6)`, `3.1.8 (7)`, `3.13`), **Q&A #...**, nêu rõ phím tắt thao tác (`F3`, `R`, `Y`, `U`, `K`, `J`, `H`, `Shift+R`), và đối chiếu sang file hình đi kèm **`BYD-Atlas-So-do-va-Anh-BEV-V1.6.pdf`** (28 sơ đồ vector SVG + 12 ảnh BEV/2D Q&A thực tế).

## Mục lục 10 chuyên đề trong tài liệu

1. **Phần 1 · Tổng quan phiên bản và bản đồ tài liệu Quy chuẩn gán nhãn BYD** (`101301-byd-tong-quan-phien-ban-va-doi-chieu`)
2. **Phần 2 · Quy trình tác nghiệp nền tảng Web và phím tắt gán nhãn BYD (Overseas SOP)** (`101302-byd-sop-nen-tang-web-va-phim-tat`)
3. **Phần 3 · Đánh giá tính hợp lệ dữ liệu, Phạm vi gán nhãn, Goodpolygon và Kiểm duyệt Warning (V1.5 & SOP)** (`101303-byd-pham-vi-hop-le-goodpolygon-va-qc`)
4. **Phần 4 · Quy chuẩn gán nhãn Lane — Đường tâm làn (V1.6 & đối chiếu 300-10 v3.2.1)** (`101304-byd-quy-chuan-lane-duong-tam-lan`)
5. **Phần 5 · Quy chuẩn gán nhãn Border — Vạch làn đường (V1.6 & đối chiếu 300-10 v3.2.1)** (`101305-byd-quy-chuan-border-vach-lan-duong`)
6. **Phần 6 · Quy chuẩn gán nhãn Roadedge — Mép đường (V1.6, SOP & 300-10 v3.2.1)** (`101306-byd-quy-chuan-roadedge-mep-duong`)
7. **Phần 7 · Quy chuẩn gán nhãn Stopline — Vạch dừng (V1.6 & đối chiếu 300-10 v3.2.1)** (`101307-byd-quy-chuan-stopline-vach-dung`)
8. **Phần 8 · Quy chuẩn gán nhãn RoadMarker — Ký hiệu mặt đường và Mặt nút giao (V1.6 & 300-10 v3.2.1)** (`101308-byd-quy-chuan-roadmarker-ky-hieu-mat-duong`)
9. **Phần 9 · Quy chuẩn gán nhãn Slot và StopBlock — Chỗ đỗ xe và Thanh chặn bánh (300-10 v3.2.1)** (`101309-byd-quy-chuan-slot-cho-do-xe-300-10`)
10. **Phần 10 · Giải đáp tình huống thực hành gán nhãn BYD Nước ngoài V1.6 (Q&A)** (`101310-byd-qa-tinh-huong-thuc-te-v1-2`)

## Danh mục hình minh họa đối chiếu trong `BYD-Atlas-So-do-va-Anh-BEV-V1.6.pdf`

- **Phần A · Quy trình Web SOP & Phạm vi Goodpolygon (2 sơ đồ):** `sop-workflow-11-steps.svg` (SOP Web Mục 3.1–3.11); `goodpolygon-margins.svg` (SOP Mục 3.10 · V1.4 Mục 3.1.1–3.1.3)
- **Phần B · Lane — Đường tâm làn & Quan hệ Topo (9 sơ đồ):** `lane-topo-1-to-n-emergency.svg` (V1.4 Mục 3.1.4 (7)); `lane-width-expand-6m.svg` (V1.4 Mục 3.1.4 (8)); `lane-lineless-n-to-n.svg` (V1.4 Mục 3.1.4 (9)); `lane-lineless-n-to-m.svg` (V1.4 Mục 3.1.4 (10)); `lane-uturn-rules.svg` (V1.4 Mục 3.2); `lane-bus-bay-nonmotor.svg` (V1.4 Mục 3.3); `lane-parking-split-ge6m.svg` (V1.4 Mục 3.7 · Q&A #2–4, #13); `lane-roundabout-right-turn.svg` (V1.4 Mục 3.5 (4.2)); `lane-lowgrade-and-construction.svg` (V1.4 Mục 3.10.1, 3.11.2)
- **Phần C · Border — Vạch làn đường & Quy tắc Cắt / Không Cắt (6 sơ đồ):** `border-double-sync-and-single-merge.svg` (V1.4 Mục 3.1.5 (6, 8)); `border-split-gap-and-4line-uturn.svg` (V1.4 Mục 3.1.5 (9, 10)); `border-split-9-must-cut.svg` (V1.4 Mục 3.1.5, 3.5, 3.15 · SOP 3.4.2); `border-split-5-no-cut.svg` (V1.4 Mục 3.1.5, 3.5, 3.13 · Q&A #15); `border-zigzag-markings.svg` (V1.4 Mục 2.2.2); `border-brazil-moto-lane.svg` (V1.4 Mục 3.15)
- **Phần D · Roadedge, Stopline & Quy chuẩn mới V1.4–V1.6 (9 sơ đồ):** `roadedge-snap-vs-40cm-gap.svg` (V1.4 Mục 3.1.6 (10, 11) · Q&A #6, #14); `stopline-horizontal-slant-step.svg` (V1.4 Mục 3.1.7 (1–3)); `stopline-double-and-junction.svg` (V1.4 Mục 3.1.7 (5) · Q&A #5, #11, #12); `v14-intersection-lane-scope.svg` (V1.4 Mục 3.1.4 (11), 3.1.8 (1, 4, 5, 7.2), 3.13); `v15-lane-wireless-and-ultrawide.svg` (V1.5 Mục 3.1.4 (10), 3.7 (2026-12-16)); `v15-special-cases-markers-junctions.svg` (Case bổ sung V1.5 (2026-12-17)); `v16-t-junction-vs-merge-diverge.svg` (V1.6 Mục 3.13 (2026-12-22)); `v16-safety-islands-and-france-cases.svg` (V1.6 Mục 3.1.4 (17), 3.1.6 (3) & Pháp (2026-12-22)); `v16-europe-s-curve-and-brazil-cases.svg` (V1.6 Mục 2.2.1 & Case Pháp/Brazil/欧洲S弯 (2026-12-29))
- **Phần E · Sơ đồ Tình huống Giao lộ Hỗn hợp Thực tế Q&A (2 sơ đồ):** `qa-bike-track-zebra-checkerboard.svg` (Q&A #16, #17 (cập nhật 2026-12-14)); `qa-zebra-waitzone-stopline-bike.svg` (Q&A #21)
- **12 Ảnh BEV/2D Q&A thực tế:** `qa_08_border_same_dir_arc.jpg` (Q&A #8); `qa_09_yellow_x_noparking.jpg` (Q&A #9); `qa_13_parking_border_paris.png` (Q&A #13); `qa_14_roadedge_island_unose.jpg` (Q&A #14); `qa_15_bus_lane_merge_topo.jpg` (Q&A #15); `qa_16_bike_track_camera.jpg` (Q&A #16 (2D)); `qa_16_bike_track_bev_checkerboard.jpg` (Q&A #16 (BEV)); `qa_18_sharrow_chevron_bike.jpg` (Q&A #18); `qa_19_separated_bike_occluded_roadedge.jpg` (Q&A #19); `qa_20_t2_squares_closeup.jpg` (Q&A #20 (Cận)); `qa_20_overpass_branch_tjunction.jpg` (Q&A #20 (Toàn cảnh)); `qa_21_zebra_waitzone_stopline_bev.jpg` (Q&A #21).

---

# Phần 1 · Tổng quan phiên bản và bản đồ tài liệu Quy chuẩn gán nhãn BYD

### Phiên bản Quy chuẩn gán nhãn BYD hiện hành và phạm vi áp dụng

Dự án `byd-documents` duy trì các phiên bản quy chuẩn gán nhãn nhận thức tĩnh BEV/2D của BYD:

- **Quy chuẩn Gán nhãn Thị trường Nước ngoài V1.6 (`haiwai-v1.6`, chính thức `海外标注规范V1.6中英文对照版` ngày `2026-12-29` + Case Pháp/Brazil/Châu Âu S-Curve `2026-12-29`, xây theo chuẩn Delta luỹ tiến trên `V1.5` `2026-12-16/17` và bản nền `V1.4` `2026-12-15`) + SOP Nền tảng Web (`2026-12-28`):** Quy chuẩn ưu tiên hiện hành cho tác vụ gán nhãn đường thị trường nước ngoài trên 5 đối tượng cốt lõi (`Lane`, `Border`, `Roadedge`, `Stopline`, `RoadMarker`) cộng thêm `Goodpolygon`, đánh giá tính hợp lệ task và kiểm duyệt `Warning Tool`. Bản nền `V1.4` nằm tại `versions/haiwai-v1.4/` và bản lịch sử `V1.2` nằm tại `versions/haiwai-v1.2/`.
- **Đặc tả Nhận thức Tĩnh 300-10 bản rút gọn nước ngoài v3.2.1 (`300-10-v3.2.1`, cập nhật `2026-07-07`):** Phiên bản đặc tả kỹ thuật bổ trợ, cung cấp **mã số thuộc tính (`0..99`)**, quy tắc **remap vạch kép/ba/bốn (`101–106`)** và các xử lý phía tích hợp dữ liệu, yêu cầu độ chính xác nghiệm thu (Phụ lục `4.1`), và chương đầy đủ về **Chỗ đỗ xe & Thanh chặn bánh (`Slot / StopBlock`)** mà bản `V1.2/V1.4` không có.

### Khác biệt chính giữa Nước ngoài V1.4 và 300-10 v3.2.1

- **Chiều dài đoạn đường hợp lệ (Validity):** `V1.4` yêu cầu phạm vi tác nghiệp liên tục **`≥ 150 m`** (đo theo cung khi cua/rẽ/quay đầu). `300-10 v3.2.1` (Mục `5`) yêu cầu **`≥ 180 m`** (tạm không áp dụng ràng buộc này cho cảnh cua gắt, rẽ trái/phải, quay đầu).
- **Đối tượng Chỗ đỗ xe (`Slot / StopBlock`):** Chỉ có trong `300-10 v3.2.1` (Mục `1.6`, `2.1.6`). Bản `V1.4` không gán `Slot`, chỉ quy định cách đặt `Lane` và `Border` trên đoạn đường có khu đỗ xe dọc lề (Mục `3.4`, `3.7`).
- **Làn dành riêng cho xe buýt & Vịnh xe buýt (`Lane`):** Trong `300-10 v3.2.1`, `type = 5` chỉ áp dụng cho làn xe buýt. Từ `V1.2` đến `V1.4`, thuộc tính đổi thành `Làn dành riêng cho xe buýt + Vịnh xe buýt` (`公交专用车道+公交港湾`) và áp dụng cho toàn bộ tâm làn tại vịnh xe buýt (Mục `3.3`).
- **Các loại `Lane` đặc thù nước ngoài chỉ có trong `V1.2–V1.4`:** `Làn tàu điện nước ngoài` (`海外有轨电车车道`), `Làn xe taxi nước ngoài` (`海外出租车道`), `Làn dành riêng cho xe cảnh sát nước ngoài` (`海外警车专用道`), và `Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道` — Mục `3.7` bổ sung kịch bản có chỗ đỗ xe).
- **Làn siêu rộng không vạch (`3.7` V1.5 vs `2.7` 300-10):** `V1.5` đổi đoạn không vạch **`< 6 m`** (cả 2 chiều, 1 chiều và chỗ đỗ tổng `< 6 m`) sang **`Làn thường`**, chỉ đoạn **`≥ 6 m`** mới gán `Làn siêu rộng không vạch` (chia đều `≥ 3 m`/làn); `300-10` dùng ngưỡng `5 m–6 m` (1 làn) và `6 m ≤ W ≤ 7.5 m` (2 làn, mỗi làn `> 3 m`).
- **2 vạch qua đường (ngựa vằn) không có topo (`3.12` V1.4 vs `2.1.1 (12)` 300-10):** `V1.4` **KHÔNG** gán Mặt nút giao, `Lane` vẽ xuyên qua liên tục (nếu 2 vạch cách nhau `> 7 m` và có vạch làn giữa → xử lý như 2 kịch bản 1 vạch độc lập). Ngược lại, `300-10` **bắt buộc gán cả 2 vạch + vùng giữa thành Mặt nút giao và ngắt đoạn `Lane`**.
- **Đường cấp thấp (`3.10.1` V1.4 vs `2.10` 300-10):** Khi đường rộng `> 6 m`, `V1.4` gán **2 làn một chiều** và đường nhánh **không nối topo**; còn `300-10` gán **2 làn hai chiều** và đường nhánh **phải nối topo** (`< 6 m` topo nhập làn; `> 6 m` cả nhập và tách làn).
- **Các loại `Border` đặc thù chỉ có trong `V1.2–V1.4`:** `Vạch dẫn hướng xe phi cơ giới - nét đứt` (`非机动车引导线-虚线`), `Vạch dẫn hướng xe phi cơ giới - nét liền` (`非机动车引导线-实线`), `Vạch giảm tốc zíc-zắc nước ngoài` (`海外折线减速线`, `zig-zag markings`).
- **Vạch dừng (`Stopline`) và cảnh báo giảm tốc (`slow_warning`):** Trong `300-10 v3.2.1`, `slow_warning` nằm ở `Stopline type = 2` (vẽ 1 đường tại cạnh đáy tam giác). Trong `V1.4`, `slow_warning` (`减速让行标志`) chuyển sang `RoadMarker`, còn `Stopline` bổ sung `Vạch dừng nước ngoài` (`海外停止线`, gán tại vạch nét đứt gần xe Ego nhất) và quy tắc phân biệt nét đứt Nhường vs Dừng (`3.1.7 (6)`).
- **Ký hiệu mặt đường (`RoadMarker`):** `300-10 v3.2.1` có 28 loại (`0..27, 99`, gồm `24` Khu vực xe phi cơ giới màu đỏ). `V1.4` giữ 36 loại mở rộng và bổ sung quy tắc chỉ gán mũi tên xe cơ giới (`3.1.8 (1)`), phân tách điểm đầu góc trên trái giữa `Đảo dẫn hướng / Khu cấm dừng đỗ` (theo hướng đường thực tế) với `Mặt nút giao` (theo hướng quỹ đạo đi vào).
- **Kịch bản mới bổ sung từ `V1.1` đến `V1.4`:** Thi công che khuất một phần làn (`3.11.2`), kết nối topo `1→N / N→1 / N→N / N→M` (`3.1.4`), Làn siêu rộng không vạch & chỗ đỗ xe (`3.7`), Làn xe máy Brazil (`3.15`), quy tắc quay đầu cấm xung đột luật (`3.2`), vòng xuyến chi tiết & vòng xuyến nhỏ nước ngoài (`3.5`), chọn vị trí bắt đầu & bảng lõi 6 lớp (`3.1.3`), suy đoán/gộp `Roadedge` (`3.1.6`), phân biệt `Stopline` nét đứt (`3.1.7 (6)`), tiếp giáp `Lane`–`Mặt nút giao` (`3.1.4 (11)`), phạm vi 3 nhóm cạnh & quy tắc nội bộ `Mặt nút giao chữ T` vs `Mặt nút giao thường` (`3.1.8 (6)`, `3.13`).

### Các cập nhật trọng tâm từ V1.2 lên V1.3, V1.4, V1.5 và V1.6

- **Cập nhật V1.3 (`2026-12-02`):** (1) `3.1.3` chọn vị trí bắt đầu/kết thúc bằng phẳng bỏ rìa thiếu point cloud (`Goodpolygon` vuông góc hướng đường) & bảng lõi 6 lớp đối tượng; (2) `3.1.6 (8, 12)` `Roadedge` đường thẳng bị che từng phần được kéo thẳng qua, và mép cao/phẳng xen kẽ ngắn gán liền `Height-varying curb`; (3) `3.1.7 (6)` phân biệt vạch dừng nét đứt gần tam giác ngược (`Vạch giảm tốc nhường đường`, kể cả có đèn) với nét đứt gần biển dừng `STOP` (`Vạch dừng`, kể cả không có đèn); (4) `3.5 (1.4)` vòng xuyến nhỏ đặc biệt nước ngoài (2 ví dụ) gán thành `Mặt nút giao thường`.
- **Cập nhật V1.4 (`2026-12-15`):** (1) `3.1.8 (1)` chỉ gán mũi tên xe cơ giới, bỏ mũi tên xe phi cơ giới; (2) `3.1.8 (4, 5)` đổi điểm đầu góc trên bên trái của `Đảo dẫn hướng` và `Khu vực cấm dừng đỗ` sang theo **hướng lưu thông thực tế của đường**; (3) `3.1.8 (6)` chi tiết hóa phạm vi 3 nhóm cạnh `Mặt nút giao` (cạnh vào sát `Stopline`, cạnh ra tề biên vạch làn đầu tiên, cạnh trung gian bám `Roadedge` không cắt hoặc kéo thẳng tránh mảng xám); (4) `3.1.4 (11)` `Lane` đi vào dừng tại `Stopline`, `Lane` đi ra kéo tề biên `Mặt nút giao`; (5) `3.13` `Mặt nút giao chữ T` không ngắt `Border`/`Lane` liên tục, `Mặt nút giao thường` chỉ gán `Border` thuộc 4 loại dẫn hướng/khu chờ và không gán `Lane` trừ `Làn khu chờ`; nhấn mạnh tách riêng `Mặt nút giao vòng xuyến` vào/ra.
- **Cập nhật V1.5 (`2026-12-16`, Case bổ sung `V1.0–V1.5` đến `2026-12-17`):** (1) `3.1.4 (10)` mở rộng gán `Làn khu vực không vạch` (`无线区域车道`) cho cả kịch bản **`1 → N` và `N → 1`** (không chỉ `N → M`); (2) `3.7` đổi đoạn không vạch **`< 6 m`** (2 chiều, 1 chiều và kịch bản chỗ đỗ xe tổng `< 6 m`) sang **`Làn thường`** (`普通车道`), chỉ giữ `Làn siêu rộng không vạch` cho `≥ 6 m`; (3) `海外案例补充`: xe thu thập vi phạm luật giao thông → task không hợp lệ; loại trừ vùng méo/mờ bằng `Goodpolygon`; ngưỡng `≥ 3` cột cảnh báo góc cua `Roadedge`; trùng ký hiệu làn & làn phi cơ giới 2 chiều vẽ 1 `Lane` `Hai chiều`; `Zebra` 2 chiều có 2 kết cấu thì vẽ 2 đa giác; hướng khung mũi tên nhập làn theo chiều làn; khu cấm dừng tròn (`禁停区`), đảo dẫn hướng viền kép, bỏ khung tam giác ngoài người đi bộ/xe đạp, ngã ba 3 nhánh 1 chiều → `Mặt nút giao thường`, nút giao chữ nhất cấm rẽ/lối tòa nhà → không vẽ Mặt nút giao, vòng xuyến siêu lớn không vạch → **không vẽ `Lane`**; đồng thời làm rõ `3.1.7 (5)` chỉ áp dụng cho **vạch dừng kép xếp trước–sau**.
- **Cập nhật V1.6 (`2026-12-22..29`, SOP Web `2026-12-28`, kèm mục mới `不同国家的特色场景 → 法国 / 巴西 / 欧洲S弯` ngày `2026-12-29`):** (1) `2.2.1` mọi `Border` có hướng **`Hai chiều` (`双向`)** bắt buộc vẽ **thứ tự điểm khớp hướng quỹ đạo xe thu thập**; (2) `3.1.4 (17)` luật hóa chính thức làn hỗn hợp **xe buýt + xe phi cơ giới** → `Làn dành riêng cho xe buýt` (`公交车专用道`); (3) `3.1.6 (3)` quy tắc **2 tiểu đảo an toàn bó vỉa cao gần nút giao**: ngoại biên bằng phẳng (`3a`) → tách riêng 2 tiểu đảo `Roadedge` + gộp **1 `Zebra` liền mạch**; ngoại biên có cao độ lên xuống (`3b`) → gộp **1 khối `Roadedge`** (`Height-varying curb`); (4) `3.13` bổ sung **2 bộ sơ đồ tiêu chí Mặt nút giao chữ T**: **10 kịch bản** nhập/tách thường (bao gồm **toàn bộ 4 ca nhánh phụ 1 chiều**) → **KHÔNG vẽ Mặt nút giao**; **4 kịch bản** có **nhánh phụ 2 chiều** (rẽ vào được VÀ nhập ra được, kể cả có `硬隔离` trái/phải) → vẽ **`Mặt nút giao chữ T`**; (5) **SOP Web `12-28`**: đồng bộ `3.8.3/3.8.4` đỉnh `0` theo hướng đường & bổ sung `2.3.2` bật **`自动加密` (tự động làm dày điểm)**; (6) **Case đặc thù `法国 / 巴西 / 欧洲S弯` (`12-22..29`)**: Pháp (`海外停止线` đảo tròn, `đứt+liền ≥ 3 m` ngắt đơn↔kép, khung chữ `U` xe đạp không thuộc `Đảo dẫn hướng`); Brazil (vạch biên xanh–trắng đổi liền↔đứt snap nối liền); Châu Âu S-Curve (vạch liền làn khẩn cấp phải có khe hở định kỳ nối liền 1 dây + vẽ `Làn khẩn cấp`; nút giao đặc biệt không vẽ Mặt nút giao & ngắt rời làn chờ rẽ trái/nhánh vào; cụm 3 vạch đứt ngang sau `Stopline` → dải 1–2 gán `Zebra`, vạch 3 gán `Border` dẫn hướng phi cơ giới nét đứt).

### Yêu cầu độ chính xác nghiệm thu (KPI Phụ lục 4.1 — 300-10 v3.2.1)

Ở khâu nghiệm thu và hồi lưu dữ liệu huấn luyện/đánh giá thuật toán (tham chiếu `300规范中的元素分类及标注要求` trong `300-10 v3.2.1` Phụ lục `4.1`):

- **Phần tử trọng yếu (`critical elements`):** Tỷ lệ đạt chuẩn bắt buộc **`≥ 99.5%`** (`Số phần tử trọng yếu đúng / Tổng số phần tử trọng yếu`).
- **Phần tử không trọng yếu (`non-critical elements`):** Tỷ lệ đạt chuẩn bắt buộc **`≥ 98%`** (`Số phần tử không trọng yếu đúng / Tổng số phần tử không trọng yếu`).
- **Bàn giao tổng thể nhà cung cấp:** Tỷ lệ đạt chuẩn của toàn bộ phần tử phải đạt **`≥ 98%`** (`Số phần tử gán đúng / Tổng số phần tử`). Nếu phát hiện lỗi khi nghiệm thu/hồi lưu, nhà cung cấp phải sửa lỗi (`rework`) và chỉ đưa vào hồi lưu sau khi kiểm tra đạt chuẩn.

### Quy tắc hướng điểm hình học của toàn bộ đối tượng BYD

- **`Lane`, `Border`, `Roadedge` (`Polyline`):** Thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn tương ứng *(riêng **`Border` hướng `Hai chiều`**, theo **`V1.6 Mục 2.2.1`**, thứ tự điểm bắt buộc **khớp với hướng quỹ đạo xe thu thập**)*.
- **`Stopline` (`Polyline` 2 điểm):** Vẽ 1 đoạn thẳng 2 điểm đầu–cuối, khuyến nghị từ **trái sang phải**, bắt dính vào `Border`.
- **`RoadMarker` đa giác (`Polygon`) và `Goodpolygon`:** Thứ tự điểm bắt buộc **ngược chiều kim đồng hồ**; điểm đầu và điểm cuối của Mặt nút giao (`Intersection Approach`) **không được trùng nhau**. Với **`Đảo dẫn hướng` & `Khu vực cấm dừng đỗ`**, điểm đầu góc trên trái tính theo **hướng lưu thông thực tế của đường** (`V1.4`); với **`Mặt nút giao`**, điểm đầu góc trên trái vẫn tính theo **hướng quỹ đạo đi vào nút giao**.
- **`RoadMarker` dạng mũi tên (`Rotated Rectangle`):** Hướng khung trùng **hướng mũi tên / chiều xe chạy**.
- **`Slot` chỗ đỗ xe (`300-10 v3.2.1`):** Bắt buộc đúng **4 điểm góc theo chiều kim đồng hồ** (`0 → 1 → 2 → 3`), trong đó cạnh `0-1` luôn là cạnh lối vào.

### Bản đồ file tri thức trong kho tài liệu BYD

- **Tra cứu trực quan có ảnh BEV (cho người làm gán nhãn):** `README.md`, `guides/00-phim-tat-va-thao-tac-web.md`, `guides/01-lane.md` đến `guides/07-bang-thuoc-tinh-nhanh.md`, `guides/thuat-ngu/`, `versions/haiwai-v1.6/`, `versions/haiwai-v1.5/`, `versions/haiwai-v1.4/`, `versions/haiwai-v1.2/`, `versions/300-10-v3.2.1/`.
- **Kho tri thức tinh gọn cho WorkflowHub RAG & KG:** Toàn bộ 10 tài liệu chuyên đề nằm tại `contexts/general/2026-12-08/` (không trùng lặp với `full-spec.md`).

---

# Phần 2 · Quy trình tác nghiệp nền tảng Web và phím tắt gán nhãn BYD (Overseas SOP)

### Cài đặt nền tảng web bắt buộc trước khi gán nhãn

- **Phím `F3` (hoặc `Fn + F3`) — Bắt dính điểm (`Point Snapping`):** Bắt buộc để **MẶC ĐỊNH TẮT** khi vẽ để tránh vô tình hút nhầm đầu mút giữa `Border` và `Lane`; chỉ bật tạm khi cần snap đầu–cuối 2 đường tại điểm đổi thuộc tính hoặc nối topo, xong tắt ngay.
- **Phím `R` — Khóa kéo toàn bộ đối tượng (`Disable overall dragging`):** Bắt buộc để **MẶC ĐỊNH BẬT** khi vẽ, tự kiểm tra và QC; khi bật chỉ chỉnh được từng điểm kiểm soát, ngăn làm xê dịch toàn bộ đường.
- **Settings Tool (`2.3.2`, cập nhật `2026-12-28` ):** Giữ thiết lập mặc định, chọn hiển thị theo **Màu sắc (`Color`)** *(kết hợp `Intensity`)*; **bật tính năng tự động làm dày điểm (`开启自动加密功能`)**; cấu hình hiển thị nhãn Mode 1 (`id+nhãn`) / Mode 2 (`id+nhãn+thuộc tính`), dùng **`Hide Text`** khi cần ẩn chữ cho thoáng màn hình.
- **Giao diện 6 khu vực trên nền tảng web :** Khu ảnh đa góc nhìn 7 camera (`Multi-view image area`, trong đó `front-wide` và `front-narrow` dùng nhiều nhất), Bảng phần tử (`Element panel`), Khung nhìn chính BEV (`BEV main view`), Thanh công cụ gán nhãn phía trên (`Annotation toolbar` ), Bảng thiết lập bên phải (`Settings Tool`, `Warning Tool` ), và Thanh điều hướng khung hình (`Frame navigation bar`).

### Phím tắt vẽ, chỉnh sửa hình học, cao độ và điều hướng trên web

- **Phím vẽ & cắt/gộp:** `L` = `Polyline` (vẽ `Border`, `Roadedge`, `Lane`, `Stopline`, nhấp đúp kết thúc); `T` = chuyển đổi & vẽ `Polygon` / `Rotated Rectangle` (`RoadMarker`, `Goodpolygon`); `E` = `Edit Mode` (chọn sửa thuộc tính); `Y` = `Split Line` (chọn đường → `Y` → vẽ nét cắt ngang); `U` = `Merge Line` (`U` → khoanh chuột trái gộp đường); `K` = `Generate Lane` (tự động sinh `Lane` giữa 2 bên `Border`); `G` = `Curve Operation` (chọn kiểu → chọn đối tượng → `G`); `M` = `Measure Distance` (đo dài/rộng trên BEV); `O` = `Offset Reference Line`.
- **Cách dùng `Generate Lane` (`K`):** Bấm `K` → giữ `Ctrl` + click trái chọn (các) `Border` bên **trái** làn → thả `Ctrl` → giữ `Ctrl` + click trái chọn (các) `Border` bên **phải** làn → thả `Ctrl` lần 2 để tự sinh `Lane` chính giữa. Mẹo: **chưa vội ngắt nhỏ `Border` biên** trong lúc sinh `Lane` bằng `K`.
- **Phím chỉnh cao độ, căn giữa & đảo chiều:** `H` = Bám cao độ (`Snap elevation`, dùng hàng loạt cho `Border`, `Roadedge`, `Lane`, `RoadMarker`); `J` = Tự động căn giữa vệt sơn (`Auto-center` cho `Border`, hỗ trợ hàng loạt); `Shift + R` = Đảo ngược chiều đường (`Reverse line direction`, dùng ngay khi copy `Border` từ làn ngược chiều).
- **Phím chỉnh điểm & xoay khung:** Chuột phải vào **điểm vàng** = Thêm điểm (`Add point`); Chuột phải vào **điểm trắng** = Xóa điểm (`Delete point`); `Q` / `Alt + Q` = Xoay ngược chiều kim đồng hồ (`RoadMarker`); `W` / `Alt + W` = Xoay cùng chiều kim đồng hồ (`RoadMarker`); Phím **mũi tên lên/xuống** = Tinh chỉnh độ khớp `Rotated Rectangle`; `Ctrl` + kéo chuột phải = Xoay bản đồ nền (`Rotate the base map`).
- **Phím hoàn tác, xem khung hình & ẩn/hiện lớp:** `Esc` = Hoàn tác **1 điểm** đang vẽ; `Ctrl + Z` = Hoàn tác **toàn bộ đối tượng** đang vẽ; `A` / `D` = Khung hình trước (`previous frame`) / tiếp theo (`next frame`); `Z` = Ẩn/hiện nhãn trên **3D (BEV)**; `Alt + \`` = Ẩn/hiện nhãn trên **2D**; `Alt + 1` = Hiện/ẩn thuộc tính đối tượng chiếu ngược trên ảnh 2D; `S` = Mở khung đánh dấu lỗi QC.
- **Công cụ không phím tắt trên thanh toolbar:** `Box Select` (chọn khung nhiều đối tượng), `2D Focus` (bật/tắt chiếu ngược vector lên ảnh 2D), `Batch Edit` (ít dùng), `Missing-annotation Note`, `Highlight Associated Lines of Selected` (chỉ dùng tác vụ DB).

### Quy trình tác nghiệp gán nhãn 11 bước khuyến nghị trên nền tảng web

1. Xem lướt toàn bộ task, xác nhận tính hợp lệ dữ liệu (dùng `M` đo ngưỡng `≥ 150 m`).
2. Xác định phạm vi gán nhãn (vùng bản đồ nền hợp lệ, vùng đường hợp lệ, quyết định làn đối diện).
3. Đánh giá dữ liệu tiền gán nhãn (`pre-annotation`): giữ phần dùng được, xóa phần rối/lệch.
4. Cài đặt nền tảng: **TẮT `F3`** (bắt dính điểm) và **BẬT `R`** (khóa kéo cả đối tượng).
5. Vẽ và chỉnh `Border` (kết hợp `L`, `J`, `H`; đặt điểm rơi vào đúng vệt sơn, xóa điểm thừa tránh zíc-zắc; rà ảnh 2D).
6. Vẽ `Roadedge` (trọng tâm kiểm soát cao độ; nếu `Roadedge` đồng thời là biên của `Lane` thì bắt buộc vẽ `Roadedge` trước `Lane`).
7. Vẽ `Lane` (dùng `K` hoặc `L`, kiểm tra topo và thuộc tính `type`).
8. Rà soát tổng thể chiều đường đang làm và dùng `Y` ngắt đoạn `Border` tại mọi vị trí bắt buộc phải ngắt.
9. Lặp lại Bước 5–8 cho các chiều đường còn lại.
10. Vẽ `RoadMarker` → `Stopline` → Mặt nút giao (`Intersection Approach`) → `Goodpolygon`.
11. Rà soát toàn bản đồ trên 2D/3D và xử lý 100% mục trong `Warning Tool` → nộp (submit).

### Mẹo kỹ thuật xử lý lỗi cao độ Roadedge và thao tác nhanh trên web

- **Tránh lỗi cao độ "tàu lượn" (`roller-coaster`) trên `Roadedge`:** Khi vẽ mới hoặc sửa lỗi cao độ hàng loạt trên `Roadedge`, vẽ (hoặc dời tạm) đường `Roadedge` **lùi vào trong lòng mặt đường nhựa bên cạnh trước** → bấm **`H`** để bám chuẩn cao độ mặt đất → sau đó mới **dời ngang ra đúng vị trí chân mép bó vỉa/lan can**. Nếu chỉ lỗi `1` điểm đơn lẻ thì chỉnh tay điểm đó.
- **Sao chép `Border` tạo `Roadedge`:** Có thể copy `Border` đồng dạng → paste → dời ra sát mép đường → bấm `H` bám cao độ → kiểm tra từng frame 2D.
- **Vẽ nhanh nhóm mũi tên `RoadMarker`:** Giữ `Ctrl` + chuột phải xoay bản đồ nền cho thẳng → vẽ 1 mũi tên (`T`) → copy & paste sang ngang → bấm `H` bám cao độ → tinh chỉnh góc bằng `Q`/`W` và mũi tên lên/xuống.

---

# Phần 3 · Đánh giá tính hợp lệ dữ liệu, Phạm vi gán nhãn, Goodpolygon và Kiểm duyệt Warning (V1.5 & SOP)

### Tiêu chí đánh dấu Task không hợp lệ trước khi gán nhãn

Nếu tồn tại **bất kỳ một trong 9 điều kiện** sau, đánh dấu tác vụ là **Dữ liệu không hợp lệ (`无效数据` / `Invalid Scenario`)**, chọn đúng lý do tương ứng và nộp trực tiếp (không gán nhãn):

- **Phạm vi tác nghiệp liên tục ngắn hơn ngưỡng tối thiểu:**
  - Theo **`Nước ngoài V1.2` + SOP (`< 150 m`):** Lý do không hợp lệ phổ biến nhất ở dữ liệu nước ngoài. Dùng phím `M` (`Measure Distance`) đo chiều dài phần bản đồ nền point cloud tác nghiệp được dọc quỹ đạo (cho phép sai số vài mét; với cua gắt, rẽ trái/phải, quay đầu thì đo dọc theo cung tròn).
  - Đối chiếu **`300-10 v3.2.1` (Mục `5`):** Ngưỡng chiều dài liên tục là **`≥ 180 m`** (tạm không áp dụng ràng buộc này cho cua gắt, rẽ trái/phải, quay đầu).
- **Bản đồ nền chồng tầng theo phương thẳng đứng:** Xuất hiện các tuyến đường cắt nhau / chồng nhiều tầng (cầu vượt, hầm) trên bản đồ nền .
- **Quỹ đạo thu thập phần lớn trong bãi đỗ xe:** Bao gồm cả bãi đỗ xe nổi trên mặt đất và hầm đỗ xe ngầm.
- **Lệch ánh xạ (`映射偏离` / `Mapping drift`):** Kết quả gán khớp với ảnh BEV nhưng khi chiếu ngược sang ảnh 2D bị lệch vị trí rõ rệt.
- **Vạch làn không rõ ràng (`车道线不清晰`):** Không nhận diện được đặc trưng các vạch làn then chốt (gặp ca chưa chắc chắn cần phản hồi trao đổi).
- **Thiếu hụt đám mây điểm nghiêm trọng (`点云缺失严重`):** Tỷ lệ thiếu point cloud tại vùng lõi **vượt quá `30%`**.
- **Xe thu thập đi ngược chiều (`采集车逆行`):** Hướng di chuyển của xe thu thập ngược chiều quy định của đường.
- **Xe thu thập vi phạm luật giao thông (`采集车违规行驶`, `Case V1.5`):** Ví dụ mặt đường chỉ cho rẽ phải nhưng xe thu thập rẽ trái → đánh dấu task không hợp lệ (`任务无效`).
- **Vấn đề chất lượng nghiêm trọng khác** đã được thẩm định kỹ thuật xác nhận.

### Điều kiện vùng bản đồ nền hợp lệ và vùng đường hợp lệ

Một đối tượng chỉ được gán nhãn khi thỏa mãn **đồng thời 2 điều kiện**:

- **Vùng bản đồ nền hợp lệ (`有效底图区域`):** Khu vực có **màu xám đậm** trên BEV (độ tin cậy point cloud cao). Khu vực màu **xám trắng hoặc đen** (point cloud kém hoặc không có) là vùng không hợp lệ .
- **Vùng đường hợp lệ (`有效道路区域`):** Khu vực nằm **giữa mép trong của hai dải cách ly vật lý hai bên đường** (hộ lan, lan can, dải cây xanh, bụi cây hoặc tổ hợp hộ lan + bụi cây). Đối tượng ngoài dải cách ly vật lý không cần gán .

### Quy tắc gán nhãn làn đối diện và ngưỡng đoạn rõ 50 mét

Việc gán làn đối diện (chiều không có quỹ đạo) phụ thuộc vào mức độ rõ ràng của đặc trưng trên bản đồ nền hợp lệ:

- **Cách ly bằng vạch kẻ (`标线隔离`):** Rõ ràng → gán nhãn và bao gồm trong `Goodpolygon`; không rõ → không gán, loại trừ bằng `Goodpolygon` (thực tế đa số cách ly vạch kẻ đều rõ nên thường phải gán).
- **Cách ly cứng vật lý (`物理硬隔离`):** Rõ ràng → gán nhãn, dùng `Goodpolygon` bao gồm; không rõ → không gán, dùng `Goodpolygon` loại trừ.
- **Rõ và mờ xen kẽ ngắt quãng — Ngưỡng `50 m`:** Từng đoạn rõ liên tục **`≥ 50 m`** → gán nhãn đoạn đó và dùng `Goodpolygon` bao gồm; từng đoạn rõ liên tục **`< 50 m`** → không gán; nếu mọi đoạn rõ đều `< 50 m` → bỏ toàn bộ làn đối diện và dùng `Goodpolygon` loại trừ.

### Quy tắc khoảng cách vẽ Goodpolygon

Mỗi tác vụ có **tối đa MỘT `Goodpolygon`** duy nhất, vẽ bằng công cụ `Polygon` (`T`) theo **chiều ngược kim đồng hồ**:

- **Hai đầu vuông góc hướng đường (kể cả chỗ khuyết/hõm):** Phải **cắt qua** `Border`, `Roadedge` và `Lane`, nhưng **KHÔNG được cắt qua** bất kỳ phần tử `RoadMarker` nào.
- **Hai cạnh song song hướng đường đối với `Border` và `Lane`:** Đặt **ra ngoài `Border` khoảng `1/4` bề rộng làn**.
- **Hai cạnh song song hướng đường đối với `Roadedge`:** Đặt **ra ngoài `Roadedge` khoảng `1/2` bề rộng làn**.
- **Hai cạnh song song hướng đường đối với `RoadMarker`:** Đặt **sát cạnh ngay bên ngoài**, tuyệt đối không cắt qua `RoadMarker`.
- **Chọn vị trí bắt đầu gán nhãn (`Mục 3.1.3 (1)`, `V1.3`):** Điểm đầu và điểm cuối quỹ đạo thường có point cloud không đầy đủ, nên được phép bỏ qua một phần vùng đường thiếu dữ liệu ở rìa để bắt đầu gán nhãn tại vị trí bằng phẳng, yếu tố đầy đủ hơn. Hai cạnh đầu–cuối của `Goodpolygon` khi đó về cơ bản **vuông góc với hướng lưu thông của đường**.
- **Loại trừ bổ sung (`海外案例补充`):** Không gán và loại trừ bằng `Goodpolygon` đối với làn đối diện tổng thể mờ (`对向整体模糊`), vùng mép đường đứt đoạn nghiêm trọng khó suy đoán bù (`断续严重`), và vùng bản đồ nền bị méo/vặn xoắn (`点云底图扭曲`).

### Quy trình kiểm duyệt Warning Tool và tiêu chuẩn chất lượng QC

- Mở `Warning Tool` ở bảng bên phải (đóng vai trò QC checklist bắt buộc ).
- Kiểm tra lần lượt từng mục cảnh báo: lỗi thật đã sửa xong → bấm **`Confirm`**; cảnh báo giả (`false alarm`) → bấm **`Ignore`**.
- Bấm **`Refresh`** để xác nhận không còn cảnh báo nào chưa xử lý. **Chỉ được nộp (submit) sau khi 100% cảnh báo đã được xác nhận.**
- Kiểm tra chéo chiếu ngược 2D (`2D Focus` / `Alt + 1`) để loại trừ lỗi cao độ bất thường trên `Roadedge` và `RoadMarker`.
- **Tiêu chuẩn KPI độ chính xác nghiệm thu (tham chiếu `300-10 v3.2.1` Phụ lục `4.1`):** Phần tử trọng yếu đạt **`≥ 99.5%`**, phần tử không trọng yếu đạt **`≥ 98%`**, và tỷ lệ đạt chuẩn tổng thể bàn giao nhà cung cấp đạt **`≥ 98%`**.

---

# Phần 4 · Quy chuẩn gán nhãn Lane — Đường tâm làn (V1.6 & đối chiếu 300-10 v3.2.1)

### Thuộc tính Đường tâm làn Lane (V1.2 và mã 300-10 v3.2.1)

Đường tâm làn (`Lane`) là đường nối ảo dạng `Polyline` biểu đạt chính giữa làn đường, thứ tự điểm bắt buộc **khớp với hướng xe chạy**.

- **`lane_id`:** Tự động tăng dần từ `0`.
- **`direction`:** `Một chiều` (`单向` / `One-way`, mã `300-10 = 0`) hoặc `Hai chiều` (`双向` / `Bidirectional`, mã `300-10 = 1`).
- **`type` — 14 loại làn đường (V1.2):**
  - `Làn thường` (`普通车道`, `300-10 = 0`): Làn xe cơ giới thông thường.
  - `Làn thủy triều` (`潮汐车道`, `300-10 = 1`): Làn đảo chiều theo giờ cao điểm; biên là 2 cặp vạch nét đứt kép màu vàng, thường có chữ `潮汐车道` và biển khung giờ/đèn giá long môn . Phân biệt với `Làn biến đổi` (`type = 2`): làn thủy triều đổi **chiều chạy tới/lùi**, còn làn biến đổi luôn chạy 1 chiều tới nút giao và chỉ đổi mũi tên rẽ/đi thẳng.
  - `Làn biến đổi` (`可变车道`, `300-10 = 2`): Chủ yếu tại nút giao, có chữ `可变车道` hoặc vạch răng cưa chéo màu trắng hướng vào lòng làn .
  - `Làn khẩn cấp` (`应急车道`, `300-10 = 3`): Làn chạy/dừng khẩn cấp; **cấm nối topo** với bất kỳ loại làn nào khác.
  - `Làn xe phi cơ giới` (`非机动车道`, `300-10 = 4`): Dành cho xe đạp, xe phi cơ giới, xe máy; **cấm nối topo** với làn cơ giới.
  - `Làn dành riêng cho xe buýt + Vịnh xe buýt (V1.2 / V1.6)` (`公交专用车道+公交港湾`, `300-10 = 5` chỉ làn buýt): Nhận diện qua 2 vạch đứt vàng, chữ `公交专用车道` / `BUS`, hoặc biển xanh xe buýt ; áp dụng cho **toàn bộ tâm làn tại vịnh dừng xe buýt (Mục 3.3)** và **làn hỗn hợp xe buýt + xe phi cơ giới (`Spec V1.6 Mục 3.1.4 (17)`)**.
  - `Làn chờ` (`等待车道`, `300-10 = 6`): Làn khu chờ rẽ trái / đi thẳng / rẽ phải cho ô tô tại nút giao.
  - `Làn khu vực không vạch` (`无线区域车道`, `300-10 = 7`): Dùng cho các đoạn nối trong vùng không vạch của kịch bản `N → M`, **`1 → N` và `N → 1` (`V1.5`)**.
  - `Làn khu vực không vạch trước trạm thu phí` (`收费站前无线区域车道`, `300-10 = 8`): Đoạn không vạch dẫn vào/ra trạm thu phí.
  - `Làn tàu điện nước ngoài` (`海外有轨电车车道`, chỉ `V1.2`): Chỉ gán khi có **cách ly vật lý** với làn cơ giới (áp dụng cả Hồng Kông); nếu dùng chung làn cơ giới hoặc nằm trong khu cấm dừng thì gán `Làn thường`.
  - `Làn xe taxi nước ngoài` (`海外出租车道`, chỉ `V1.2`): Làn dành riêng cho taxi.
  - `Làn dành riêng cho xe cảnh sát nước ngoài` (`海外警车专用道`, chỉ `V1.2`): Làn dành riêng cho xe cảnh sát.
  - `Làn siêu rộng không vạch nước ngoài` (`海外无线超宽车道`, chỉ `V1.2+`): Áp dụng theo Mục `3.7 (V1.5)` cho khu vực không vạch **`≥ 6 m`** *(đoạn `< 6 m` đổi sang `Làn thường` ở `V1.5`)*.
  - `Khác` (`其他`, `300-10 = 99`).

### Quy tắc hình học và Quan hệ Topo Đường tâm làn Lane (1→N, N→N, N→M)

- **Tính đầy đủ và ngưỡng bề rộng:** Gán mọi làn trong vùng hợp lệ (rõ thì gán thẳng, che một phần nhưng suy luận liên tục thì suy đoán bù, che kín không căn cứ thì không gán). Bề rộng làn phải **`≥ 2.5 m`** (ngoại trừ làn khẩn cấp, làn phi cơ giới, làn xe máy).
- **Ngắt đoạn và bắt dính (Topo):** Ngắt đoạn tại điểm đổi thuộc tính (`type`, `direction`) hoặc điểm tách/nhập topo; hai đoạn trước và sau bắt buộc **dùng chung đúng 1 tọa độ điểm (snap khớp chặt / `咬合连接`)**; góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`**.
- **Ràng buộc cấm nối topo:** Tuyệt đối **cấm nối** `Làn khẩn cấp` với bất kỳ loại làn nào khác; **cấm nối** làn xe cơ giới với `Làn xe phi cơ giới`. Cho phép nối cùng loại hoặc làn đặc biệt với làn thường (đoạn nối ưu tiên mang thuộc tính làn đặc biệt; nếu trước và sau đều là làn đặc biệt thì theo làn phía sau và nối thành 1 instance liên tục).
- **Làn mở rộng hoặc thu hẹp dần (`1 → N` / `N → 1`):** Điểm kết thúc đoạn chuyển tiếp là nơi vạch biên bắt đầu song song hướng đường. Nếu bề rộng sau biến đổi **`≥ 6 m`**: chia đều gần `3 m`/làn ($N = \lfloor W/3 \rfloor$) và nối topo `1 tách N`. Nếu **`< 6 m`**: không tách, nối `1-1` .
- **Thông số hình học khi tách `1 → 2` / nhập `2 → 1`:** Tâm làn tách/nhập cách vạch làn bên cạnh **`> 1.3 m`**; chiều dài đoạn tách/nhập **`< 90 m`**. Nhiều làn nhập vào: có vạch phân tách giữa các làn → nhập từng điểm riêng; không có vạch phân tách → gộp thành 1 đường rồi mới nhập vào làn chính.
- **Khu vực không vạch `N → N` (số làn không đổi, `V1.1`):** Thuộc tính trước và sau giống nhau → **không ngắt đoạn**, vẽ 1 đường liên tục. Thuộc tính thay đổi → ngắt đoạn và ưu tiên gán loại làn cơ giới đặc biệt (xe buýt / thủy triều / biến đổi).
- **Khu vực không vạch `N → M`, `1 → N` và `N → 1` (`V1.1` / cập nhật `V1.5` — `3.1.4 (10)`):** Phía gán nhãn nối **tất cả các cặp khả dĩ** ở `N → M` ($N \ne M$), ngắt đoạn ở hai mép vùng không vạch và gán `Làn khu vực không vạch` (`type = 7`) cho các đoạn nối ở giữa. **Từ `V1.5`, cả kịch bản `1 → N` và `N → 1` trong vùng không vạch cũng bắt buộc gán `Làn khu vực không vạch`.**
- **Tiếp giáp nút giao, bên trong Mặt nút giao và vạch dẫn hướng (`3.1.4 (11–12, 16)`, `3.13` — `V1.4`):**
  - Kéo `Lane` tới vị trí nút giao để bảo đảm kết nối hoàn chỉnh (kể cả khi trước/sau thiếu vạch làn): chiều **đi vào** dừng tại **`Stopline`** và không vượt quá `Stopline` (ngoại trừ `Làn khu chờ`); chiều **đi ra** kéo dài **tề biên (căn thẳng hàng)** với mép của **`Mặt nút giao`**.
  - Bên trong **`Mặt nút giao chữ T`** (`丁字路口面`, `3.13`): khi vạch biên trái và phải của làn đầy đủ → vẽ `Lane` bình thường, không cần ngắt đoạn.
  - Bên trong **`Mặt nút giao thường`** (`常规路口面`, `3.13`): ngoại trừ **`Làn khu chờ`**, **KHÔNG vẽ bất kỳ `Lane` nào khác**.
  - **Không** gán `Lane` bên trong vạch dẫn hướng nút giao (`guide line`, kể cả nút giao nước ngoài) và vạch dẫn hướng xe phi cơ giới đi ngang.

### Quy tắc Lane cho Làn quay đầu chuyên biệt và Vịnh dừng xe (Mục 3.2, 3.3)

- **Làn quay đầu chuyên biệt (`Mục 3.2`, `V1.2`):** Nối topo với tâm làn khác; đối diện nhiều làn cũng chỉ vẽ `1` làn quay đầu. Cấm xung đột luật giao thông: **cấm quay đầu** qua vạch liền đơn / vạch liền kép; vạch kép liền–đứt chỉ được quay đầu từ phía **nét đứt**.
- **Vịnh dừng xe buýt (`Mục 3.3`, `V1.2`):** Tâm làn vịnh xe buýt bắt buộc gán `Làn dành riêng cho xe buýt + Vịnh xe buýt` (`公交专用车道+公交港湾`). Khi giữa vịnh và làn cơ giới có vạch làn, nối tâm làn vào vịnh đúng hình thái.
- **Vịnh dừng khẩn cấp ven đường (`紧急停靠区`):** Có biển báo hoặc chữ sơn mặt đường → **không** vẽ tâm làn bên trong.
- **Vịnh dừng nằm phía ngoài làn xe phi cơ giới:**
  - Vạch ngăn giữa làn cơ giới và làn phi cơ giới là **nét đứt** → vẽ tâm làn nối thông vào vịnh, ngắt đoạn làn phi cơ giới trước và sau chỗ chuyển làn.
  - Vạch ngăn là **nét liền** → **không** vẽ tâm làn vào vịnh.
  - Mở song song thẳng không có tách/nhập → **không** tạo kết nối topo cho tâm làn vịnh dừng.

### Quy tắc Lane cho Làn siêu rộng không vạch và Đường có chỗ đỗ xe (Mục 3.4, 3.7)

- **Làn siêu rộng không vạch nước ngoài (`Mục 3.7`, cập nhật `V1.5`):**
  - Đường hai chiều tổng rộng **`≥ 6 m`**: chia đôi ranh giới hai chiều, mỗi bên chia đều `≥ 3 m`/làn, hướng **Một chiều**, loại `Làn siêu rộng không vạch nước ngoài` (chỉ vẽ vạch thực tế, không vẽ vạch ảo).
  - Đường hai chiều chỉ có 1 bên `≥ 6 m` hoặc đường một chiều `≥ 6 m`: chia đều phần `≥ 6 m` với `≥ 3 m`/làn, hướng **Một chiều**, loại `Làn siêu rộng không vạch nước ngoài`.
  - **Đổi mới `V1.5` cho đoạn `< 6 m`:** Đường hai chiều tổng khu xe cơ giới **`< 6 m`** → vẽ `1` đường **Hai chiều**, loại **`Làn thường`** (`普通车道`); đường một chiều **`< 6 m`** → vẽ `1` đường **Một chiều**, loại **`Làn thường`**.
  - *(Đối chiếu `300-10 v3.2.1` Mục `2.7`)*: bản cũ dùng ngưỡng `5 m–6 m` gán `1` làn và `6 m ≤ W ≤ 7.5 m` gán `2` làn (mỗi làn `> 3 m`).
- **Đường không vạch có chỗ đỗ xe (`Mục 3.7`, cập nhật `V1.5`):** **Không tính khu đỗ xe** vào vị trí đặt tâm làn — đặt `Lane` chính giữa phần mặt đường lưu thông thực tế, giữ đường thẳng đều theo dãy xe đỗ. **Không vẽ `Lane` cho chỗ đỗ xe.**
  - Tổng bề rộng phía có chỗ đỗ (gồm chỗ đỗ) **`< 6 m`** (`V1.5`): vẽ `Lane` giữa phần không tính chỗ đỗ, gán **`Làn thường`** (`普通车道`).
  - Tổng bề rộng phía có chỗ đỗ (gồm chỗ đỗ) **`≥ 6 m`** (`V1.5`): đoạn có chỗ đỗ vẽ giữa phần không tính chỗ đỗ và gán **`Làn siêu rộng không vạch nước ngoài`**; tại vị trí **hết chỗ đỗ xe** tạo kết nối topo **`1 tách nhiều`** chia đều `3 m`/làn cho đoạn rộng phía sau.
- **Đường thường có chỗ đỗ xe (`Mục 3.4` & `Mục 4`):** Phần lưu thông `W ≥ 3 m` và khe hở giữa ô đỗ `H < 10 m` → tách thành 2 làn; `W < 3 m` → giữ `1` làn thường. Dãy ô đỗ ven lề bản thân rộng `< 3 m` hoặc đường có bồn hoa cách ly cứng chỉ còn 1 làn chạy → bỏ qua chỗ đỗ xe, không gộp thành làn siêu rộng.

### Quy tắc Lane cho Vòng xuyến (Mục 3.5 V1.2 và đối chiếu 300-10)

- **Làn bên trong vòng xuyến (`V1.2 / V1.4 / Case V1.5`):** Có ít nhất `1` bên vạch làn → gán tâm làn; vạch bị mòn → gán khi phần còn thấy **`> 40%`** chu vi (hoặc có ký hiệu/đảo dẫn hướng xác nhận). **Lưu ý `V1.4` & Case `V1.5` (vòng xuyến siêu lớn kiểu Khải Hoàn Môn — Pháp):** Chỉ tạo đường tâm làn bên trong vòng xuyến khi thực tế **có vạch sơn mặt đường** và các làn đạt bề rộng thông thường (**khoảng `2.5–3 m`**); nếu lòng vòng xuyến hoàn toàn không có vạch sơn thì **KHÔNG vẽ `Lane`** *(không áp dụng quy tắc `Làn siêu rộng không vạch` Mục `3.7`)*.
- **Không nối khớp và ưu tiên khép kín:** Tâm làn trong vòng xuyến **không nối khớp (`不挂接`)** với tâm làn ra/vào ngoài vòng xuyến; nối khép kín thành vòng tròn (trừ khi bị vạch đi thẳng cắt qua); ưu tiên tâm làn trong vòng xuyến khi xung đột với làn ra/vào; không vẽ đè lên khu vực dẫn hướng (`Channelization Surface`).
- **Ra/vào vòng xuyến (`V1.2` vs `300-10`):**
  - Trong **`V1.2` (`3.5.2c`)**: Đủ 2 bên vạch → gán bình thường theo chiều dài vạch hai bên; chỉ 1 bên vạch → áp dụng quy tắc làn siêu rộng + số làn trước/sau ngựa vằn, ngắt theo vạch làn ngắn hơn, không nối khớp và không tạo topo.
  - Trong **`300-10` (`2.5`)**: Tâm làn đi **vào** vòng xuyến kết thúc tại `Stopline` trước Mặt nút giao vòng xuyến; tâm làn đi **ra** bắt đầu từ cạnh Mặt nút giao vòng xuyến.
- **Nhánh rẽ phải vòng xuyến (`3.5.4b`):** Khoảng cách giữa vạch vòng xuyến ngoài cùng bên phải và vạch rẽ phải **`< 4 m`** → vẽ `1` tâm làn ở giữa nối cả hai; **`> 4 m`** → vẽ tách riêng liên tục, không ngắt đoạn.

### Quy tắc Lane cho Trạm thu phí, Khu chờ ô tô và Đường chính–phụ (Mục 3.6, 3.8, 3.9)

- **Trạm thu phí (`Mục 3.6`):** Đoạn vào/ra không vạch suy đoán bù tâm làn, gán `Làn khu vực không vạch trước trạm thu phí` (`type = 8`), nối `1-1` thành **instance dài liên tục** với tâm làn bên trong trạm theo **"nguyên tắc gần nhất"** (góc kẹp nối nhỏ nhất); các làn tăng thêm (lối vào) hoặc dư ra (lối ra) nối topo theo nguyên tắc gần nhất.
- **Khu chờ ô tô (`Mục 3.8`):** Tâm làn khu chờ (`type = 6`) **xuyên qua vạch ngựa vằn** nối với tâm làn ngoài nút giao, ngắt đoạn và kết thúc tại `Stopline` của chính khu chờ ô tô đó. *(Ghi chú tích hợp `300-10 2.8`: `type = 6` không nối thành instance dài liên tục với các tâm làn khác.)*
- **Đường chính–phụ không hướng, không vạch (`Mục 3.9`):** Vẽ ngang chính giữa hai mép đường nhánh nối, snap vào tâm làn hai bên, điểm đầu ở phía đường xe Ego hướng sang đường phụ, gán **`Làn thường hai chiều`**. *(Ghi chú tích hợp `300-10 2.9`: thuộc tính topo được gán `merge` ở khâu tích hợp.)*

### Quy tắc Lane cho Đường cấp thấp và Đường nông thôn (Mục 3.10 V1.2 và đối chiếu 300-10)

- **Bề rộng lòng đường và đổi bề rộng (`3.10.1`):**
  - Đường nông thôn không vạch: xác định bề rộng theo `Roadedge`. Tại khúc cua, đoạn gãy khúc, cua chữ S đặt tâm làn chính giữa lòng đường. **Không** vẽ `Lane` lên đường đất / mặt đường chưa trải mặt.
  - Rộng **`< 6 m`** → `1` làn **hai chiều**.
  - Rộng **`> 6 m`** → theo **`V1.2`** gán **`2` làn một chiều** (`单向双车道`); đối chiếu **`300-10` (`2.10`)** trước đây gán **`2` làn hai chiều**.
  - Đoạn đổi bề rộng dài **`< 60 m`** → giữ nguyên cách gán ban đầu; dài **`> 60 m`** → tạo topo `1 tách 2` hoặc `2 gộp 1`.
- **Đường nhánh của đường cấp thấp (ngưỡng dài `≥ 10 m`, rộng `≥ 2.5 m` — dưới `2.5 m` không gán):**
  - Tâm làn đường nhánh vẽ song song với mép đường hai bên (`< 6 m` là `1` làn hai chiều; `> 6 m` theo `V1.2` là `2` làn một chiều).
  - **Khác biệt topo giữa 2 bản:** Theo **`V1.2` (`3.10.1 (5)`)**, đường nhánh cấp thấp **KHÔNG nối topo**. Theo **`300-10` (`2.10.1e`)**, đường nhánh cấp thấp **phải nối topo** (`< 6 m` chỉ nối topo nhập làn; `> 6 m` nối cả nhập làn và tách làn).

### Quy tắc Lane cho Thi công, Ngựa vằn không topo, Làn xe máy Brazil và Thiếu point cloud (Mục 3.11, 3.12, 3.15)

- **Thi công (`Mục 3.11.2`, `V1.1`):** Làn bị cọc tiêu tạm ngăn nhưng vẫn đi được → vẫn gán `Lane`; bị rào kín không đi được → không gán.
  - Khi **1 phần làn** bị vật cản cố định chắn: vạch ngăn làn bên cạnh là **nét đứt** (hoặc nét liền nhưng có biển/ký hiệu chỉ dẫn chuyển làn rõ) → chuyển làn trước chỗ rào sang làn đi được; vạch ngăn **nét liền** không có biển chỉ dẫn → cho phép cụt đầu tại chỗ chắn.
  - Khi **toàn tuyến** bị rào kín (hoặc cọc tiêu/rào nước bít kín đường — `Mục 4`) → ngắt cụt ngang bằng cạnh ngắn của vạch làn/mép đường, không chuyển sang tuyến khác.
- **Vạch qua đường (ngựa vằn) không có topo (`Mục 3.12` V1.2 vs `2.1.1 (12)` 300-10):**
  - `1` vạch ngựa vằn không rẽ trái/phải (và làn nhánh rẽ phải riêng qua ngựa vằn): `Lane` xuyên qua liên tục, không ngắt đoạn.
  - `2` vạch ngựa vằn không topo theo **`V1.2`**: **KHÔNG** gán Mặt nút giao, `Lane` xuyên qua liên tục không ngắt đoạn; **ngoại lệ `> 7 m`**: nếu hai vạch ngựa vằn cách nhau **`> 7 m`** và ở giữa có vạch làn thực tế → tách thành **2 kịch bản 1 vạch qua đường không topo độc lập**.
  - Đối chiếu **`300-10 v3.2.1` (`2.1.1 (12)`)**: kịch bản `2` vạch ngựa vằn không topo gán cả 2 vạch + phần giữa thành **Mặt nút giao** và **ngắt đoạn `Lane`**.
- **Làn xe máy Brazil (`Mục 3.15`, `V1.1`):** Nằm giữa lòng đường, có vạch kép xanh dương + trắng; **KHÔNG** vẽ `Lane` bên trong làn xe máy này.
- **Bổ sung `Spec V1.6` (`3.1.4 (17)`) & `Case V1.5–V1.6` (`海外案例补充`, cập nhật `2026-12-29`):** Xe buýt + xe phi cơ giới dùng chung 1 làn → chính thức gán **`Làn dành riêng cho xe buýt`** (`公交车专用道`, `Spec V1.6 Mục 3.1.4 (17)`); trùng làn thường + chuyên dụng → ưu tiên **`Làn thường`** (`Case 4.3`); đỗ xe hai bên khiến phần chạy ở giữa `< 2.5 m` (vd `~2.2 m`) nhưng xe vẫn đi qua được → vẽ `Border` biên chỗ đỗ hai bên và vẽ `Lane` theo chiều thực tế; làn xe phi cơ giới 2 chiều có vạch đứt ở giữa và 2 mũi tên ngược chiều hai bên (`双向的非机动车道`) → vẽ **`1` dây `Làn xe phi cơ giới` (`Hai chiều`) ở chính giữa**, vạch đứt ở giữa vẽ `Border` bình thường; khu dừng khẩn cấp cục bộ (`紧急停靠带`) không vẽ `Lane`, nhưng với **làn dừng khẩn cấp dọc cao tốc kiểu Pháp có vạch liền đứt quãng định kỳ (`欧洲S弯`, `12-28`)** thì nối liền 1 dây vạch liền và **CÓ vẽ `Làn khẩn cấp`** giữa vạch liền đó với `Roadedge` phải; tại **nút giao đặc biệt kiểu Đức (`欧洲S弯 — 特殊的交叉口`, `12-28`)** không vẽ Mặt nút giao, các làn đi thẳng chạy liên tục còn đầu làn chờ rẽ trái riêng & đầu nhánh phụ đi vào **ngắt rời**, không nối chuyển làn (sơ đồ: `[Sơ đồ Atlas: v16-europe-s-curve-and-brazil-cases.svg]`).
- **Thiếu đám mây điểm (`Mục 4`):** Kéo `Lane` bằng cạnh ngắn của vạch làn bên cạnh, không cần ngắt đoạn đồng bộ.

---

# Phần 5 · Quy chuẩn gán nhãn Border — Vạch làn đường (V1.6 & đối chiếu 300-10 v3.2.1)

### Thuộc tính Vạch làn đường Border và bảng remap vạch kép 101–106

Vạch làn đường (`Border`) là vạch kẻ tồn tại thực tế trên mặt đường dạng `Polyline`, thứ tự điểm bắt buộc **khớp với hướng xe chạy** *(riêng **`Border` có hướng `Hai chiều`**, theo **`V1.6 Mục 2.2.1` (`2026-12-23`)**, thứ tự điểm vẽ bắt buộc **khớp với hướng quỹ đạo xe thu thập**)*, bám chính giữa vệt sơn trên BEV và không vượt ra ngoài biên vệt sơn trên ảnh 2D (lỗi ngược chiều sửa bằng `Shift + R`; lỗi đặt điểm/zíc-zắc xem [ảnh trong bản PDF gốc], [ảnh trong bản PDF gốc], [ảnh trong bản PDF gốc]).

- **`border_id`:** Tự động tăng dần từ `0`.
- **`direction` :**
  - `Một chiều` (`单向` / `One-way`, `300-10 = 0`): Hướng trùng với hướng vẽ vạch làn.
  - `Hai chiều` (`双向` / `Bidirectional`, `300-10 = 1`): Gán khi là (1) vạch đơn phân cách 2 chiều ngược nhau, HOẶC (2) vạch kép khoảng cách **`< 50 cm`** ngăn cách 2 chiều ngược nhau (cả 2 vạch giữ cùng một thuộc tính hướng).
- **`type` — 10 loại vạch làn đường (V1.2):**
  - `Nét đứt` (`虚线`, `300-10 = 0`).
  - `Nét liền` (`实线` / `Solid Line`, `300-10 = 1`): Áp dụng cả cho vạch biên đảo dẫn hướng (`channelization line`, không cần ngắt đổi loại khi nét liền nối sang biên đảo dẫn hướng).
  - `Vạch dẫn hướng nút giao` (`路口引导线` / `guide line`, `300-10 = 2`): Phần kéo dài vạch làn xuyên qua ngã tư nối tới vạch làn mới sau nút giao.
  - `Vạch khu chờ tại nút giao` (`路口待行区线`, `300-10 = 3`): Khu chờ rẽ trái, đi thẳng, rẽ phải.
  - `Vạch giảm tốc dọc` (`纵向减速线`, `300-10 = 4`): Cặp vạch nét đứt hình thoi/tứ giác song song hai bên làn trên cao tốc/đường trên cao.
  - `Vạch cũ / vạch bỏ qua` (`旧线（忽略线）`, `300-10 = 5`): Dấu vết vạch cũ, vết cào xước, vạch cũ khi thi công cải tạo làn .
  - `Vạch dẫn hướng xe phi cơ giới - nét đứt` (`非机动车引导线-虚线`, chỉ `V1.2`): Biên làn xe phi cơ giới qua nút giao dạng nét đứt.
  - `Vạch dẫn hướng xe phi cơ giới - nét liền` (`非机动车引导线-实线`, chỉ `V1.2`): Biên làn xe phi cơ giới qua nút giao dạng nét liền.
  - `Vạch giảm tốc zíc-zắc nước ngoài` (`海外折线减速线`, `zig-zag markings`, chỉ `V1.2`): Gán **đường thẳng** dọc ranh giới `border` hai bên trái/phải .
  - `Khác` (`其他`, `300-10 = 99`).
- **Bảng remap mã vạch kép / ba / bốn phía tích hợp (`300-10 v3.2.1` Mục `1.2`):**
  - Vạch kép (khoảng cách giữa 2 vạch **`< 30 cm`**): `101` = trái liền phải đứt, `102` = trái đứt phải liền, `103` = hai vạch liền, `104` = hai vạch đứt.
  - Vạch ba (`105`, khoảng cách `< 25 cm`) và vạch bốn (`106`, khoảng cách `< 25 cm`): phía tích hợp đều ánh xạ lại thành **vạch liền**.
- **`color`:** `Trắng` (`0`), `Vàng` (`1`), `Đỏ` (`2`), `Xanh dương` (`3`), `Xanh lá` (`4`), `Không thể nhận diện` (`99`). Nếu bị khu vực cấm dừng đè kín hoàn toàn không nhận biết được màu gốc → gán theo **màu của khu vực cấm dừng** .
- **`width` (Độ rộng):** `Nét mảnh` (`细线`, `< 20 cm`, `300-10 = 0`) và `Nét dày` (`粗线`, `> 20 cm`, `300-10 = 1`).

### Quy tắc ngắt đoạn, nối đơn sang kép và giao cắt của Border

*(Sơ đồ minh họa tổng hợp 9 ca bắt buộc cắt & 5 ca không cắt: `[Sơ đồ Atlas: border-split-9-must-cut.svg]`, `[Sơ đồ Atlas: border-split-5-no-cut.svg]`.)*

- **Ngắt đoạn khi đổi thuộc tính & tính độc lập 2 bên làn:** Khi thay đổi bất kỳ thuộc tính nào (`direction`, `type`, `color`, `width`) → bắt buộc ngắt đoạn (`Y`) và **bắt dính (`snap`)** hai đầu mút chung 1 điểm . Lưu ý hai `Border` song song ở hai bên của một làn xe (`~2.5–3.5 m`) **độc lập nhau, KHÔNG cần cắt cho bằng đầu–cuối theo nhau**.
- **Ngắt đoạn đồng bộ vạch kép (`< 50 cm`):** Khi 1 trong 2 vạch của cặp vạch kép chạy sát nhau (`< 50 cm`) đổi thuộc tính cần ngắt đoạn → vạch còn lại cũng phải **ngắt tại cùng mặt cắt ngang** .
- **Nối vạch đơn sang vạch kép:** Bắt buộc ngắt đoạn tại điểm chuyển đơn ↔ kép; đầu mút vạch đơn **snap vào vạch có góc lệch nhỏ hơn** trong cặp vạch kép; đầu mút vạch còn lại của cặp vạch kép **để hở (`悬空`)** .
- **Giao cắt `1 ↔ nhiều` (tách/nhập làn):** Nếu thực tế vạch sơn nối liền không có khe hở (như mũi nhọn dải dẫn hướng) → ngắt tại chỗ giao và **snap thành 3 đường chung 1 điểm**. Nếu thực tế có khe hở / miệng mở → không ngắt đoạn, vẽ riêng từng đường đúng thực tế.
- **Cua chữ U (`U-shaped bend`), đảo dẫn hướng và kịch bản 4 vạch chữ U:** Theo SOP `3.4.2`, ngắt đoạn tại đỉnh vòng cua chữ U; **không cần ngắt** khi nét liền chuyển sang vạch biên đảo dẫn hướng (giữ 1 dây `Nét liền`). Với kịch bản 4 vạch quay đầu chữ U (`3.1.5 (10)` ), hai vạch trắng ngoài cùng dừng tại tiếp điểm bắt đầu cung tròn (không vẽ đoạn cung); cặp vạch vàng kép bên trong ngắt đoạn tại cùng mặt cắt ngang với đầu mút vạch trắng.
- **Không cắt `Border` khi `Lane` nhập topo cắt ngang (`Q&A #15`):** Chỉ cắt `Lane` chính tại điểm nhập (`Y` + `F3`), giữ nguyên `Border` nét đứt.

### Quy tắc xử lý Border bị che khuất, vật cản và khu vực cấm dừng

- **Nắp cống, vá đường, xe cộ che mờ cục bộ (`3.1.5 (11)`):** Trước và sau cùng loại → nối thông cùng loại đó; trước và sau khác loại → đoạn bị che gán **`Nét đứt`**.
- **Vật cản cố định không di dời được** (khối bê tông, lan can — `3.1.5 (12)`): Gán phần nhìn thấy; che kín hoàn toàn thì **không gán**.
- **Vật cản di dời được** (cọc tiêu, rào chắn nước, xe cộ, đèn giao thông di động):
  - Vẫn nhận diện được (`3.1.5 (13)`) → vẽ trung thực, giữ nối thông.
  - Che ngắt quãng có đoạn không nhận diện được (`3.1.5 (14)`): trước và sau cùng loại → bù nối thông cùng loại đó; trước và sau khác loại → đoạn không nhận diện được gán **`Nét liền`**.
- **Khu vực cấm dừng đỗ đè lên vạch làn:**
  - Đè trên đoạn đường (`3.1.5 (15)`): trước và sau cùng loại → bù nối thông cùng loại đó; khác loại → đoạn bị đè gán **`Nét liền`**.
  - Đè tại chỗ mở (`豁口`) và vị trí tách/nhập làn (`3.1.5 (16)`) → **không cần gán**.
- **Vạch làn sát bó vỉa (`3.1.5 (17)`):** Khi có vạch sơn trắng/vàng sát mép đường → **gán cả `Border` và `Roadedge`**.

### Quy tắc Border theo kịch bản đường không vạch, vòng xuyến, thi công và làn xe máy Brazil

- **Đường không vạch & chỗ đỗ xe (`Mục 3.4`, `3.7`, `Q&A`):** Chỉ vẽ `Border` khi trên mặt đường **có vạch kẻ thực tế**; tuyệt đối **không suy đoán bù `Border` ảo**. Tại đường thường có chỗ đỗ (`3.4`): nếu phần lưu thông `W ≥ 3 m` vẽ `Border` theo vạch thực tế tại ranh giới chỗ đỗ; nếu `W < 3 m` **không** vẽ vạch nét đứt biên chỗ đỗ.
- **Vòng xuyến (`Mục 3.5`):** Vẽ theo vạch thực tế; vạch làn trong vòng xuyến chỉ ngắt đoạn khi bị mòn hoàn toàn **`> 15 m`**; dưới `15 m` vẫn vẽ liền 1 đường.
- **Bên trong Mặt nút giao (`Mục 3.13`, `V1.4`):** Trong **`Mặt nút giao chữ T`**, vạch làn thực tế liên tục thì **không cần ngắt đoạn** (`Nét liền` / `Nét đứt` theo thực tế). Trong **`Mặt nút giao thường`**, vạch làn gán theo loại thực tế thuộc 4 loại: `Vạch dẫn hướng nút giao`, `Vạch khu chờ tại nút giao`, `Vạch dẫn hướng xe phi cơ giới - nét đứt` hoặc `- nét liền`.
- **Vạch dừng kép (`Mục 3.1.7 (5)`):** **Không** gán `Border` nằm giữa vạch dừng xe cơ giới và vạch dừng xe phi cơ giới.
- **Thi công — phân biệt vạch mới và vạch cũ (`Mục 3.11.1`):** Vạch mới và cũ chồng lấn → bỏ qua vạch cũ, gán theo loại vạch mới. Không chồng lấn, nhạt màu hơn hoặc xung đột quỹ đạo / đoạn trước–sau → gán `Vạch cũ / vạch bỏ qua`. Khi độ rõ ngang nhau tại công trường: thường **vạch vàng là mới, vạch trắng là cũ** (gán vạch trắng là `Vạch cũ / vạch bỏ qua`).
- **Làn xe máy Brazil (`Mục 3.15`, `V1.1` & Case `巴西` `2026-12-24` ):** Vẽ riêng `1` đường theo tâm **vạch xanh dương** và `1` đường theo tâm **vạch trắng**, gán đúng màu thực tế; **ngắt đoạn** tại vị trí chuyển đơn ↔ kép ở đầu và cuối làn xe máy. Khi cặp vạch xanh–trắng chuyển đổi giữa **nét liền ↔ nét đứt** (`Case 2026-12-24`), tại điểm đổi kiểu nét **bắt buộc snap nối liền lại với nhau, không để hở** (giống chuyển liền ↔ đứt thông thường).
- **Tấm phản quang, ô xe buýt & `Case V1.5–V1.6` (`Mục 4`, `海外案例补充`, cập nhật `2026-12-29`):** Tấm phản quang thấp gắn trên vạch làn → chỉ gán `Border`. Ô dừng xe buýt trên đường → gán `Border` theo thuộc tính vạch trước/sau ô, bỏ qua vạch ô đỗ xe buýt. Vạch giảm tốc dọc nước ngoài (tam giác cách đều ngoài nét đứt) → `Vạch giảm tốc dọc`. Vạch đổi nhiều màu → ngắt tại từng điểm đổi màu. Vạch cũ bị mòn → vẫn gán `Vạch cũ / vạch bỏ qua`. Vạch liền kép đứt đoạn kiểu Úc → dừng đúng chỗ đứt, không nối qua khoảng hở. Đường 2 chiều `< 6 m` (và mọi `Border` hướng `Hai chiều` theo `V1.6 Mục 2.2.1`) → hướng điểm `Border` theo quỹ đạo xe thu thập. Vạch liền bị gạch chéo `×` do thi công → bỏ dấu `×`, vẽ đường liền loại `Vạch cũ`. Đảo dẫn hướng viền kép → vẽ `Border` cả 2 mép (ngắt khi đổi đơn ↔ kép); không vẽ vạch vuông góc hướng đường bên trong đảo dẫn hướng gần nút giao. **Case đặc thù `法国 & 欧洲S弯` (`2026-12-22..29`):** (1) Pháp: tổ hợp `đứt + liền` không rõ ngữ nghĩa trong nút giao → vẽ trung thực theo thực tế (`Nét đứt` / `Nét liền`), **đoạn vạch kép dài (nét đứt song song `≥ 3 m`) bắt buộc ngắt đồng bộ đơn ↔ kép (`Y`)**, **đoạn ngắn (`< 3 m`) không ngắt đồng bộ**; khung vạch liền chữ `U` có ký hiệu `>` tăng cường làn xe đạp trước mũi đảo (`12-24`) → chỉ vẽ `Border` vạch liền ngoài, không gán `Vùng đảo dẫn hướng`. (2) Châu Âu S-Curve (`12-28`): vạch liền làn khẩn cấp ngoài cùng bên phải có khoảng hở đứt quãng định kỳ (kiểu Pháp `N104`) → **KHÔNG ngắt đoạn**, nối liền thành `1` dây `Nét liền` liên tục + vẽ `Làn khẩn cấp` bên phải; cụm 3 vạch nét đứt ngang sau `Stopline` (kiểu Đức) → dải 1–2 gán `Zebra` (không vẽ `Border` cho vạch 1–2), **vạch nét đứt ngang thứ 3** gán `1` dây `Border` loại **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** nối giữa 2 `Roadedge` (sơ đồ: `[Sơ đồ Atlas: v16-safety-islands-and-france-cases.svg]`, `[Sơ đồ Atlas: v16-europe-s-curve-and-brazil-cases.svg]`).

---

# Phần 6 · Quy chuẩn gán nhãn Roadedge — Mép đường (V1.6, SOP & 300-10 v3.2.1)

### Thuộc tính Mép đường Roadedge (V1.2 và 300-10 v3.2.1)

Mép đường (`Roadedge`) là ranh giới vật lý xác định vùng lưu thông của tuyến đường dạng `Polyline`, thứ tự điểm bắt buộc **khớp với hướng xe chạy** của làn cùng phía và bám sát chân tiếp giáp mặt đường.

- **`road_edge_id`:** Tự động tăng dần từ `0`.
- **`type` — 3 loại mép đường (giống nhau ở cả `V1.2` và `300-10 v3.2.1`):**
  - **`Mép đường phẳng`** (`平路沿` / `Flat curb` / `Flat_curb` / `boundary`, `300-10 = 0`): **Không có thay đổi đột ngột về cao độ**, có sự thay đổi chất liệu mặt đường và **là ranh giới không nên chạy đè qua** (ví dụ ranh giới giữa mặt đường nhựa và nền đất, bãi cỏ, nền đá lát vỉa hè hạ cốt ). Ranh giới phẳng giữa mặt nhựa và mặt xi măng cho phép xe chạy qua thì **KHÔNG** tính là mép đường phẳng.
  - **`Mép đường có thay đổi cao độ`** (`高度变化路沿` / `Height-varying curb`, `300-10 = 1`): Bó vỉa đá cao, hàng rào/lan can (`fence`), hộ lan, tường/dải phân cách bê tông, cọc phân làn (`traffic_column`), rào chắn nước (`water_horse`), gờ phân cách thấp, bục điều tiết và mọi mép đường có chênh lệch cao độ .
  - **`Khác`** (`其他` / `Other`, `300-10 = 99`).

### Quy tắc hình học, suy đoán bù và ngắt đoạn 40 cm của Roadedge

- **Vị trí lấy mép đường (`3.1.6 (7)`):** Có hộ lan/lan can nhô cao → lấy **cạnh dưới (chân) của hộ lan**. Không có hộ lan nhô cao → chọn ranh giới đường có ngữ nghĩa rõ ràng và nối thành đường cong hoàn chỉnh.
- **Tính độc lập (`3.1.6 (9)`):** Miễn `Roadedge` nhìn thấy được hoặc đủ điều kiện suy đoán bù là phải gán nhãn, bất kể gần đó có `Border` hay không. Nếu có vạch sơn sát bó vỉa → gán **cả `Border` và `Roadedge`**.
- **Đổi thuộc tính & tính liên tục trên cùng 1 dải mép đường cùng chiều:** Khi đổi giữa `Flat_curb` ↔ `Height-varying curb` trên cùng 1 chiều → ngắt đoạn và **snap nối liền** tại điểm chuyển loại. **Cập nhật `V1.3` (`3.1.6 (12)`):** Nếu mép có cao độ và mép phẳng **xen kẽ nhau trong cự ly ngắn** → **không cần ngắt đoạn**, vẽ liền 1 đường và gán loại **`Height-varying curb`** (`Mép đường có thay đổi cao độ`).
- **Biên ngã rẽ nằm giữa 2 mép đường ngược chiều nhau (`3.1.6 (10)`):** Áp dụng cho mọi ngã rẽ (ngã tư, ngã ba, tách/nhập, chỗ mở quay đầu, lối vào khu dân cư/bãi xe/trạm xăng — bất kể có vạch dừng/ngựa vằn hay không). Nếu biên ngã rẽ nằm giữa **2 mép đường lân cận ngược chiều nhau** → bắt buộc **ngắt đôi** tại chính giữa hoặc góc kẹp lớn nhất, **khe hở ngắt không vượt quá `40 cm`**. *(Đây là trường hợp duy nhất trong toàn bộ quy chuẩn có quy định khe hở `≤ 40 cm`.)*
- **Suy đoán bù mép đường (`路沿脑补`, `3.1.6 (8)`):**
  - **Được phép:** Point cloud BEV thưa hoặc bị che một phần nhưng qua ảnh camera 2D xác định được hình dạng và vị trí tương đối. **`(V1.3)` Trên đường thẳng phẳng bị che khuất từng phần, có thể kéo thẳng trực tiếp qua đoạn bị che, bảo đảm vị trí và cao độ các điểm hình dạng chính xác.**
  - **Không suy đoán bù:** Point cloud mất hoàn toàn cả đoạn, hoặc ảnh camera thấy hình thái phức tạp (khúc gấp, khe hở) khiến sai số lớn.
- **Hai tiểu đảo an toàn bó vỉa cao gần nút giao (`3.1.6 (3)`, `V1.6` bổ sung):** Khi gần nút giao có 2 tiểu đảo an toàn nhỏ có bó vỉa cao rõ rệt ghép thành cụm, phân xử theo cao độ ngoại biên nối giữa 2 đảo:
  - **`3a.` Ngoại biên bằng phẳng, không có thay đổi cao độ** (lối đi bộ mặt nhựa phẳng nằm giữa 2 đảo): **tách riêng 2 tiểu đảo** để gán `Roadedge` độc lập, đồng thời gán vạch ngựa vằn cắt ngang qua thành **1 đa giác duy nhất (nguyên khối liền mạch)**.
  - **`3b.` Ngoại biên có cao độ lên xuống (`高度起伏`)** (mép bó vỉa hạ thấp/dốc nhẹ ở giữa rồi cao trở lại): **gộp 2 tiểu đảo thành 1 khối `Roadedge` duy nhất**, gán loại **`Height-varying curb`** (`Mép đường có thay đổi cao độ`, đối chiếu `Case 4.2`).
- **Đảo giao thông & bục điều tiết (`3.1.6 (11)`):** Thứ tự điểm luôn khớp theo **hướng xe chạy** của dòng xe đi qua .

### Quy tắc Roadedge trong kịch bản vật cản, tuyết, nông thôn, lối vào và hốc vỉa hè

- **Thời tiết tuyết phủ (`3.1.6 (1)`):** Gán `Roadedge` dọc theo **viền ngoài đống tuyết**.
- **Bồn hoa & chỗ mở dải phân cách (`3.1.6 (2)`, `3.2` ):** Bám theo **đường cong chữ U** để gán hoàn chỉnh. Tại chỗ mở quay đầu: dải phân cách là **bồn hoa bề ngang rộng** → bám sát viền bồn hoa; là **hộ lan bề ngang hẹp** → không cần thể hiện bề ngang hộ lan.
- **Vật cản cố định liên tiếp (`3.1.6 (3)`, `300-10 2.1.3 (3)` ):** Tường rào thi công, cột chắn, khối bê tông liên tiếp → vẽ `Roadedge` theo xu hướng hàng vật cản (`Border` vẫn gán trung thực theo thực tế). *(Lưu ý `300-10 2.1.3 (3)`: nếu `Roadedge` lấn vào làm làn còn `< 2.5 m` bề rộng và phía trước không có vạch dẫn hướng chuyển làn → đường tâm làn đó phải gán là **đường cụt / `断头路`**.)*
- **Vật cản di dời được (`3.1.6 (4)` ):** Cọc tiêu tạm thời khi ranh giới đường rõ ràng → **không** vẽ theo vật cản, gán theo mép đường thực tế.
- **Đường dân sinh nông thôn (`3.1.6 (5)`):** Mặt nền liền kề đồng nhất/tương đồng → không gán mép đường; chỉ bám sát mép các vật thể nhô ra thực tế (nhà cửa, hố cây, bồn hoa, cột điện).
- **Lối vào khu dân cư, hầm đỗ xe ngầm (`3.1.6 (6)`):** Kéo dài `Roadedge` vào trong lối vào với chiều dài phần kéo dài **không nhỏ hơn bề rộng lối vào**.
- **Trạm thu phí (`3.6`) & Đường cấp thấp (`3.10.2`):** Gán liên tục mép đường hai bên đoạn vào/ra trạm thu phí (suy đoán bù hợp lý khi point cloud thưa); ở đường cấp thấp bám sát khúc cua, đoạn gãy khúc, cua chữ S và mép xi măng gãy khúc.
- **Hốc vỉa hè lát đá có hàng rào sắt bịt kín (`Q&A #1` ):** Không được bỏ trống khoảng hở. Nối tiếp dọc mép ngoài tiếp giáp mặt đường nhựa: đoạn hạ cốt phẳng ngang mặt đường gán `Flat_curb`, đoạn bó vỉa bắt đầu nhô cao rõ rệt ngắt đổi sang `Height-varying curb`.
- **Bổ sung `Case V1.5` (`海外案例补充`):** Dải phân cách gần nút giao có cao độ thay đổi ở đoạn giữa → vẽ liền 1 dây `Height-varying curb`. Dốc xi măng ven lề → vẽ dọc chân dốc giao mặt đường. Vật cản/lan can cố định liên tiếp mép trong bên phải → nối thẳng theo mép trong. Mép đường phẳng ở góc cua nút giao (`路口转弯处无高度的路沿`): có **`≥ 3` cột cảnh báo (`警示柱`)** gần đó → **`Height-varying curb`**; dưới `3` cột hoặc không có → **`Flat_curb`**. Dải dừng khẩn cấp cao tốc: *có cách ly vật lý* → có thể bỏ phần mở rộng, vẽ theo tuyến trước khi mở rộng (phẳng = `Flat_curb`, cao độ = `Height-varying curb`); *chỉ vạch kẻ* → vẽ `Border` + `Roadedge` ngoài đã mở rộng, không nối `Lane`.

### Kiểm soát lỗi cao độ Roadedge trên nền tảng web

- Lỗi cao độ (`elevation errors`) là lỗi trọng tâm nhất của `Roadedge` (thường tạo dạng gợn sóng / tàu lượn `roller-coaster` nếu vẽ trực tiếp lên đỉnh bó vỉa ).
- **Cách vẽ chuẩn :** Vẽ đường lùi vào trong lòng mặt đường nhựa bên cạnh → bấm **`H`** bám cao độ mặt đất → dời ngang ra đúng chân mép đường thực tế.
- **Thứ tự vẽ với `Lane`:** Nếu `Roadedge` đồng thời là biên của `Lane` → **vẽ `Roadedge` trước**, rồi mới vẽ `Lane`.

---

# Phần 7 · Quy chuẩn gán nhãn Stopline — Vạch dừng (V1.6 & đối chiếu 300-10 v3.2.1)

### Thuộc tính Vạch dừng Stopline (V1.2 và mã 300-10 v3.2.1)

Vạch dừng (`Stopline`) là đoạn thẳng `Polyline` gồm **2 điểm đầu–cuối** kẻ ngang trước chiều xe chạy (khuyến nghị vẽ từ trái sang phải bằng phím `L`, bắt dính vào `Border` hai bên), bám chính giữa vệt sơn trên BEV và không vượt ra ngoài vệt sơn trên ảnh 2D.

- **`stopline_id`:** Tự động tăng dần từ `0`.
- **`type` — 4 loại trong `Nước ngoài V1.2`:**
  - **`Vạch giảm tốc nhường đường`** (`减速让行线`, `300-10 = 0` ): Hai vạch nét đứt song song màu trắng kèm ký hiệu tam giác ngược gần đó, đặt tại nút giao yêu cầu giảm tốc nhường xe tuyến chính. Khi có `≥ 2` vạch song song, vẽ tại **vạch đầu tiên theo chiều xe chạy (gần xe Ego nhất)**.
  - **`Vạch dừng`** (`停止线`, `300-10 = 1` ): Vạch dừng tiêu chuẩn (nét liền đơn hoặc kép kèm chữ `停`).
  - **`Vạch dừng nước ngoài`** (`海外停止线`, chỉ `V1.2` ): Đặt tại nút giao hoặc lối ra/vào vòng xuyến, yêu cầu dừng trước vạch. **Quy tắc đặt vị trí:** Gán nhãn tại **vạch nét đứt gần xe Ego nhất**.
  - **`Khác`** (`其他` / `Other`, `300-10 = 99`).
- **Khác biệt ở `300-10 v3.2.1`:** Bản `300-10` có `Stopline type = 2` (`slow_warning` — biển cảnh báo giảm tốc nhường đường, vẽ `1` đường tại cạnh đáy tam giác) và chưa có `Vạch dừng nước ngoài`. Trong `V1.2`, `slow_warning` đã chuyển hẳn sang `RoadMarker`.

### Quy tắc vẽ Stopline dạng ngang, nghiêng, bậc thang, làn thủy triều và vạch dừng kép

- **Vẽ 1 đường duy nhất** cho mỗi vạch dừng thực tế (`3.1.7 (1)`).
- **Vạch dừng ngang và vạch dừng nghiêng (`3.1.7 (3)` ):** Nhiều làn thẳng hàng (dù vuông góc hay nghiêng chéo) vẽ chung **1 đoạn thẳng 2 điểm**.
- **Vạch dừng dạng bậc thang (`3.1.7 (2)` ):** Các làn có vị trí vạch dừng lệch nhau theo chiều dọc → vẽ **mỗi nhóm thẳng hàng một vạch dừng riêng**.
- **Vạch dừng làn thủy triều (`3.1.7 (4)` ):** Làn thủy triều gần nút giao có vạch nét đứt hoặc tổ hợp `nét liền + nét đứt` vuông góc chiều xe chạy → **bắt buộc gán là `Stopline`**. Nếu thẳng hàng với vạch dừng thường → vẽ gộp `1` đường; nếu lệch bậc thang → vẽ tách riêng.
- **Kịch bản vạch dừng kép (`双停止线`, `3.1.7 (5)` ):**
  - **Chỉ gán `Stopline` cho vạch dừng xe cơ giới.**
  - **KHÔNG** gán `Stopline` cho vạch dừng xe phi cơ giới và vạch dừng xe cỡ lớn phía trước.
  - **KHÔNG** gán `Border` giữa hai vạch dừng.
  - Vùng giữa hai vạch dừng gán thành `RoadMarker` loại **`Khu chờ xe phi cơ giới`** (`非机动车等待区` / `Non-motorized vehicle waiting area`).
  - **Phạm vi áp dụng:** Chỉ áp dụng cho cụm **vạch dừng kép xếp trước–sau**; cả 3 tài liệu gốc Feishu (`Spec V1.5`, `SOP`, `Case V1.5`) **không** có điều khoản cấm kéo 1 **vạch dừng đơn** liền mạch sang làn xe phi cơ giới bên cạnh (áp dụng `3.1.7 (1, 3)` theo vệt sơn thực tế).
- **Phân biệt Vạch giảm tốc nhường đường và Vạch dừng trên vạch nét đứt (`3.1.7 (6)`, `V1.3`):**
  - Vị trí dừng là **nét đứt** và gần đó có **tam giác ngược giảm tốc nhường đường** → gán **`Vạch giảm tốc nhường đường`** (`减速让行线`), **kể cả khi nút giao có đèn giao thông hoặc biển báo khác**.
  - Vị trí dừng là **nét đứt** và gần đó có **biển báo mang ý nghĩa dừng** (như biển `STOP`) → gán **`Vạch dừng`** (`停止线`), **kể cả khi nút giao không có đèn giao thông**.
- **Bổ sung `Case V1.5–V1.6` (`海外案例补充`):** Vạch dừng nước ngoài trong nút giao / vị trí rẽ hoặc tổ hợp `đứt + liền` → phán đoán theo ngữ nghĩa dừng thực tế, gán **`Vạch dừng nước ngoài`**. **Case đặc thù Pháp (`2026-12-22`):** các vạch trắng `nét liền + nét đứt dày` tỏa quanh đảo sơn tròn ở giữa nút giao → gán **`Vạch dừng nước ngoài`** (`海外停止线`, sơ đồ: `[Sơ đồ Atlas: v16-safety-islands-and-france-cases.svg]`). Case kiểu Úc: vạch nét đứt ngang có ngữ nghĩa nhường đường → `Stopline` (**`Vạch giảm tốc nhường đường`**); vạch nét đứt chia làn dọc liền kề → `Border` (**`Nét đứt`**).

### Quan hệ giữa Stopline với Đường tâm làn Lane và Mặt nút giao

- **Ranh giới Mặt nút giao (`3.1.8 (6.2)`, `3.13`, `V1.4`):** Cạnh đi vào của Mặt nút giao (`路口面` / `Intersection Approach`) phải song song và sát khít ngay sau `Stopline` xe cơ giới, **KHÔNG bao gồm `Stopline`**.
- **Vạch dừng bậc thang kết hợp Mặt nút giao (`3.13 (1)`):** Lấy **vạch dừng gần nút giao nhất** làm cạnh đi vào của Mặt nút giao.
- **Điểm dừng và kéo tề biên của `Lane` (`3.1.4 (11)`, `V1.4` & `Q&A #5`):** `Lane` đi vào nút giao **dừng lại ngay tại `Stopline` xe cơ giới**, không vẽ vượt qua `Stopline` vào khu chờ xe phi cơ giới hay vào trong ngã tư; `Lane` đi ra kéo dài **tề biên** với cạnh thoát của `Mặt nút giao`.
- **Ngoại lệ khu chờ ô tô (`3.8`):** Chỉ riêng đường tâm làn của khu chờ ô tô (khu chờ rẽ trái / đi thẳng) đi xuyên qua vạch ngựa vằn và ngắt đoạn kết thúc tại `Stopline` của chính khu chờ ô tô đó.

---

# Phần 8 · Quy chuẩn gán nhãn RoadMarker — Ký hiệu mặt đường và Mặt nút giao (V1.6 & 300-10 v3.2.1)

### Nhóm RoadMarker dạng Khung chữ nhật xoay (Mũi tên, Ký hiệu cấm, Cảnh báo)

Dùng công cụ **Khung chữ nhật xoay (`Rotated Rectangle`, phím `T`)**; xoay góc bằng `Q`/`W` và tinh chỉnh bằng mũi tên lên/xuống; hướng khung trùng **hướng mũi tên / chiều xe chạy**. *(Ghi chú `300-10 2.1.5`: khi gán `polygon` cho mũi tên, điểm bắt đầu đặt ở góc trên bên trái tính theo hướng mũi tên dọc chiều làn.)*

- **Mũi tên đơn (6 loại):** `Mũi tên đi thẳng` (`直行箭头`, `300-10 = 0`), `Rẽ cong trái hoặc nhập làn trái` (`左弯或向左合流`, `1`), `Rẽ cong phải hoặc nhập làn phải` (`右弯或向右合流`, `2`), `Mũi tên rẽ trái` (`左转箭头`, `3`), `Mũi tên rẽ phải` (`右转箭头`, `4`), `Mũi tên quay đầu` (`掉头箭头`, `5`).
- **Mũi tên tổ hợp (7 loại):** `Đi thẳng + rẽ trái` (`6`), `Đi thẳng + rẽ phải` (`7`), `Đi thẳng + quay đầu` (`8`), `Đi thẳng + rẽ trái + rẽ phải` (`9`), `Đi thẳng + rẽ trái + quay đầu` (`10`), `Rẽ trái + rẽ phải` (`11`), `Rẽ trái + quay đầu` (`12`).
- **Ký hiệu cấm (4 loại):** `Ký hiệu cấm 'X'` (`X禁止符`, `13`, thường đi kèm mũi tên vàng), `Mũi tên cấm rẽ trái` (`14`), `Mũi tên cấm rẽ phải` (`15`), `Mũi tên cấm quay đầu` (`16`).
- **Ký hiệu cảnh báo & tiện ích bổ sung ở V1.2 (5 loại):** `Ký hiệu báo trước vạch qua đường` (`人行横道预告图案`, hình thoi trắng), `Biển/ký hiệu cảnh báo giảm tốc nhường đường` (`slow_warning` / `减速让行标志`, tam giác ngược — bản `300-10` để ở `Stopline type = 2`), `Gờ giảm tốc` (`减速带`, rộng mặt cắt `25–45 cm`, cao `3.5–6.5 cm`, sọc vàng-đen hoặc đỏ-trắng), `Biển/ký hiệu người đi bộ` (`行人标志`), `Biển/ký hiệu xe đạp` (`自行车标志`).
- **Mũi tên & ký hiệu đặc thù nước ngoài dạng khung (3 loại):** `Mũi tên vòng xuyến chếch trái nước ngoài` (`海外左前环岛箭头`, `300-10 = 25`), `Mũi tên vòng xuyến chếch phải nước ngoài` (`海外右前环岛箭头`, `300-10 = 26`), `Ký hiệu giảm tốc nhường đường nước ngoài` (`海外减速让行标志`, chỉ `V1.2`).

### Nhóm RoadMarker dạng Đa giác (Polygon) và Đặc thù nước ngoài

Dùng công cụ **Đa giác (`Polygon`, phím `T`)** vẽ **ngược chiều kim đồng hồ** cho toàn bộ vùng chức năng dạng mặt (`V1.2` tổng cộng `36` loại `RoadMarker`; `300-10` có `28` loại):

- **Vùng chức năng phổ thông (7 loại):**
  - `Mặt nút giao` / `Mặt nút giao thường` (`路口面` / `普通路口面` / `Intersection Approach` / `Regular intersection approach`, `300-10 = 17`).
  - `Vùng đảo dẫn hướng` (`导流面` / `导流区` / `Channelization Surface`, `300-10 = 18`).
  - `Vạch qua đường / ngựa vằn` (`斑马线` / `Zebra crossing`, `300-10 = 19`).
  - `Khu vực cấm dừng đỗ` (`禁停区` / `No parking zone` / `No-Parking Zone`, `300-10 = 20`, thường là vạch lưới mắt võng).
  - `Khu chờ xe phi cơ giới` (`非机动车等待区` / `Non-motorized vehicle waiting area`, `300-10 = 21`).
  - `Mặt nút giao chữ T` (`丁字路口面` / `T-junction facing`, `300-10 = 22` ): nhánh phụ **2 chiều** (rẽ từ chính vào phụ VÀ từ phụ nhập ra chính, không cắt chiều ngược — `Spec V1.6 Mục 3.13`).
  - `Mặt nút giao vòng xuyến` (`环岛路口面` / `Roundabout intersection`, `300-10 = 23` ).
- **Vùng dạng mặt đặc thù nước ngoài & khác (4 loại):**
  - `Đi thẳng nhường rẽ phải nước ngoài` (`海外直行让右转` / `Overseas straight-going yield to right-turn`, `300-10 = 27`).
  - `Khu vực cấm dừng đỗ nước ngoài` (`海外禁停区`, chỉ `V1.2`): đường zíc-zắc vàng/trắng ven lề, vẽ đa giác giống `禁停区`.
  - `Mặt nút giao đặc biệt nước ngoài` (`海外特殊路口面`, chỉ `V1.2` ): chỉ có đèn giao thông, thiếu ngựa vằn/vạch dừng, không phải ngã tư/ngã ba thường, tương tự cảnh nhập/tách.
  - `Khác` (`其他` / `Other`, `300-10 = 99`). *(Riêng `300-10 v3.2.1` có thêm mã `24` = `Khu vực xe phi cơ giới màu đỏ`.)*

### Quy tắc điểm bắt đầu, hướng khung và chiều vẽ RoadMarker

- **Mũi tên chỉ hướng (`3.1.8 (1)`, `V1.4` & QA `2026-12-14`):** Khung chữ nhật (`Rotated Rectangle`), hướng khung trùng hướng mũi tên. **CHỈ gán nhãn mũi tên chỉ hướng xe cơ giới**; mọi ký hiệu hướng đi / mũi tên chỉ hướng nằm bên trong làn xe phi cơ giới **không cần vẽ**.
- **Ký hiệu xe đạp & người đi bộ:** Khung chữ nhật — xe đạp theo hướng làn; người đi bộ theo hướng quay mặt của hình người. *(Cập nhật `2026-12-14`: **không vẽ** khung `Biển/ký hiệu xe đạp` nằm bên trong `Khu chờ xe phi cơ giới`.)*
- **Gờ giảm tốc:** Khung chữ nhật — cắt ngang làn một chiều theo hướng làn đó; cắt ngang đường hai chiều theo hướng quỹ đạo đi qua.
- **Vạch qua đường (ngựa vằn — `Zebra crossing` ):** Đa giác, vẽ **ngược chiều kim đồng hồ**, **điểm `0` và điểm `1` (cạnh đầu tiên) bắt buộc song song với các vạch sọc / chiều lưu thông của làn đường**. Tuân thủ "thấy gì vẽ nấy", không suy diễn phần thiếu. *(Bổ sung `V1.6 Mục 3.1.6 (3a)`: khi ngựa vằn cắt ngang qua khe phẳng giữa **2 tiểu đảo an toàn ngoại biên bằng phẳng**, gán thành **1 đa giác nguyên khối liền mạch**.)*
- **Vùng đảo dẫn hướng (`Channelization Surface`, `3.1.8 (4)`, `V1.4` ):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` đổi sang góc trên bên trái theo hướng lưu thông thực tế của đường**; vẽ bám mép ngoài để bao trọn hoàn toàn vệt sơn vạch biên; chỗ kết thúc chữ V không có vạch biên thì bám chéo sát đặc trưng.
- **Khu vực cấm dừng đỗ (`No-Parking Zone`, `3.1.8 (5)`, `V1.4` & SOP `12-23` ):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` đổi sang góc trên bên trái theo hướng lưu thông thực tế của đường** *(làn đối diện đi xuống trên BEV → điểm `0` nằm góc dưới-phải trên màn hình)*.

### Quy tắc vẽ Mặt nút giao và các trường hợp không gán Mặt nút giao

- **Mặt nút giao (`Intersection Approach`, `3.1.8 (6)` / `V1.4` ):** Đa giác, **ngược chiều kim đồng hồ**, **điểm `0` vẫn lấy góc trên bên trái theo hướng quỹ đạo đi vào nút giao**, **điểm đầu và điểm cuối không được trùng nhau**:
  - Bao gồm các vạch qua đường (`zebra crossing`) và khu chờ xe phi cơ giới, nhưng **KHÔNG bao gồm `Stopline`**.
  - **Phạm vi 3 nhóm cạnh (`V1.4`):** (1) Cạnh **đi vào**: áp sát dọc `Stopline` (không gồm `Stopline`; bậc thang lấy `Stopline` gần nút giao nhất); (2) Cạnh **đi ra**: lấy **vạch làn đường (`Border`) xuất hiện đầu tiên theo hướng đi ra** làm ranh giới, căn tề biên; (3) Cạnh **chuyển tiếp trung gian**: có `Roadedge` thì áp sát `Roadedge` nhưng không giao cắt; không có `Roadedge` thì tránh mảng xám thiếu point cloud và **kéo đường thẳng nối** (không cần cố đồ theo đường viền vùng xám).
  - Không giao cắt với `Goodpolygon` hay `Roadedge` (trừ dải cách ly cứng giữa 2 chiều — kéo thẳng qua bằng 2 điểm).
  - Kiểm tra ánh xạ 2D đảm bảo không có điểm cao độ bất thường.
  - **4 lỗi sai SOP thường gặp cần tránh** ([ảnh trong bản PDF gốc]..`sop_23_img_Fc37dgQyao.png`): vẽ cùng chiều kim đồng hồ, trùng điểm đầu–cuối, vẽ cách quá xa `Stopline`, vẽ thừa Mặt nút giao tại cảnh không rẽ trái/phải.
- **Các kịch bản phân loại, nội bộ Mặt nút giao và ngoại lệ (`Mục 3.5`, `3.10.4`, `3.12`, `3.13`, `4` — `V1.3 / V1.4 / V1.6`):**
  - **Không thể rẽ trái/rẽ phải (`Mục 3.12, 3.13`):** Kể cả có đèn giao thông và `1` hoặc `2` vạch ngựa vằn không topo → **KHÔNG gán Mặt nút giao** và không ngắt `Lane` (nếu `2` vạch ngựa vằn cách nhau `> 7 m` có vạch làn giữa → xử lý như 2 cảnh 1 vạch độc lập). *(Đối chiếu `300-10 2.1.1 (12)`: cảnh `2` vạch ngựa vằn không topo bản cũ gán cả 2 vạch + vùng giữa thành Mặt nút giao và ngắt `Lane`.)*
  - **Tiêu chí phân biệt Nhập/tách thường (KHÔNG vẽ) vs `Mặt nút giao chữ T` (`3.13`, `V1.6` bổ sung — sơ đồ: `[Sơ đồ Atlas: v16-t-junction-vs-merge-diverge.svg]`):**
    - **10 kịch bản nhập/tách thông thường (`普通汇入汇出`) → KHÔNG vẽ Mặt nút giao:** đi thẳng 1/2 chiều, nhập `2→1` (1/2 chiều), tách `1→2` (1/2 chiều), và **4 kịch bản chữ T có nhánh phụ chỉ 1 chiều** (chỉ nhập vào HOẶC chỉ tách ra, trên đường chính 1 chiều hoặc 2 chiều không cắt chiều ngược).
    - **4 kịch bản CẦN vẽ `Mặt nút giao chữ T` (`丁字路口面`):** bắt buộc **nhánh phụ 2 chiều** (rẽ từ đường chính vào nhánh phụ VÀ từ nhánh phụ nhập ra đường chính, không cắt chiều ngược): (1) đường chính 1 chiều + phụ 2 chiều; (2) đường chính 2 chiều + phụ 2 chiều; (3) đường chính nhập `2→1` có dải phân cách cứng (`硬隔离`) bên trái + phụ 2 chiều; (4) đường chính tách `1→2` có dải phân cách cứng bên phải + phụ 2 chiều.
  - **Vòng xuyến (`3.5 (1.3–1.4)`, `3.13 (3–4)`, `V1.3/V1.4`):** Mặt nút giao **vào** vòng xuyến và **ra** vòng xuyến bắt buộc **vẽ tách riêng**, không được dùng chung 1 mặt nút giao. Riêng **vòng xuyến nhỏ đặc biệt nước ngoài (`海外特殊小环岛`, `V1.3`)** (trông giống vòng xuyến nhưng xe không chạy vòng quanh đảo giữa) → gán thành **`Mặt nút giao thường`**: nếu ở giữa là ký hiệu đảo an toàn thì vẽ vạch trái đứt phải liền + nét liền đúng thực tế (ngắt tại điểm đổi nét); nếu ở giữa có cách ly vật lý thì vẽ `Roadedge` bình thường và vùng nút giao vẫn gán `Mặt nút giao thường`.
  - **Bên trong Mặt nút giao chữ T vs Mặt nút giao thường (`3.13`, `V1.4`):**
    - *Mặt nút giao chữ T:* `Border` liên tục thực tế → không ngắt (`Nét liền`/`Nét đứt` đúng thực tế); `Lane` đủ 2 biên trái/phải → vẽ bình thường, không ngắt.
    - *Mặt nút giao thường:* `Border` chỉ gán theo 4 loại (`Vạch dẫn hướng nút giao`, `Vạch khu chờ tại nút giao`, `Vạch dẫn hướng phi cơ giới - đứt / - liền`); **`Lane` KHÔNG vẽ đường nào khác ngoại trừ `Làn khu chờ`**.
  - **Đường cấp thấp (`3.10.4`):** Ngã ba xe Ego có rẽ và đủ point cloud → gán `Mặt nút giao thường`; chỗ mở/ngã rẽ nhỏ xe Ego đi thẳng và nhánh thiếu point cloud → **không gán Mặt nút giao**.
  - **Lối vào khu dân cư/khuôn viên:** Chắc chắn là chữ T → gán `Mặt nút giao chữ T`; không phải chữ T → không gán. Đường chính–phụ tách bằng khu dẫn hướng → phạm vi Mặt nút giao chữ T có thể lấy khu dẫn hướng làm biên.
  - **Làn xe máy Brazil (`3.15`):** **Không** gán các ký hiệu `RoadMarker` nằm bên trong làn xe máy Brazil.
  - **Khu vực dẫn hướng trong vòng xuyến (`3.5.4a`) & trạm thu phí (`3.6.5`):** Gán trung thực; `Lane` không được vẽ đè lên khu vực dẫn hướng.
  - **Case bổ sung đặc biệt (`海外案例补充 V1.0–V1.6`, cập nhật `2026-12-29`):** Vạch ngựa vằn cắt ngang 2 chiều có 2 kết cấu phân tách rõ → vẽ **2 đa giác** (không rõ thì vẽ **1**). Mũi tên nhập làn trái/phải → hướng khung **theo chiều làn** (không xoay theo mũi tên chéo). **KHÔNG gán:** dải caro bàn cờ (`棋盘格样式`), vạch chéo xanh dày ven lề, mũi tên xung đột hướng, mũi tên thi công bị gạch chéo `×` (bỏ cả `×` lẫn mũi tên), mũi tên dọc/ngang cạnh/dưới ký hiệu xe đạp, và **khung vạch liền trắng chữ `U` có ký hiệu `>` tăng cường làn xe đạp trước mũi đảo (Pháp `12-24`: `不属于导流区`, chỉ vẽ `Border` vạch liền ngoài, không gán `Vùng đảo dẫn hướng`)**. Khu cấm dừng hình `X` / lưới / **hình tròn gạch chéo giữa ngã tư** (đa giác tròn CCW) / kiểu Úc → **`Khu vực cấm dừng đỗ` (`禁停区`)**; zíc-zắc ven lề → **`海外禁停区`**. Vạch liền nối vùng sơn trắng đặc tách/nhập → kéo dài `Border` + gán vùng trắng đặc (`白色区域`) là `Vùng đảo dẫn hướng`; đảo dẫn hướng viền kép → đa giác bọc **mép trong** + vẽ `Border` cả 2 mép. Ký hiệu **2 người đi bộ trong tam giác** → gộp **1 khung**; xe đạp trong tam giác → 1 khung sát hình xe đạp — đều **bỏ khung tam giác ngoài**. Nút giao chữ nhất cấm rẽ hoặc chỉ là lối vào tòa nhà → không vẽ Mặt nút giao; ngã ba 3 nhánh đều một chiều (`三叉路口`) không khớp kiểu chữ T → gán `Mặt nút giao thường`; nút giao đặc biệt có giao cắt + vạch dừng → `Mặt nút giao đặc biệt nước ngoài`; nút giao siêu lớn → vẽ 1 Mặt nút giao bao trọn. **Châu Âu S-Curve (`欧洲S弯`, `12-28/29`):** nút giao đặc biệt kiểu Đức (`特殊的交叉口`, có làn chờ rẽ trái riêng & tiểu đảo tam giác) → **KHÔNG vẽ Mặt nút giao**, ngắt rời đầu làn chờ rẽ trái & nhánh vào; cụm 3 vạch nét đứt ngang sau `Stopline` (`路口斑马线与非机动车引导线`) → dải giữa vạch 1 & 2 gán đa giác **`Vạch qua đường` (`斑马线`)** (không vẽ `Border` cho vạch 1–2), vạch đứt ngang thứ 3 gán `Border` **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** (sơ đồ: `[Sơ đồ Atlas: v16-europe-s-curve-and-brazil-cases.svg]`).

---

# Phần 9 · Quy chuẩn gán nhãn Slot và StopBlock — Chỗ đỗ xe và Thanh chặn bánh (300-10 v3.2.1)

Phạm vi phiên bản: Chỉ áp dụng cho **300-10 v3.2.1** (Mục `1.6` và `2.1.6`; không có trong bản `Nước ngoài V1.2`). Tài liệu trực quan có ảnh BEV: `versions/300-10-v3.2.1/06-slot-cho-do-xe.md`, `guides/thuat-ngu/entrance-confusion.md`.

### Thuộc tính Chỗ đỗ xe Slot và Thanh chặn bánh StopBlock

- **`slot_id`:** ID chỗ đỗ tăng dần từ `0`.
- **`type` (Loại chỗ đỗ xe):**
  - `0` = Chỗ đỗ vuông góc (`垂直车位`).
  - `1` = Chỗ đỗ song song (`水平车位`).
  - `2` = Chỗ đỗ chéo (`斜车位`).
  - `3` = Chỗ đỗ cơ khí (`机械车位`) — điểm góc lối vào thống nhất gán tại **điểm bắt đầu của hai thanh dẫn hướng / lan can ở hai bên** .
  - `99` = Chỗ đỗ `ignore` (hình dạng giống ô đỗ xe nhưng không thể đỗ ô tô vào được).
- **`points` :** Đúng **4 điểm góc `0 → 1 → 2 → 3` theo chiều kim đồng hồ** đặt tại **góc trong của vạch kẻ chỗ đỗ**; cạnh `0-1` **luôn là cạnh lối vào** (lưu ý ngược chiều với `RoadMarker` và `Goodpolygon` vốn vẽ ngược chiều kim đồng hồ). Khi ô đỗ bị cắt góc ngoài khung hình (`truncation`), gán điểm ngay trên mép khung hình .
- **`occupy` (Thuộc tính chiếm chỗ):**
  - `0` = Trống / chưa bị chiếm (mặc định; nếu chỉ có **xe Ego** đỗ bên trong vẫn gán `0`).
  - `1` = Xe cơ giới chiếm chỗ (bao gồm cả **xe ba bánh**).
  - `2` = Chiếm chỗ động (xe phi cơ giới, người đi bộ, xe đẩy trẻ em, xe đẩy siêu thị và vật cản động di chuyển được).
  - `3` = Chiếm chỗ tĩnh (biển/dải cấm đỗ, khóa chỗ đỗ đang mở, cọc tiêu, rào chắn nước).
  - `4` = Ký hiệu cấm đỗ vẽ trên mặt sàn.

### Thuộc tính Nhầm lẫn cạnh lối vào entrance_confusion

- **Cơ chế xác định (`entrance_confusion` ):** Trên bản đồ BEV lớn không cố định vị trí xe Ego, một cạnh hở tiếp giáp trực tiếp vùng xe đi được và không bị vật cản cố định chắn gọi là **cạnh lối vào khả dĩ** (cạnh màu đỏ trong sơ đồ spec); cạnh bị chắn bởi tường, cột, thanh chặn bánh hoặc giáp ô đỗ khác là cạnh không vào được (cạnh màu xanh lá).
- **`entrance_confusion = 0` (Cạnh lối vào rõ ràng):** Ô đỗ chỉ có **đúng 1 cạnh lối vào khả dĩ**.
- **`entrance_confusion = 1` (Nhầm lẫn cạnh lối vào):** Ô đỗ có **`≥ 2` cạnh lối vào khả dĩ** (ví dụ cụm 2×2 ô đỗ giữa bãi trống không có cột hay thanh chặn bánh nên có thể đỗ từ nhiều phía) hoặc không xác định được cạnh vào duy nhất.
- **Quy tắc thao tác bắt buộc khi `entrance_confusion = 1`:** **VẪN BẮT BUỘC đánh đủ 4 điểm góc `0 → 1 → 2 → 3` theo chiều kim đồng hồ** bằng cách chọn 1 cạnh lối vào khả dĩ hợp lý làm cạnh `0-1` rồi gắn cờ `entrance_confusion = 1`.
- **Phân biệt vật cản cố định vs vật cản tạm:** Vật cản **cố định** (cột, tường, thanh chặn bánh gắn ở cạnh) biến cạnh đó thành cạnh không vào được (có thể chuyển ô về `entrance_confusion = 0` nếu chỉ còn 1 cạnh mở). Vật cản **tạm / chiếm chỗ** bên trong ô (xe đang đỗ, cọc tiêu di động, biển cấm đỗ, xe đẩy) **không** đổi `entrance_confusion`, mà gán bằng thuộc tính `occupy`.

### Quy tắc gán nhãn Thanh chặn bánh stop_block

- Thanh chặn bánh (`stop_block` ) là thuộc tính phụ thuộc của chỗ đỗ: chỉ gán thanh chặn nằm **bên trong chỗ đỗ** và bắt buộc **gắn kết (`bind`)** với chỗ đỗ đó.
- **Thanh chặn liền 1 khối:** Biểu diễn bằng **2 điểm `[p0, p1]`**.
- **2 cục chặn bánh ghép lại:** Biểu diễn bằng **4 điểm `[p0, p1, p2, p3]`** (`p0, p1` và `p2, p3` mỗi cặp là 1 cục).
- **Chỉ có 1 cục chặn bánh ở đuôi ô đỗ:** Gán **`[p0, p1]`**.
- **2 cục chặn bánh bị lệch góc/tư thế:** Miễn còn tác dụng chặn bánh thì vẫn gán bình thường.
- **Thanh dài xuyên nhiều chỗ đỗ:** Gán điểm tại vị trí giao cắt với vạch biên từng ô đỗ.
- **Có 2 hàng thanh chặn bánh:** Gán thành **2 bộ**.
- **Ngưỡng che khuất thanh chặn bánh:**
  - Thanh chặn liền bị che: nhìn thấy độ dài **`> 1/6`** ở bất kỳ khung hình nào → **bắt buộc gán**.
  - Cục chặn bánh bị che: nhìn thấy độ dài **`> 1/3`** ở bất kỳ khung hình nào → **bắt buộc gán**.
  - Điểm bị che hoặc nhòe: tham chiếu thanh chặn cùng quy cách lân cận để ước lượng độ dài và góc nghiêng. Trên ảnh PV, nhìn thấy 1 trong các thanh chặn bánh phía trước đều phải gán.

---

# Phần 10 · Giải đáp tình huống thực hành gán nhãn BYD Nước ngoài V1.6 (Q&A)

### Tình huống 1 — Khoảng hở Roadedge tại hốc vỉa hè lát đá có hàng rào sắt

- **Kết luận:** **Bắt buộc gán `Roadedge`**, không để trống khoảng hở giữa hai đoạn `Flat_curb` và `Height-varying curb` khi phía sau hốc lát đá có hàng rào sắt bịt kín và vạch đỗ xe máy/xe đạp (không phải ngã rẽ cho ô tô).
- **Cách vẽ & thuộc tính:** Vẽ nối tiếp dọc **mép ngoài tiếp giáp giữa mặt đường nhựa và nền đá** cho đồng nhất toàn tuyến; đoạn hạ cốt phẳng ngang mặt đường để `Flat_curb` (`平路沿`), đoạn bó vỉa bắt đầu nhô cao rõ rệt ngắt đổi sang `Height-varying curb` (`高度变化路沿`). *(Căn cứ: V1.2 Mục `2.3`, `3.1.6 (7, 9)`.)*

### Tình huống 2 — Vị trí Lane trên đường có chỗ đỗ xe theo V1.2

- **Kết luận:** **`Lane` đặt chính giữa phần mặt đường lưu thông KHÔNG TÍNH khu đỗ xe** — tức tính từ ranh giới khu đỗ xe (vạch biên chỗ đỗ hoặc mép hông/bánh xe dãy xe đỗ) tới `Border` trung tâm hoặc mép đường đối diện . **Không** vẽ `Lane` cho khu đỗ xe.
- **Theo tổng bề rộng phía có chỗ đỗ (gồm chỗ đỗ — `V1.5 Mục 3.7`):**
  - Tổng rộng **`< 6 m`**: vẽ `1` `Lane` giữa phần không tính chỗ đỗ và gán **`Làn thường`** (`普通车道`). *(Quy tắc cũ `V1.2–V1.4` gán `Làn siêu rộng không vạch` khi phần còn lại `> 3.5 m` đã bị bãi bỏ ở `V1.5`.)*
  - Tổng rộng **`≥ 6 m`**: đoạn có chỗ đỗ vẽ giữa phần không tính chỗ đỗ và gán **`Làn siêu rộng không vạch nước ngoài`**; tại vị trí **hết chỗ đỗ xe**, tạo nối topo **`1 tách nhiều`** chia đều `3 m`/làn cho đoạn rộng phía sau (đoạn nối vùng không vạch gán `Làn khu vực không vạch` theo `V1.5 Mục 3.1.4 (10)`).
- **Đối chiếu Mục `3.4` & `4`:** Đường có bồn hoa cứng + xe đỗ chỉ còn 1 làn chạy → bỏ qua chỗ đỗ, vẽ như làn thường; dãy ô đỗ ven lề rộng `< 3 m` → không gộp thành làn siêu rộng.

### Tình huống 3 — Border bên phải xe Ego khi không có vạch kẻ và căn Lane theo bánh xe đỗ

- **Về `Border` bên phải xe Ego:** **Chỉ vẽ khi mặt đường có vạch kẻ thực tế** (Mục `3.7`); tuyệt đối không suy đoán bù vẽ `Border` ảo. Riêng đường thường có vạch đứt ở biên chỗ đỗ mà phần lưu thông còn lại `< 3 m` (Mục `3.4`) thì cũng không vẽ vạch đứt biên chỗ đỗ.
- **Về `Lane` khi không có vạch chỗ đỗ:** Đặt `Lane` ở chính giữa khoảng từ `Border` trung tâm / mép đường bên kia tới mép hông/bánh xe gần làn xe Ego nhất; **giữ `Lane` thẳng đều theo cả dãy xe đỗ**, không bẻ cong lượn theo từng chiếc xe đỗ hay khe hở nhỏ giữa 2 xe.

### Tình huống 4 — Cầu nối 1 tách nhiều và quy chuẩn hình học kết nối Topo

- **Kết luận:** Cầu nối `1 tách nhiều` (`1 → N`) khi hết chỗ đỗ xe chính là **kết nối topo (tách làn)** của `Lane`.
- **6 quy tắc bắt buộc khi vẽ topo (`3.1.4`):** (1) Ngắt đoạn tại điểm tách/nhập và **snap chung đúng 1 tọa độ điểm** (`咬合连接`); (2) Góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`**; (3) Cấm nối làn khẩn cấp với làn khác và cấm nối cơ giới với phi cơ giới; (4) Mở rộng `≥ 6 m` chia đều `3 m`/làn từ điểm vạch biên bắt đầu song song; (5) Khi tách `1 → 2` / nhập `2 → 1`: cách vạch bên cạnh **`> 1.3 m`**, chiều dài đoạn tách/nhập **`< 90 m`**; (6) Nhiều làn nhập vào có vạch phân tách thì nhập từng điểm riêng, không có vạch phân tách thì gộp thành `1` đường rồi mới nhập.

### Tình huống 5 — Lane sau Stopline xe cơ giới khi có khu chờ xe phi cơ giới trước ngã tư

- **Kết luận:** **KHÔNG vẽ tiếp `Lane` sau `Stopline` xe cơ giới.** `Lane` đi vào nút giao dừng lại ngay tại `Stopline` xe cơ giới, không vẽ vượt vào khu chờ xe phi cơ giới hay vào trong ngã tư; chỉ vẽ `Lane` mới ở phía thoát ra bên kia ngã tư .
- **Căn cứ:** Kịch bản vạch dừng kép (`3.1.7 (5)`) chỉ gán `Stopline` cho xe cơ giới, không gán `Stopline` cho xe phi cơ giới, không gán `Border` giữa hai vạch dừng, vùng giữa gán `RoadMarker` loại `Khu chờ xe phi cơ giới` (`Non-motorized vehicle waiting area`). Cạnh Mặt nút giao nằm sát khít ngay sau `Stopline` xe cơ giới (`3.1.8 (6.2)`). Nếu hết chỗ đỗ xe ngay sát `Stopline` thì dừng `Lane` tại `Stopline`, không tách `1 → N` sau `Stopline`. *(Ngoại lệ vẽ `Lane` qua vạch ngựa vằn chỉ áp dụng cho **khu chờ ô tô** ở Mục `3.8`, không áp dụng cho khu chờ xe phi cơ giới.)*

### Tình huống 6 — Quy tắc khi nào Snap nối liền và khi nào để hở 40 cm giữa các đường khác thuộc tính

- **Khi đổi thuộc tính trên cùng 1 đường liên tục (`Lane`, `Border`, `Roadedge`):** **ĐỒNG NHẤT là ngắt đoạn và snap nối liền chung 1 tọa độ điểm** — không để hở `20–40 cm`.
- **Ngưỡng khe hở `≤ 40 cm`:** **CHỈ áp dụng duy nhất cho `Roadedge` ở biên ngã rẽ nằm giữa 2 mép đường lân cận NGƯỢC CHIỀU nhau** (`3.1.6 (10)` — ngắt đôi ở chính giữa hoặc góc kẹp lớn nhất, khe hở `≤ 40 cm`), không áp dụng cho `Lane` hay `Border`.
- **Các trường hợp để hở (không snap) theo từng đối tượng:**
  - **`Lane`:** Không nối khớp vào/ra vòng xuyến (`3.5`); cấm nối làn khẩn cấp / phi cơ giới (`3.1.4 (7)`); nhánh đường cấp thấp không nối topo vào đường chính (`3.10.1 (5)`); đi vào nút giao dừng tại `Stopline`.
  - **`Border`:** Khi nối đơn ↔ kép, đầu mút của **vạch còn lại** (góc lệch lớn hơn) trong cặp vạch kép để hở (`3.1.5 (8)`); giao cắt thực tế có miệng mở/khe hở thì vẽ rời theo thực tế (`3.1.5 (9)`).
  - **`Roadedge`:** Chỉ để hở `≤ 40 cm` tại biên ngã rẽ ngược chiều (`3.1.6 (10)`).

### Tình huống 7 — Phân biệt F3 (snap điểm) với U (hợp dây) và các trường hợp cần bật F3

- **Phân biệt thao tác (`SOP 2.2`, `3.4.3.4`):** `F3` (`Point Snapping`, mặc định **TẮT** khi vẽ) giữ các đường là đối tượng riêng nhưng hút đầu mút dùng chung đúng 1 tọa độ điểm; `U` (`Merge Line`) gộp nhiều đường cùng thuộc tính thành 1 đối tượng.
- **Các trường hợp bật `F3` snap chung điểm:**
  - `Lane`: đổi thuộc tính (`type`, `direction`), tách/nhập topo (`1→N`, `N→1`, `N→N`, `N→M`, góc `< 45°`), nhánh nối ngang chính–phụ (`3.9`), quay đầu (`3.2`), khu chờ ô tô (`3.8`), trạm thu phí (`3.6`), khép vòng tròn trong vòng xuyến (`3.5`).
  - `Border`: đổi hướng/loại/màu/độ rộng (`3.1.5 (4)`), giao cắt `1 ↔ nhiều` thực tế nối liền (`3.1.5 (9)`), đơn ↔ kép snap vào 1 vạch có góc lệch nhỏ hơn (`3.1.5 (8)`).
  - `Roadedge`: đổi `type` (`Flat_curb` ↔ `Height-varying curb`) trên cùng dải mép đường cùng chiều (`Bản nháp trang 83`).

### Tình huống 8 — Hai Border trắng cùng chiều có đoạn sơn cong ở đầu

- **Kết luận:** **Không nối (`F3`) và không vẽ đoạn cung cong** . Mỗi `Border` dừng tại tiếp điểm bắt đầu cung và giữ hai đầu mút để hở.
- **Căn cứ suy luận:** Quy tắc bỏ cung chữ U ở `3.1.5 (10)` (không thể hiện phần cung nối ngang qua làn) kết hợp `3.1.5 (9)` (chỉ snap cho giao cắt tách/nhập `1 ↔ nhiều`).

### Tình huống 9 — Ô vạch vàng có dấu X vàng bên trong và có xe đỗ đè lên

- **Kết luận:** Không phân biệt cấm đỗ hay cấm dừng — gán `Roadmarker` **`Khu vực cấm dừng đỗ` (`禁停区`, mã `20`)** (dạng thu gọn của lưới mắt võng vàng; phân biệt với `海外禁停区` là zíc-zắc ven lề).
- **Quy tắc vẽ & `Border`:** Xe đỗ đè lên không ảnh hưởng; vẽ đa giác ngược chiều kim đồng hồ bám viền ngoài ô vàng — **lưu ý cập nhật `V1.4` (`3.1.8 (5)`): điểm đầu góc trên trái tính theo hướng lưu thông thực tế của đường** (thay cho hướng quỹ đạo ở V1.2). `Border` chạy qua ô bù nối thông theo `3.1.5 (15)` (cùng loại giữ nguyên, khác loại gán nét liền, che kín màu theo màu ô vàng) trừ chỗ mở dải phân cách hoặc tách/nhập làn (`3.1.5 (16)`).

### Tình huống 10 — Hai vạch dừng song song trước mặt Ego (nét liền rồi đến nét đứt)

- **Kết luận:** Chỉ vẽ **`1` `Stopline` duy nhất tại vạch đầu tiên theo chiều xe chạy (vạch nét liền gần Ego nhất)** với `type = Vạch dừng` (`停止线`); vạch nét đứt phía sau không gán `Stopline` (`SOP 3.9.1`, `3.1.7 (1, 4)`). `Vạch dừng nước ngoài` (`海外停止线`) chỉ dùng khi vạch gần Ego nhất là nét đứt (`2.4.2`).

### Tình huống 11 — Đối tượng được vẽ và không vẽ bên trong giao lộ

- **`Lane`:** Kéo tới sát nút giao (`3.1.4 (11)`), chiều vào dừng tại `Stopline` xe cơ giới (ngoại lệ khu chờ ô tô `3.8` đi qua ngựa vằn tới `Stopline` khu chờ), **chiều ra kéo tề biên với cạnh thoát `Mặt nút giao` (`V1.4`)**; trong `Mặt nút giao chữ T` vẽ bình thường nếu đủ 2 biên (`3.13` `V1.4`), còn trong `Mặt nút giao thường` không vẽ thêm `Lane` nào ngoài `Làn khu chờ` và không vẽ trong vạch dẫn hướng nút giao / phi cơ giới (`3.1.4 (12, 16)`).
- **`Border`:** Chỉ vẽ khi có sơn thực tế (`Mặt nút giao chữ T` không ngắt nếu liên tục theo `3.13` `V1.4`; `Mặt nút giao thường` dùng 4 loại `Vạch dẫn hướng nút giao`, `Vạch khu chờ`, `Vạch dẫn hướng xe phi cơ giới` đứt/liền); không vẽ `Border` giữa 2 vạch dừng trong kịch bản vạch dừng kép (`3.1.7 (5)`).
- **`Roadedge` & `Stopline` & `Roadmarker`:** Mọi góc ngã rẽ đều phải vẽ `Roadedge` (ngược chiều thì ngắt hở `≤ 40 cm` theo `3.1.6 (10)`); `Stopline` chỉ gán cho xe cơ giới (với vạch dừng kép `3.1.7 (5)`); `Mặt nút giao` bắt đầu sát ngay sau `Stopline` (không gồm `Stopline`, tránh mảng xám lớn thiếu point cloud theo `3.1.8 (6)`), không vẽ `Mặt nút giao` khi nút giao cấm rẽ trái/phải (`3.13 (2)`) hoặc ngã rẽ nhỏ Ego đi thẳng thiếu point cloud nhánh (`3.10.4 (2)`).

### Tình huống 12 — Vạch dừng, ký hiệu xe đạp rồi đến vạch ngựa vằn (không có vạch dừng thứ 2)

- **Kết luận:** Theo xác nhận của QA/QC và `SOP 3.9.2`, **vẫn gán đa giác `Khu chờ xe phi cơ giới` (`非机动车等待区`)** bao vùng chờ xe đạp từ ngay sau `Stopline` ô tô tới mép vạch ngựa vằn; `Mặt nút giao` trùm lên cả khu chờ và ngựa vằn; `Stopline` chỉ gán cho vạch dừng ô tô; `Lane` dừng tại `Stopline`; không vẽ `Border` và **không vẽ khung `Biển/ký hiệu xe đạp`** bên trong khu chờ (`3.1.7 (5)`, cập nhật `2026-12-14`).

### Tình huống 13 — Border, vị trí Lane và chọn thuộc tính Lane trên đường có xe đỗ ven lề

- **Quy tắc (`2.1.2`, `3.4`, `3.7 V1.2`, ảnh: `[Ảnh Q&A Atlas: qa_13_parking_border_paris.png]`):**
  - `Border` ranh giới dãy đỗ chỉ vẽ khi có sơn dọc thực tế (nối qua khoảng hở `H < 10 m`); không vẽ `Border` ảo khi không có sơn.
  - `Lane` luôn đặt chính giữa phần mặt đường lưu thông còn lại (**không tính diện tích xe đỗ**), kể cả khi chỗ đỗ không có vạch (căn từ mép ngoài bánh/thân xe đỗ, giữ thẳng đều theo dãy xe; hết dãy đỗ tách `1 → nhiều` nếu tổng lòng đường `≥ 6 m`).
  - **Thuộc tính `Lane` (cập nhật `V1.5` — tránh nhầm lỗi dịch):** `Làn đường khu vực không dây` (`无线区域车道`) dùng cho nối giao cắt **`N → M`**, **`1 → N` và `N → 1`** trong vùng không vạch (`V1.5 Mục 3.1.4 (10)`). Đo **tổng bề rộng phía có chỗ đỗ `W_total`** (`V1.5 Mục 3.7`): **`W_total < 6 m`** chọn **`Làn thường`** (`普通车道`); **`W_total ≥ 6 m`** không vạch chia làn chọn **`Làn siêu rộng không vạch (nước ngoài)`** (`海外无线超宽车道`). *(Nếu đỗ xe cả hai bên khiến phần giữa `< 2.5 m` nhưng xe vẫn đi qua được thì vẫn vẽ `Border` hai bên và `Lane` theo chiều thực tế — `Case V1.5`.)*

### Tình huống 14 — Roadedge tạo cung tròn tại góc ngã rẽ hoặc mũi đảo phân cách

- **Quy tắc đầu–đuôi dây (`3.1.6 (2, 10, 11)`, ảnh: `[Ảnh Q&A Atlas: qa_14_roadedge_island_unose.jpg]`):** Xét theo chiều thứ tự điểm `Roadedge` (khớp hướng xe chạy cùng phía): cuối dây A gặp đầu dây B (cùng chiều dọc cung) → vẽ 1 đường liền hoặc snap chung điểm; cuối gặp cuối (đuôi gặp đuôi) hoặc đầu gặp đầu (ngược chiều dọc cung, ví dụ mũi chữ U đảo phân cách giữa 2 làn cùng chạy lên) → vẽ đủ cung nhưng bắt buộc ngắt đôi ở chính giữa / góc kẹp lớn nhất, khe hở `≤ 40 cm`, **không snap**.

### Tình huống 15 — Lane xe buýt có Border nét đứt thu hẹp trước Stopline

- **Quy tắc (`3.1.4 (3, 5, 6, 7)`, `3.3 (1, 3a)`, `SOP 2.3.1, 3.6.3`, ảnh: `[Ảnh Q&A Atlas: qa_15_bus_lane_merge_topo.jpg]`):** Không để cụt và không kéo thẳng riêng lên `Stopline`; kéo chéo dây `Lane` buýt (giữ loại `Làn dành riêng cho xe buýt + Vịnh xe buýt`) cắt qua `Border` trắng nét đứt (tắt `F3` khi kéo qua, không ngắt `Border`, bấm `Ignore` nếu `Warning Tool` báo giao cắt hợp lệ này) để nhập topo (`2 → 1`, góc `< 45°`) vào dây `Lane` xanh lá trước `Stopline`. Bắt buộc dùng `Y` tách đôi dây xanh tại điểm nhập rồi bật `F3` snap 3 đầu dây chung 1 tọa độ điểm; hai đoạn dây xanh giữ nguyên loại `Làn thông thường`.

### Tình huống 16 — Khu chờ xe đạp trên làn ô tô, làn xe đạp tách riêng có 2 vạch dừng và dải caro qua giao lộ

- **Stopline & Khu chờ (`3.1.7 (1, 3, 5)`, `3.1.8 (2, 3)`, `SOP 3.9.2`, cập nhật `2026-12-14`, ảnh: `[Ảnh Q&A Atlas: qa_16_bike_track_camera.jpg]`, `[Ảnh Q&A Atlas: qa_16_bike_track_bev_checkerboard.jpg]`, sơ đồ: `[Sơ đồ Atlas: qa-bike-track-zebra-checkerboard.svg]`):** Trong kịch bản vạch dừng kép (`3.1.7 (5)` — xếp trước–sau) chỉ gán `Stopline` xe cơ giới; ở đây làn xe đạp tách cứng có 2 vạch dừng riêng bên trong nên kéo `Stopline` ngang 3 làn ô tô (dừng ở mép dải bê tông, bỏ cả 2 vạch dừng bên làn xe đạp). Dải có 2 hình xe đạp giữa `Stopline` ô tô và `Zebra` gán đa giác `Khu chờ xe phi cơ giới` (`Lane` ô tô dừng tại `Stopline`; không vẽ `Border` và không vẽ khung `Biển/ký hiệu xe đạp` trong khu chờ); 2 hình xe đạp bên làn tách riêng gán khung chữ nhật `Biển/ký hiệu xe đạp` và bỏ mũi tên hướng đi trong làn phi cơ giới. `Zebra` vẽ đa giác ngược kim đồng hồ có cạnh `0 → 1` song song hướng làn; `Mặt nút giao` bắt đầu sát sau `Stopline` trùm cả Khu chờ, `Zebra` và dải caro.
- **Làn tách riêng, Dải bê tông & Dải caro (`3.1.4 (12, 16)`, `3.1.5 (18)`, `3.1.6 (2, 11)`, `Case V1.5`):** Theo `海外案例补充` (`双向的非机动车道`), làn xe đạp 2 chiều có vạch đứt ở giữa và 2 mũi tên ngược chiều hai bên vẽ **1 `Lane` phi cơ giới `Hai chiều` ở giữa** + `Border` đứt 2 chiều (chỉ tách 2 dây `Một chiều` khi QA lô task yêu cầu riêng; không nối topo với cơ giới); `Roadedge` ôm mũi chữ U dải bê tông thành 1 đường liền (đầu nối đuôi cùng chiều `↑ → ↓`). Tại dải caro bàn cờ (`damier`) qua miệng ngã rẽ: **không gán `Lane`, không gán `Roadmarker`** (`棋盘格样式` — `不需要标注`); 2 biên dọc caro dùng `Vạch dẫn hướng xe phi cơ giới - nét đứt` hoặc bỏ qua tùy xác nhận QA.

### Tình huống 17 — Quy tắc có vẽ và không vẽ tại làn xe phi cơ giới và khu chờ (Cập nhật 2026-12-14)

- **Cập nhật QA (`2026-12-14` & `V1.4 Mục 3.1.8 (1)`):** (1) **Không** vẽ khung `Biển/ký hiệu xe đạp` bên trong `Khu chờ xe phi cơ giới` (chỉ vẽ đa giác khu chờ); (2) **Không cần vẽ** ký hiệu hướng đi (mũi tên chỉ hướng) nằm bên trong làn xe phi cơ giới *(đã chính thức quy định trong `V1.4 Mục 3.1.8 (1)`: chỉ gán mũi tên xe cơ giới)*.
- **Tổng hợp đối tượng ở làn phi cơ giới trong `Goodpolygon`:** Có vẽ `Lane` phi cơ giới (miễn `≥ 2.5 m`, cấm nối cơ giới, bỏ qua đoạn đi ngang nút giao/caro); có vẽ `Border` chia chiều thực tế và `Vạch dẫn hướng xe phi cơ giới` qua nút giao (`3.1.5 (18)`); với `Stopline`, **chỉ bỏ vạch dừng xe phi cơ giới thứ 2 trong kịch bản vạch dừng kép (`3.1.7 (5)`)**, còn vạch dừng đơn liền mạch qua làn xe đạp vẽ theo sơn thực tế (`3.1.7 (1, 3)`); vẽ `Roadedge` ngoài cùng và ôm chữ U mũi dải bê tông (`3.1.6 (2, 8)` — mặt sau dải bê tông bị khuất 1 phần vẫn suy đoán bù nếu thẳng đều và nhìn rõ bề rộng trên BEV/2D; nếu loại trừ khỏi `Goodpolygon` theo `3.1.1 (2)` thì bỏ toàn bộ phần tử bên làn phi cơ giới).

### Tình huống 18 — Ký hiệu 2 dấu mũi tên chevron trỏ tới hình xe đạp ở giao lộ

- **Quy tắc (`2.5.2`, `3.1.8 (2)`, cập nhật `2026-12-14`, ảnh: `[Ảnh Q&A Atlas: qa_18_sharrow_chevron_bike.jpg]`):** Vạch chỉ hướng xe đạp (*sharrow* `>>` + hình xe đạp): chỉ gán khung chữ nhật **`Biển/ký hiệu xe đạp`** (`自行车标志`) cho hình xe đạp nếu nằm trong `Goodpolygon`/point cloud hợp lệ (hướng khung theo hướng chỉ của `>>`); **không** gán 2 dấu `>>` thành `Mũi tên đi thẳng` và **không cần vẽ** ký hiệu hướng đi trong làn phi cơ giới.

### Tình huống 19 — Làn xe phi cơ giới tách cứng ngoài dải bê tông có mặt sau bị khuất

- **Quy tắc (`3.1.1 (2)`, `3.1.2 (2)`, `3.1.4 (3, 7)`, `3.1.6 (2, 7, 8, 10)`, `Case V1.5`, ảnh: `[Ảnh Q&A Atlas: qa_19_separated_bike_occluded_roadedge.jpg]`):** Nếu dải xe đạp bị mờ (`< 50 m`) hoặc loại trừ khỏi `Goodpolygon` → chỉ vẽ `Roadedge` mép trong phía ô tô (`10→13`). Nếu rõ (`≥ 50 m`) và nằm trong `Goodpolygon` → vẽ đủ: `Roadedge` ngoài cùng bám chân rào/bó vỉa (`↑`); `Roadedge` dải bê tông ôm **chữ U liền nét** (`↑ 10→13` vòng mũi cột chắn xuống `↓` bên làn xe đạp — **suy đoán bù** mặt sau bị khuất nếu thẳng đều và rõ bề rộng theo `3.1.6 (8)`); `Border` đứt 2 chiều ở giữa; `Lane` phi cơ giới miễn ngưỡng `≥ 2.5 m`, cấm nối cơ giới, dừng trước dải caro (`海外案例补充`: 1 dây `Hai chiều` ở giữa nếu có vạch đứt + 2 mũi tên ngược chiều, chỉ tách 2 dây `Một chiều` khi QA lô task yêu cầu riêng).

### Tình huống 20 — Hàng ô vuông trắng T'2 sau Zebra ở nhánh 1 chiều gầm cầu và Mặt nút giao chữ T

- **Hàng ô vuông trắng sau `Zebra` (`2.4.2`, `3.1.5 (18)`, ảnh: `[Ảnh Q&A Atlas: qa_20_t2_squares_closeup.jpg]`, `qa_20_overpass_branch_tjunction.jpg`):** Nhánh 1 chiều gầm cầu đi ra không có lối xe đạp nối hai bên vỉa hè → hàng ô vuông trắng `T'2` gán **`Stopline` — `Vạch dừng nước ngoài`** (`海外停止线`, đổi sang `Vạch giảm tốc nhường đường` nếu có tam giác ngược); `Lane` nhánh đi ra kéo xuyên qua `Zebra` và dừng tại `Stopline` này; `Zebra` nằm ngoài `Mặt nút giao`. *(Chỉ gán `Border` `Vạch dẫn hướng xe phi cơ giới - nét đứt` khi hàng ô vuông tạo hành lang xe đạp nối giữa hai bên vỉa hè.)*
- **Phân loại nút giao (`2.5.2`, `3.13` — CẬP NHẬT `V1.6`):** Theo sơ đồ tiêu chí mới `Spec V1.6 Mục 3.13` (`[Sơ đồ Atlas: v16-t-junction-vs-merge-diverge.svg]`), **`Mặt nút giao chữ T`** bắt buộc **nhánh phụ 2 chiều** (rẽ vào được VÀ nhập ra được); giao điểm chữ T có **nhánh phụ 1 chiều** (chỉ nhập vào hoặc chỉ tách ra) là nhập/tách thường → **KHÔNG vẽ Mặt nút giao**. Do nhánh gầm cầu là **nhánh 1 chiều chỉ nhập vào** (có 2 biển cấm ngược chiều), theo nguyên tắc chung `V1.6` là **không vẽ Mặt nút giao** *(riêng trường hợp miệng nhánh có đèn giao thông + `Zebra` + vạch dừng `T'2` này, chỉ vẽ `Mặt nút giao chữ T` nếu QA lô task chốt riêng theo đèn/vạch dừng; khi vẽ chữ T, làn đường chính đủ cả 2 biên trái/phải vẫn giữ `Lane` xuyên qua liên tục theo `V1.4 Mục 3.13`)*.

### Tình huống 21 — Zebra và vạch dừng kéo sang làn xe đạp bên phải với Khu chờ giữa Zebra và Stopline

- **Quy tắc (`2.4.2`, `3.1.4 (11)`, `3.1.7 (1, 3, 5)`, `3.1.8 (3, 6.2)`, `Case V1.5`, cập nhật `2026-12-14`, ảnh: `[Ảnh Q&A Atlas: qa_21_zebra_waitzone_stopline_bev.jpg]`, sơ đồ: `[Sơ đồ Atlas: qa-zebra-waitzone-stopline-bike.svg]`):**
  - **`1. Zebra`:** Bao trọn qua **cả 3 làn ô tô lẫn làn xe đạp bên phải** (ngược kim đồng hồ, cạnh `0 → 1` song song làn).
  - **`2. Khu chờ xe phi cơ giới`:** **CHỈ ngang 3 làn ô tô** (dừng trước làn xe đạp bên phải), **KHÔNG vẽ khung `Biển/ký hiệu xe đạp` bên trong**.
  - **`3. Stopline` (`Vạch dừng nước ngoài`):** Mục `3.1.7 (5)` chỉ cấm vạch dừng xe phi cơ giới thứ 2 trong kịch bản **vạch dừng kép xếp trước–sau**; không có điều khoản cấm kéo 1 vạch dừng đơn liền mạch sang làn xe đạp liền kề → nếu vệt sơn đứt chạy thẳng hàng sang làn xe đạp phải (không dải ngăn cứng), kéo thẳng **`1` dây `Stopline` 2 điểm hết vệt sơn thực tế** (`3.1.7 (1, 3)`) *(chỉ ngắt trước làn xe đạp nếu QA lô task chốt riêng)*.
  - **`Lane`, `Border` & `Mặt nút giao`:** `Border` chia làn ô tô dừng trước `1`; 3 `Lane` ô tô xuyên qua `1` & `2` dừng tại `3`; `Mặt nút giao` bắt đầu sát sau `3` (không trùm `2` & `1`); hình xe đạp nằm riêng trên làn xe đạp bên phải (ngoài vùng `2`) vẫn vẽ khung `Biển/ký hiệu xe đạp`; dải caro bỏ `Lane`/`Roadmarker` (`海外案例补充`).
