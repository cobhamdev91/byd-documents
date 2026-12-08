# Giải đáp tình huống thực hành gán nhãn BYD Nước ngoài V1.2 (Q&A)

Nguồn gốc có ảnh minh họa thực tế: `versions/haiwai-v1.2/qa.md`.

## Tình huống 1 — Khoảng hở Roadedge tại hốc vỉa hè lát đá có hàng rào sắt

- **Kết luận:** **Bắt buộc gán `Roadedge`**, không để trống khoảng hở giữa hai đoạn `Flat_curb` và `Height-varying curb` khi phía sau hốc lát đá có hàng rào sắt bịt kín và vạch đỗ xe máy/xe đạp (không phải ngã rẽ cho ô tô).
- **Cách vẽ & thuộc tính:** Vẽ nối tiếp dọc **mép ngoài tiếp giáp giữa mặt đường nhựa và nền đá** cho đồng nhất toàn tuyến; đoạn hạ cốt phẳng ngang mặt đường để `Flat_curb` (`平路沿`), đoạn bó vỉa bắt đầu nhô cao rõ rệt ngắt đổi sang `Height-varying curb` (`高度变化路沿`). *(Căn cứ: V1.2 Mục `2.3`, `3.1.6 (7, 9)`.)*

## Tình huống 2 — Vị trí Lane trên đường có chỗ đỗ xe theo V1.2

- **Kết luận:** **`Lane` đặt chính giữa phần mặt đường lưu thông KHÔNG TÍNH khu đỗ xe** — tức tính từ ranh giới khu đỗ xe (vạch biên chỗ đỗ hoặc mép hông/bánh xe dãy xe đỗ) tới `Border` trung tâm hoặc mép đường đối diện. **Không** vẽ `Lane` cho khu đỗ xe.
- **Theo bề rộng tổng (gồm chỗ đỗ — Mục `3.7 V1.2`):**
  - Tổng rộng `< 6 m`: vẽ `1` `Lane` giữa phần không tính chỗ đỗ; nếu phần không tính chỗ đỗ **`> 3.5 m`** thì gán `Làn siêu rộng không vạch nước ngoài`.
  - Tổng rộng `≥ 6 m`: đoạn có chỗ đỗ vẽ giữa phần không tính chỗ đỗ; tại vị trí **hết chỗ đỗ xe**, tạo nối topo **`1 tách nhiều`** chia đều `3 m`/làn cho đoạn rộng phía sau.
- **Đối chiếu Mục `3.4` & `4`:** Đường có bồn hoa cứng + xe đỗ chỉ còn 1 làn chạy → bỏ qua chỗ đỗ, vẽ như làn thường; dãy ô đỗ ven lề rộng `< 3 m` → không gộp thành làn siêu rộng.

## Tình huống 3 — Border bên phải xe Ego khi không có vạch kẻ và căn Lane theo bánh xe đỗ

- **Về `Border` bên phải xe Ego:** **Chỉ vẽ khi mặt đường có vạch kẻ thực tế** (Mục `3.7`); tuyệt đối không suy đoán bù vẽ `Border` ảo. Riêng đường thường có vạch đứt ở biên chỗ đỗ mà phần lưu thông còn lại `< 3 m` (Mục `3.4`) thì cũng không vẽ vạch đứt biên chỗ đỗ.
- **Về `Lane` khi không có vạch chỗ đỗ:** Đặt `Lane` ở chính giữa khoảng từ `Border` trung tâm / mép đường bên kia tới mép hông/bánh xe gần làn xe Ego nhất; **giữ `Lane` thẳng đều theo cả dãy xe đỗ**, không bẻ cong lượn theo từng chiếc xe đỗ hay khe hở nhỏ giữa 2 xe.

## Tình huống 4 — Cầu nối 1 tách nhiều và quy chuẩn hình học kết nối Topo

- **Kết luận:** Cầu nối `1 tách nhiều` (`1 → N`) khi hết chỗ đỗ xe chính là **kết nối topo (tách làn)** của `Lane`.
- **6 quy tắc bắt buộc khi vẽ topo (`3.1.4`):** (1) Ngắt đoạn tại điểm tách/nhập và **snap chung đúng 1 tọa độ điểm** (`咬合连接`); (2) Góc kẹp tiếp tuyến tại điểm ngắt **`< 45°`**; (3) Cấm nối làn khẩn cấp với làn khác và cấm nối cơ giới với phi cơ giới; (4) Mở rộng `≥ 6 m` chia đều `3 m`/làn từ điểm vạch biên bắt đầu song song; (5) Khi tách `1 → 2` / nhập `2 → 1`: cách vạch bên cạnh **`> 1.3 m`**, chiều dài đoạn tách/nhập **`< 90 m`**; (6) Nhiều làn nhập vào có vạch phân tách thì nhập từng điểm riêng, không có vạch phân tách thì gộp thành `1` đường rồi mới nhập.

## Tình huống 5 — Lane sau Stopline xe cơ giới khi có khu chờ xe phi cơ giới trước ngã tư

- **Kết luận:** **KHÔNG vẽ tiếp `Lane` sau `Stopline` xe cơ giới.** `Lane` đi vào nút giao dừng lại ngay tại `Stopline` xe cơ giới, không vẽ vượt vào khu chờ xe phi cơ giới hay vào trong ngã tư; chỉ vẽ `Lane` mới ở phía thoát ra bên kia ngã tư.
- **Căn cứ:** Kịch bản vạch dừng kép (`3.1.7 (5)`) chỉ gán `Stopline` cho xe cơ giới, không gán `Stopline` cho xe phi cơ giới, không gán `Border` giữa hai vạch dừng, vùng giữa gán `RoadMarker` loại `Khu chờ xe phi cơ giới`. Cạnh Mặt nút giao nằm sát khít ngay sau `Stopline` xe cơ giới (`3.1.8 (7b)`). Nếu hết chỗ đỗ xe ngay sát `Stopline` thì dừng `Lane` tại `Stopline`, không tách `1 → N` sau `Stopline`. *(Ngoại lệ vẽ `Lane` qua vạch ngựa vằn chỉ áp dụng cho **khu chờ ô tô** ở Mục `3.8`, không áp dụng cho khu chờ xe phi cơ giới.)*

## Tình huống 6 — Quy tắc khi nào Snap nối liền và khi nào để hở 40 cm giữa các đường khác thuộc tính

- **Khi đổi thuộc tính trên cùng 1 đường liên tục (`Lane`, `Border`, `Roadedge`):** **ĐỒNG NHẤT là ngắt đoạn và snap nối liền chung 1 tọa độ điểm** — không để hở `20–40 cm`.
- **Ngưỡng khe hở `≤ 40 cm`:** **CHỈ áp dụng duy nhất cho `Roadedge` ở biên ngã rẽ nằm giữa 2 mép đường lân cận NGƯỢC CHIỀU nhau** (`3.1.6 (10)` — ngắt đôi ở chính giữa hoặc góc kẹp lớn nhất, khe hở `≤ 40 cm`), không áp dụng cho `Lane` hay `Border`.
- **Các trường hợp để hở (không snap) theo từng đối tượng:**
  - **`Lane`:** Không nối khớp vào/ra vòng xuyến (`3.5`); cấm nối làn khẩn cấp / phi cơ giới (`3.1.4 (7)`); nhánh đường cấp thấp không nối topo vào đường chính (`3.10.1 (5)`); đi vào nút giao dừng tại `Stopline`.
  - **`Border`:** Khi nối đơn ↔ kép, đầu mút của **vạch còn lại** (góc lệch lớn hơn) trong cặp vạch kép để hở (`3.1.5 (8)`); giao cắt thực tế có miệng mở/khe hở thì vẽ rời theo thực tế (`3.1.5 (9)`).
  - **`Roadedge`:** Chỉ để hở `≤ 40 cm` tại biên ngã rẽ ngược chiều (`3.1.6 (10)`).

## Ảnh BEV thực tế đi kèm các tình huống Q&A

- `assets/haiwai-v1.2/qa_01_roadedge_recess.jpg`: Ảnh thực tế Tình huống 1 — khoảng hở hốc vỉa hè lát đá có hàng rào sắt giữa `30124-Roadedge Flat_curb` và `30125-Roadedge Height-varying curb`.
- `assets/haiwai-v1.2/p64_02_xref449.png` và `assets/haiwai-v1.2/p65_01_xref453.png`: Ảnh thực tế Tình huống 2 & 3 — vị trí `Lane` đặt giữa `Border` trung tâm và ranh giới chỗ đỗ xe / bánh xe đỗ, cùng sơ đồ tách `1 → N` khi hết chỗ đỗ (`≥ 6 m`).
- `assets/haiwai-v1.2/p47_02_xref370.png`: Ảnh minh họa Tình huống 5 — vạch dừng kép xe cơ giới + khu chờ xe phi cơ giới trước ngã tư (`Lane` dừng ngay tại `Stopline` xe cơ giới).

