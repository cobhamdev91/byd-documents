# Quy chuẩn Gán nhãn Thị trường Nước ngoài V1.4 (海外标注规范 V1.4)

> **Tài liệu gốc:** [Feishu Wiki — 海外标注规范V1.4中英文对照版](https://kcnx67wcj2zy.feishu.cn/wiki/IHxhwCwgvi8dUpkyG5qcOVpNn5d) *(cập nhật ngày `2026.12.15`, tác giả: Trần Lệ Quân / 陈丽君)*.
> **Thư mục hình minh họa:** Kế thừa hình minh họa từ [`assets/haiwai-v1.2/`](../../assets/haiwai-v1.2/) và bổ sung sơ đồ vector V1.4 [`v14-intersection-lane-scope.png`](../../assets/diagrams-vi/v14-intersection-lane-scope.png) *(các ảnh chụp màn hình mới chỉ có trong V1.3/V1.4 được ghi chú trực tiếp tại nguồn Feishu Wiki)*.
> **Ghi chú Hỏi – Đáp thực hành (Q&A) & SOP Web:** [`haiwai-v1.2/qa.md`](../haiwai-v1.2/qa.md) · [`haiwai-v1.2/sop-nen-tang.md`](../haiwai-v1.2/sop-nen-tang.md).
> **Ghi chú đối chiếu:** Xem bản trước [`versions/haiwai-v1.2/full-spec.md`](../haiwai-v1.2/full-spec.md), đặc tả kỹ thuật [`versions/300-10-v3.2.1/full-spec.md`](../300-10-v3.2.1/full-spec.md) và thư mục giải thích thuật ngữ [`guides/thuat-ngu/`](../../guides/thuat-ngu/README.md).

## Lịch sử sửa đổi (变更履历)

| Số phiên bản | Nội dung sửa đổi | Ngày sửa đổi | Người sửa đổi |
| :--- | :--- | :---: | :--- |
| **V1.0** | Toàn văn | — | — |
| **V1.1** | 1. Mục `3.11.2`: Bổ sung hướng dẫn vẽ đường tâm làn trong trường hợp có thi công/che khuất khiến một phần làn không thể lưu thông bình thường.<br>2. Bổ sung hướng dẫn kết nối và gán thuộc tính đường tâm làn cho các kịch bản `1 biến N` / `N biến 1` / `N biến N` / `N biến M`.<br>3. Bổ sung mục `3.8` *(trong nội dung tài liệu được đánh số là `3.7`)*: Hướng dẫn gán nhãn làn siêu rộng không vạch tại nước ngoài.<br>4. Bổ sung mục `3.15`: Hướng dẫn gán nhãn làn xe máy Brazil. | `2026.11.20` | Trần Lệ Quân (陈丽君) |
| **V1.2** | 1. Đổi thuộc tính tâm làn `Làn dành riêng cho xe buýt` (`公交专用车道`) thành **`Làn dành riêng cho xe buýt + Vịnh xe buýt`** (`公交专用车道+公交港湾`), quy định rõ tâm làn tại vịnh xe buýt ở mục `3.3` gán theo loại này.<br>2. Làm rõ quy chuẩn kịch bản quay đầu ở mục `3.2`, cấm xung đột với quy tắc lưu thông.<br>3. Chi tiết hóa quy tắc gán nhãn kịch bản vòng xuyến ở mục `3.5`.<br>4. Bổ sung cách vẽ làn siêu rộng không vạch nước ngoài trong kịch bản có chỗ đỗ xe ở mục `3.7`. | `2026.11.30` | Trần Lệ Quân (陈丽君) |
| **V1.3** | 1. Mục `3.1.3`: Bổ sung hướng dẫn chọn vị trí bắt đầu gán nhãn *(và bảng tổng hợp lõi 6 lớp đối tượng)*.<br>2. Mục `3.1.6`: Bổ sung quy tắc suy đoán bù mép đường *(trên đường thẳng)* và yêu cầu về tính liên tục loại mép đường.<br>3. Mục `3.1.7`: Bổ sung yêu cầu phân biệt `Vạch giảm tốc nhường đường` và `Vạch dừng`.<br>4. Mục `3.5`: Bổ sung yêu cầu gán nhãn kịch bản vòng xuyến nhỏ đặc biệt ở nước ngoài. | `2026.12.02` | Trần Lệ Quân (陈丽君) |
| **V1.4** | 1. Mục `3.1.8`: Toàn bộ các ký hiệu mặt đường yêu cầu vị trí đỉnh góc trên bên trái *(như Đảo dẫn hướng, Khu vực cấm dừng đỗ)* chuyển từ góc trên bên trái theo hướng quỹ đạo đi qua sang **góc trên bên trái theo hướng lưu thông thực tế của đường**; chi tiết hóa yêu cầu vẽ `Mặt nút giao` *(và chỉ gán mũi tên xe cơ giới, bỏ mũi tên xe phi cơ giới)*.<br>2. Mục `3.1.4`: Bổ sung giải thích tiếp giáp giữa đường tâm làn với `Mặt nút giao` tại vị trí nút giao.<br>3. Mục `3.13`: Bổ sung yêu cầu gán nhãn `Border` và `Lane` bên trong `Mặt nút giao` *(nút giao chữ T vs nút giao thường)* và nhấn mạnh tách riêng mặt nút giao vào/ra vòng xuyến. | `2026.12.15` | Trần Lệ Quân (陈丽君) |

---

## 1. Đánh giá tính hợp lệ dữ liệu (有效性判定)

Trước khi thực hiện tác nghiệp gán nhãn, cần tiến hành **đánh giá tính hợp lệ của dữ liệu**. Nếu tồn tại **một trong các trường hợp dưới đây**, dữ liệu có thể bị kết luận là **dữ liệu không hợp lệ (无效数据)**; khi đó cần đánh dấu tác vụ là không hợp lệ và chọn đúng lý do không hợp lệ tương ứng. Sau khi đánh dấu không hợp lệ, không cần thực hiện các bước gán nhãn tiếp theo mà có thể nộp (submit) trực tiếp.

1. **Lệch ánh xạ (`映射偏离` — quan hệ ánh xạ dữ liệu không khớp với cảnh thực tế):**
   Dữ liệu gán nhãn đã khớp với ảnh chiếu đứng đám mây điểm (BEV), nhưng khi ánh xạ sang ảnh 2D bị lệch vị trí.
2. **Vạch làn không rõ ràng (`车道线不清晰` — không thể nhận diện đặc trưng các vạch làn then chốt):**
   Khi gặp trường hợp không chắc chắn cần kịp thời phản hồi trao đổi.
3. **Thiếu hụt đám mây điểm nghiêm trọng (`点云缺失严重` — tỷ lệ thiếu dữ liệu đám mây điểm tại vùng lõi vượt quá `30%`).**
4. **Xe thu thập đi ngược chiều (`采集车逆行` — trong quá trình thu thập, hướng di chuyển của xe ngược với chiều quy định của đường).**
5. **Cảnh đường hợp lệ phải đáp ứng:** Phạm vi tác nghiệp liên tục có chiều dài đạt **`150 m` trở lên**.
   *Lưu ý:* Với các kịch bản cua gắt, rẽ trái/rẽ phải, quay đầu..., cần đo theo **đường cong (cung)**, đáp ứng khoảng chiều dài tương đối là được.
6. **Quỹ đạo thu thập phần lớn nằm trong bãi đỗ xe** *(cần chú ý cả khi đi vào bãi đỗ xe nổi trên mặt đất hoặc hầm đỗ xe ngầm)*.
7. **Các vấn đề chất lượng nghiêm trọng khác** đã được thẩm định kỹ thuật xác nhận.

Đối với các dữ liệu chưa chắc chắn có hợp lệ hay không nằm ngoài các trường hợp trên, cần kịp thời phản hồi trao đổi theo thực tế, làm rõ tiêu chuẩn đánh giá và phương án xử lý rồi mới thực hiện tiếp.

---

## 2. Phân loại đối tượng gán nhãn (标注类别)

Các phần tử gán nhãn gồm 5 loại: **`Lane`** (Đường tâm làn), **`Border`** (Vạch làn đường), **`Roadedge`** (Mép đường), **`Stopline`** (Vạch dừng) và **`Roadmarker`** (Ký hiệu mặt đường). Trong đó, `Lane`, `Border`, `Roadedge`, `Stopline` được gán nhãn dưới dạng **đường (line/polyline)**; `Roadmarker` được gán nhãn dưới dạng **khung chữ nhật bao ngoài** hoặc **đa giác (`polygon`)**; giữa các đối tượng không thực hiện ràng buộc quan hệ với nhau.

### 2.1 Đường tâm làn (`Lane`)

**Định nghĩa:** Đường tâm làn là đường nối **ảo** dùng để biểu đạt vị trí chính giữa làn đường, thể hiện hướng đi của làn và mối quan hệ kết nối giữa các làn với nhau.

![Minh họa đường tâm làn](../../assets/haiwai-v1.2/p02_01_xref94.png)

#### 2.1.1 Yêu cầu hình học

Tập điểm của đường tâm làn phải đảm bảo **thứ tự điểm khớp với hướng xe chạy** của phương tiện, tức là cần gán nhãn dọc theo hướng lưu thông thực tế của làn đường.

#### 2.1.2 Yêu cầu thuộc tính

| Nội dung gán nhãn | Mô tả | Mô tả loại | Ghi chú & Hình minh họa |
| :--- | :--- | :--- | :--- |
| `lane_id` | ID của đường tâm làn | ID tăng dần bắt đầu từ `0` | Không cần gán thủ công, chương trình tự động sinh sau khi vẽ |
| `direction` | Hướng của làn đường | • **Một chiều** (`单向`)<br>• **Hai chiều** (`双向`) | — |
| `type` | Loại làn đường | **Làn thường** (`普通车道`) | — |
| `type` | Loại làn đường | **Làn thủy triều** (`潮汐车道`)<br>Trên đoạn đường, làn có thể thay đổi hướng xe chạy tùy theo nhu cầu lưu lượng giao thông; biên làn thường cấu tạo bởi hai cặp vạch nét đứt kép màu vàng *(xem thêm [giải thích chi tiết](../../guides/thuat-ngu/lan-thuy-trieu.md))*. | ![Làn thủy triều](../../assets/haiwai-v1.2/p03_01_xref102.png) |
| `type` | Loại làn đường | **Làn biến đổi** (`可变车道`)<br>Tên đầy đủ là làn phân luồng biến đổi, chỉ làn có thể điều tiết thay đổi hướng lưu thông; chủ yếu bố trí tại nút giao, điều chỉnh linh hoạt hướng đi theo đặc điểm lưu lượng từng khung giờ để giảm áp lực giao thông. Trong làn thường có chữ *"可变车道"* hoặc vạch biên có dạng răng cưa. | ![Làn biến đổi](../../assets/haiwai-v1.2/p03_02_xref104.png) |
| `type` | Loại làn đường | **Làn khẩn cấp** (`应急车道`)<br>Làn dành cho xe lưu thông hoặc dừng đỗ trong tình huống khẩn cấp. | — |
| `type` | Loại làn đường | **Làn xe phi cơ giới** (`非机动车道`)<br>Làn dành riêng cho xe phi cơ giới và xe máy lưu thông. | ![Làn xe phi cơ giới](../../assets/haiwai-v1.2/p04_01_xref107.png) |
| `type` | Loại làn đường | **Làn dành riêng cho xe buýt + Vịnh xe buýt** (`公交专用车道` / `公交专用车道+公交港湾`)<br>Làn có quyền lưu thông độc lập dành riêng cho xe buýt; trên mặt đường thường có chữ *"公交"* (hoặc *"BUS"*), hoặc biển chỉ dẫn làn xe buýt. **Mục `3.3 (V1.2)` quy định rõ tâm làn biểu diễn vịnh xe buýt gán là `公交专用车道+公交港湾`.** *(Ghi chú: bảng `2.1.2` trên Feishu V1.4 hiển thị nhãn ngắn `公交专用车道`.)* | ![Làn xe buýt chữ trên đường](../../assets/haiwai-v1.2/p04_02_xref111.png)<br>![Làn xe buýt chữ BUS](../../assets/haiwai-v1.2/p04_03_xref112.png)<br>![Biển báo làn xe buýt](../../assets/haiwai-v1.2/p05_01_xref115.png) |
| `type` | Loại làn đường | **Làn chờ** (`等待区域车道` / `等待车道`) | — |
| `type` | Loại làn đường | **Làn khu vực không vạch** (`无线区域车道`) | — |
| `type` | Loại làn đường | **Làn khu vực không vạch trước trạm thu phí** (`收费站前无线区域车道`) | — |
| `type` | Loại làn đường | **Làn tàu điện (nước ngoài)** (`海外有轨电车车道`)<br>Làn dành cho tàu điện mặt đất lưu thông (Hồng Kông / nước ngoài). | ![Làn tàu điện nước ngoài](../../assets/haiwai-v1.2/p05_02_xref116.png) |
| `type` | Loại làn đường | **Làn xe taxi (nước ngoài)** (`海外出租车道`) | — |
| `type` | Loại làn đường | **Làn dành riêng cho xe cảnh sát (nước ngoài)** (`海外警车专用道`) | — |
| `type` | Loại làn đường | **Làn siêu rộng không vạch (nước ngoài)** (`海外无线超宽车道`)<br>Khu vực xe cơ giới lưu thông `> 6 m` và không có vạch làn để xác định chính xác vị trí đường tâm làn thì gán thuộc tính `Làn siêu rộng không vạch nước ngoài`. *(Xem mở rộng ngưỡng `3.5 m < W < 6 m` và kịch bản chỗ đỗ xe tại **Mục 3.7**.)* | ![Làn siêu rộng không vạch nước ngoài](../../assets/haiwai-v1.2/p05_03_xref119.png) |
| `type` | Loại làn đường | **Khác** (`其他`) | — |

---

### 2.2 Vạch làn đường (`Border`)

**Định nghĩa:** Vạch làn đường chỉ các vạch kẻ tồn tại thực tế trên mặt đường dùng để phân định làn xe chạy và ngăn cách dòng giao thông ngược chiều; thường sử dụng nét đứt và nét liền để thể hiện vạch làn có được phép đè/vượt qua hay không.

#### 2.2.1 Yêu cầu hình học

Tập điểm của vạch làn đường phải đảm bảo **thứ tự điểm (tức hướng vẽ đường) khớp với hướng xe chạy**.

#### 2.2.2 Yêu cầu thuộc tính

| Nội dung gán nhãn | Mô tả | Mô tả loại | Ghi chú & Hình minh họa |
| :--- | :--- | :--- | :--- |
| `border_id` | ID của vạch làn | ID tăng dần bắt đầu từ `0` | — |
| `direction` | Hướng của vạch làn | **Một chiều** (`单向`)<br>Hướng của vạch làn trùng với hướng vẽ vạch làn. | ![Vạch làn một chiều](../../assets/haiwai-v1.2/p06_01_xref122.png) |
| `direction` | Hướng của vạch làn | **Hai chiều** (`双向`)<br>Thường là vạch làn ngăn cách hai chiều lưu thông ngược nhau. | ![Vạch làn hai chiều](../../assets/haiwai-v1.2/p06_02_xref123.png) |
| `type` | Loại vạch làn | **Nét đứt** (`虚线`) | ![Vạch nét đứt](../../assets/haiwai-v1.2/p06_03_xref124.png) |
| `type` | Loại vạch làn | **Nét liền** (`实线`) | ![Vạch nét liền 1](../../assets/haiwai-v1.2/p07_01_xref127.png) ![Vạch nét liền 2](../../assets/haiwai-v1.2/p07_02_xref128.png)<br>![Vạch nét liền 3](../../assets/haiwai-v1.2/p07_03_xref129.png) |
| `type` | Loại vạch làn | **Vạch dẫn hướng nút giao** (`路口引导线`)<br>Tương tự vạch khu chờ nút giao, đều là phần kéo dài của vạch làn tại ngã tư; điểm khác biệt là vạch này kéo dài tới tận vạch làn mới sau nút giao. | ![Vạch dẫn hướng nút giao 1](../../assets/haiwai-v1.2/p07_04_xref130.png)<br>![Vạch dẫn hướng nút giao 2](../../assets/haiwai-v1.2/p08_01_xref133.png) |
| `type` | Loại vạch làn | **Vạch khu chờ tại nút giao** (`路口待行区线`)<br>Đại đa số là khu chờ rẽ trái, ngoài ra cũng có một phần là khu chờ đi thẳng và khu chờ rẽ phải. | ![Vạch khu chờ tại nút giao](../../assets/haiwai-v1.2/p08_02_xref134.png) |
| `type` | Loại vạch làn | **Vạch giảm tốc dọc** (`纵向减速线`)<br>Chỉ riêng các vạch cấu tạo bởi hình tứ giác hai bên vạch làn trên đường trên cao/cao tốc; là một cặp vạch nét đứt hình thoi song song với vạch phân chia làn xe, tạo cảm giác thị giác làn bị thu hẹp để nhắc nhở tài xế giảm tốc độ. | ![Vạch giảm tốc dọc](../../assets/haiwai-v1.2/p08_03_xref137.png) |
| `type` | Loại vạch làn | **Vạch cũ / vạch bỏ qua** (`旧线（忽略线）`)<br>Chủ yếu chỉ các vạch làn dễ gây nhầm lẫn do dấu vết vạch cũ, vết cào xước..., cần gán nhãn riêng và gán thuộc tính là `vạch bỏ qua`. Khi thi công cải tạo làn đường, vạch cũ gán là `vạch bỏ qua`.<br>*Trong hình: vạch vàng là vạch mới, vạch trắng là vạch cũ.* | ![Vạch cũ / vạch bỏ qua](../../assets/haiwai-v1.2/p09_01_xref140.png) |
| `type` | Loại vạch làn | **Vạch dẫn hướng xe phi cơ giới - nét đứt** (`非机动车引导线-虚线`) | ![Vạch dẫn hướng phi cơ giới nét đứt](../../assets/haiwai-v1.2/p09_02_xref141.png) |
| `type` | Loại vạch làn | **Vạch dẫn hướng xe phi cơ giới - nét liền** (`非机动车引导线-实线`) | ![Vạch dẫn hướng phi cơ giới nét liền](../../assets/haiwai-v1.2/p09_03_xref142.png) |
| `type` | Loại vạch làn | **Vạch giảm tốc zíc-zắc nước ngoài (`zig-zag markings`)** (`海外折线减速线`)<br>Gán nhãn đường ranh giới `border` hai bên trái/phải (đường thẳng), như đường thẳng màu vàng trong hình minh họa. | ![Vạch giảm tốc zíc-zắc thực tế](../../assets/haiwai-v1.2/p09_04_xref143.png)<br>![Sơ đồ vạch giảm tốc zíc-zắc](../../assets/haiwai-v1.2/p10_01_xref146.png) |
| `type` | Loại vạch làn | **Khác** (`其他`)<br>Chọn loại này khi một vạch làn nào đó không thể xếp vào các loại trên. | — |
| `color` | Màu sắc vạch làn | • Trắng (`白色`)<br>• Vàng (`黄色`)<br>• Đỏ (`红色`)<br>• Xanh dương (`蓝色`)<br>• Xanh lá (`绿色`)<br>• Không thể nhận diện (`无法辨认`)<br>*Với vạch làn tại vị trí bị khu vực cấm dừng đè lên: khi khu cấm dừng đè kín hoàn toàn không thể nhận biết màu vạch làn thực tế, gán theo màu của khu vực cấm dừng.* | ![Màu vạch bị khu cấm dừng đè](../../assets/haiwai-v1.2/p10_02_xref147.png) |
| `Độ rộng` (`宽度`) | Độ rộng vạch làn | • **Nét mảnh** (`细线`): độ rộng vạch `< 20 cm`<br>• **Nét dày** (`粗线`): độ rộng vạch `> 20 cm` | — |

---

### 2.3 Mép đường (`Roadedge`)

**Định nghĩa:** Ranh giới vật lý của tuyến đường, thường cấu thành từ bó vỉa (đá lề), hộ lan/lan can, khối bê tông..., có sự thay đổi cao độ hoặc chất liệu mặt đường, dùng để xác định vùng có thể lưu thông của đường.

#### 2.3.1 Yêu cầu hình học

Đảm bảo **thứ tự điểm khớp với hướng xe chạy** (cùng chiều với làn xe bên cạnh).

#### 2.3.2 Yêu cầu thuộc tính

| Nội dung gán nhãn | Mô tả | Mô tả loại | Ghi chú | Minh họa |
| :--- | :--- | :--- | :--- | :--- |
| `road_edge_id` | ID của mép đường | ID tăng dần bắt đầu từ `0` | Không cần can thiệp thủ công, tự động sinh ID sau khi vẽ | — |
| `type` | Loại mép đường | **Mép đường phẳng** (`平路沿`) | Không có thay đổi đột ngột về cao độ, có thay đổi chất liệu mặt đường và là ranh giới không nên chạy đè qua; ví dụ ranh giới giữa mặt đường và nền đất/bãi cỏ (thường gặp ở quốc lộ, đường nông thôn).<br>Ranh giới phẳng giữa mặt nhựa và mặt xi măng có thể chạy qua thì **không** tính là mép đường phẳng. | ![Mép đường phẳng](../../assets/haiwai-v1.2/p11_01_xref153.png) |
| `type` | Loại mép đường | **Mép đường có thay đổi cao độ** (`高度变化路沿`) | Hàng rào/lan can, bó vỉa đá cao, cọc phân làn, rào chắn nước và các loại mép đường khác có sự thay đổi cao độ. | ![Hàng rào trắng](../../assets/haiwai-v1.2/p11_02_xref154.png) ![Hộ lan xanh](../../assets/haiwai-v1.2/p11_03_xref155.png)<br>![Tường bê tông](../../assets/haiwai-v1.2/p11_04_xref156.png) ![Cọc phân làn](../../assets/haiwai-v1.2/p11_05_xref157.png)<br>![Rào chắn nước](../../assets/haiwai-v1.2/p11_06_xref158.png)<br>![Rào chắn di động hai bên](../../assets/haiwai-v1.2/p11_07_xref159.png)<br>![Gờ phân cách thấp](../../assets/haiwai-v1.2/p12_01_xref162.png)<br>![Bục điều tiết / chân biển](../../assets/haiwai-v1.2/p12_02_xref163.png) |
| `type` | Loại mép đường | **Khác** (`其他`) | Chọn loại này khi không thể xếp vào các loại trên. | — |

---

### 2.4 Vạch dừng (`Stopline`)

**Định nghĩa:** Vạch dừng là vạch liền màu trắng kẻ ngang trước chiều lưu thông tại nút giao hoặc trên đoạn đường, biểu thị vị trí xe cần chờ tín hiệu cho phép đi. Khi gặp đèn đỏ hoặc cần dừng nhường đường tại nút giao không có đèn tín hiệu, xe phải dừng ở phía sau vạch này (tức bên ngoài vạch dừng) và chỉ được đi tiếp khi xác nhận an toàn hoặc có tín hiệu cho phép.

#### 2.4.1 Yêu cầu hình học

*(Mục này để trống trong tài liệu gốc Feishu V1.4.)*

#### 2.4.2 Yêu cầu thuộc tính

| Nội dung gán nhãn | Mô tả | Mô tả loại | Ghi chú & Hình minh họa |
| :--- | :--- | :--- | :--- |
| `stopline_id` | ID của vạch dừng | ID tăng dần bắt đầu từ `0` | Không cần can thiệp thủ công, tự động sinh ID sau khi vẽ |
| `type` | Loại vạch dừng | **Vạch giảm tốc nhường đường** (`减速让行线`) | Là hai vạch nét đứt song song màu trắng; gần đó có thêm ký hiệu tam giác ngược giảm tốc nhường đường. Đặt tại nút giao, biểu thị xe phải giảm tốc nhường đường cho xe trên tuyến chính đi trước.<br>![Vạch giảm tốc nhường đường](../../assets/haiwai-v1.2/p13_01_xref169.png) |
| `type` | Loại vạch dừng | **Vạch dừng** (`停止线`) | ![Vạch dừng 1](../../assets/haiwai-v1.2/p13_02_xref170.png)<br>![Vạch dừng 2](../../assets/haiwai-v1.2/p13_03_xref171.png) |
| `type` | Loại vạch dừng | **Vạch dừng nước ngoài** (`海外停止线`) | Thường đặt tại nút giao, giữa lối ra/vào vòng xuyến, yêu cầu dừng xe trước vạch dừng.<br>**Gán nhãn tại vị trí vạch nét đứt gần xe Ego nhất.**<br>![Vạch dừng nước ngoài](../../assets/haiwai-v1.2/p14_01_xref174.png) |
| `type` | Loại vạch dừng | **Khác** (`其他`) | Chọn loại này khi không thể xếp vào các loại trên. |

---

### 2.5 Ký hiệu mặt đường (`Roadmarker`)

**Định nghĩa:** Các phần tử ký hiệu trên mặt đường hỗ trợ việc lái xe trong quá trình lưu thông, bao gồm mũi tên chỉ hướng trên mặt đường, vạch qua đường (ngựa vằn), khu vực cấm dừng đỗ, mặt nút giao, v.v. Nhìn chung, ký hiệu mặt đường chia thành hai nhóm lớn: **Mũi tên** và **Các nội dung ký hiệu khác**.

#### 2.5.1 Yêu cầu hình học

Có hai phương thức gán nhãn chính:
- **Gán nhãn khung chữ nhật bao ngoài:** Áp dụng cho các ký hiệu độc lập có đường biên rõ ràng, ký hiệu mũi tên và các đối tượng dạng tuyến.
- **Gán nhãn đa giác (`polygon`):** Áp dụng cho các vùng dạng mặt có hình thái bất quy tắc và phân khu chức năng mặt đường. Khi vẽ, **gán nhãn theo chiều ngược kim đồng hồ**.

#### 2.5.2 Yêu cầu thuộc tính

| Nội dung gán nhãn | Mô tả | Mô tả loại | Ghi chú & Hình minh họa |
| :--- | :--- | :--- | :--- |
| `road_marker_id` | ID ký hiệu mặt đường | ID tăng dần bắt đầu từ `0` | Không cần can thiệp thủ công, tự động sinh ID sau khi vẽ |
| `Loại ký hiệu` (`标志的类别`) | **Mũi tên đi thẳng** (`直行箭头`) | — | ![Mũi tên đi thẳng](../../assets/haiwai-v1.2/p15_01_xref180.png) |
| `Loại ký hiệu` | **Rẽ cong trái hoặc nhập làn sang trái** (`左弯或向左合流`) | — | ![Rẽ cong trái hoặc nhập trái](../../assets/haiwai-v1.2/p15_02_xref181.png) |
| `Loại ký hiệu` | **Rẽ cong phải hoặc nhập làn sang phải** (`右弯或向右合流`) | — | ![Rẽ cong phải hoặc nhập phải](../../assets/haiwai-v1.2/p15_03_xref182.png) |
| `Loại ký hiệu` | **Mũi tên rẽ trái** (`左转箭头`) | — | ![Mũi tên rẽ trái](../../assets/haiwai-v1.2/p15_04_xref183.png) |
| `Loại ký hiệu` | **Mũi tên rẽ phải** (`右转箭头`) | — | ![Mũi tên rẽ phải](../../assets/haiwai-v1.2/p15_05_xref184.png) |
| `Loại ký hiệu` | **Mũi tên quay đầu** (`掉头箭头`) | — | ![Mũi tên quay đầu](../../assets/haiwai-v1.2/p16_01_xref187.png) |
| `Loại ký hiệu` | **Mũi tên đi thẳng + rẽ trái** (`直行+左转箭头`) | — | ![Đi thẳng + rẽ trái](../../assets/haiwai-v1.2/p16_02_xref188.png) |
| `Loại ký hiệu` | **Mũi tên đi thẳng + rẽ phải** (`直行+右转箭头`) | — | ![Đi thẳng + rẽ phải](../../assets/haiwai-v1.2/p16_03_xref189.png) |
| `Loại ký hiệu` | **Mũi tên đi thẳng + quay đầu** (`直行+掉头箭头`) | — | ![Đi thẳng + quay đầu](../../assets/haiwai-v1.2/p16_04_xref190.png) |
| `Loại ký hiệu` | **Mũi tên đi thẳng + rẽ trái + rẽ phải** (`直行+左转+右转箭头`) | — | ![Đi thẳng + rẽ trái + rẽ phải](../../assets/haiwai-v1.2/p16_05_xref191.png) |
| `Loại ký hiệu` | **Mũi tên đi thẳng + rẽ trái + quay đầu** (`直行+左转+掉头箭头`) | — | ![Đi thẳng + rẽ trái + quay đầu](../../assets/haiwai-v1.2/p16_06_xref192.png) |
| `Loại ký hiệu` | **Mũi tên rẽ trái + rẽ phải** (`左转+右转箭头`) | — | ![Rẽ trái + rẽ phải](../../assets/haiwai-v1.2/p17_01_xref195.png) |
| `Loại ký hiệu` | **Mũi tên rẽ trái + quay đầu** (`左转+掉头箭头`) | — | ![Rẽ trái + quay đầu](../../assets/haiwai-v1.2/p17_02_xref196.png) |
| `Loại ký hiệu` | **Ký hiệu cấm `'X'`** (`X禁止符`) | *Lưu ý:* Thường xuất hiện đồng thời với mũi tên màu vàng, biểu thị ý nghĩa cấm rẽ trái, cấm rẽ phải, cấm quay đầu. | ![Ký hiệu cấm X](../../assets/haiwai-v1.2/p17_03_xref197.png) |
| `Loại ký hiệu` | **Mũi tên cấm rẽ trái** (`禁止左转箭头`) | — | ![Mũi tên cấm rẽ trái](../../assets/haiwai-v1.2/p18_01_xref200.png) |
| `Loại ký hiệu` | **Mũi tên cấm rẽ phải** (`禁止右转箭头`) | — | ![Mũi tên cấm rẽ phải](../../assets/haiwai-v1.2/p18_02_xref201.png) |
| `Loại ký hiệu` | **Mũi tên cấm quay đầu** (`禁止掉头箭头`) | — | ![Mũi tên cấm quay đầu](../../assets/haiwai-v1.2/p18_03_xref202.png) |
| `Loại ký hiệu` | **Mặt nút giao** (`路口面`) | Mặt đa giác dùng để biểu diễn phạm vi nút giao. | ![Mặt nút giao](../../assets/haiwai-v1.2/p18_04_xref203.png) |
| `Loại ký hiệu` | **Vùng đảo dẫn hướng** (`导流面`) | — | ![Vùng đảo dẫn hướng](../../assets/haiwai-v1.2/p19_01_xref206.png) |
| `Loại ký hiệu` | **Vạch qua đường (ngựa vằn)** (`斑马线`) | — | ![Vạch qua đường 1](../../assets/haiwai-v1.2/p19_02_xref207.png) ![Vạch qua đường 2](../../assets/haiwai-v1.2/p19_03_xref208.png)<br>![Vạch qua đường 3](../../assets/haiwai-v1.2/p19_04_xref209.png) ![Vạch qua đường 4](../../assets/haiwai-v1.2/p20_01_xref212.png)<br>![Vạch qua đường 5](../../assets/haiwai-v1.2/p20_02_xref213.png) |
| `Loại ký hiệu` | **Khu vực cấm dừng đỗ** (`禁停区`) | Thường là vạch lưới mắt võng. | ![Khu vực cấm dừng đỗ](../../assets/haiwai-v1.2/p20_03_xref214.png) |
| `Loại ký hiệu` | **Khu chờ xe phi cơ giới** (`非机动车等待区`) | — | ![Khu chờ xe phi cơ giới](../../assets/haiwai-v1.2/p20_04_xref215.png) |
| `Loại ký hiệu` | **Mặt nút giao chữ T** (`丁字路口面`) | `Link` không cắt nhau, tức chỉ có thể nhập từ đường phụ thuận theo dòng xe đường chính vào đường chính; luồng xe đường phụ không thể cắt ngang luồng xe đường chính. | ![Mặt nút giao chữ T](../../assets/haiwai-v1.2/p21_01_xref218.png) |
| `Loại ký hiệu` | **Mặt nút giao vòng xuyến** (`环岛路口面`) | — | ![Mặt nút giao vòng xuyến](../../assets/haiwai-v1.2/p21_02_xref219.png) |
| `Loại ký hiệu` | **Ký hiệu báo trước vạch qua đường** (`人行横道预告图案`) | Biểu hiện là hình thoi màu trắng; nhắc nhở tài xế phía trước sắp đến phần đường người đi bộ sang ngang, cần giảm tốc đi chậm và chú ý người đi bộ băng qua đường. | ![Ký hiệu báo trước vạch qua đường](../../assets/haiwai-v1.2/p21_03_xref220.png) |
| `Loại ký hiệu` | **Biển/ký hiệu cảnh báo giảm tốc nhường đường (`slow_warning`)** (`减速让行标志`) | Thường đặt trước nút giao gần chỗ kết thúc làn đường, nhắc nhở cần giảm tốc nhường đường. | ![Ký hiệu slow_warning](../../assets/haiwai-v1.2/p22_01_xref223.png) |
| `Loại ký hiệu` | **Gờ giảm tốc** (`减速带`) | Gờ giảm tốc lắp đặt trên mặt đường, vật liệu thường là nhựa/xi măng hoặc kim loại, bề mặt thường có sọc cảnh báo vàng-đen hoặc đỏ-trắng; mặt cắt thường hình vòng cung/tam giác, bề rộng mặt cắt `25 cm ~ 45 cm`, chiều cao `3.5 ~ 6.5 cm`. | ![Gờ giảm tốc 1](../../assets/haiwai-v1.2/p22_02_xref224.png)<br>![Gờ giảm tốc 2](../../assets/haiwai-v1.2/p22_03_xref225.png) |
| `Loại ký hiệu` | **Biển/ký hiệu người đi bộ** (`行人标志`) | Dùng để chỉ dẫn quy tắc lưu thông và thông tin an toàn cho người đi bộ, thường là hình người màu trắng, biểu thị khu vực người đi bộ được phép đi lại. | ![Ký hiệu người đi bộ](../../assets/haiwai-v1.2/p23_01_xref228.png) |
| `Loại ký hiệu` | **Biển/ký hiệu xe đạp** (`自行车标志`) | Thường là một khung chữ nhật có hình chiếc xe đạp, chỉ dẫn vị trí làn dành riêng cho xe phi cơ giới. | ![Ký hiệu xe đạp](../../assets/haiwai-v1.2/p24_01_xref231.png) |
| `Loại ký hiệu` | **Mũi tên vòng xuyến chếch trái (nước ngoài)** (`海外左前环岛箭头`) | — | ![Mũi tên vòng xuyến chếch trái](../../assets/haiwai-v1.2/p24_02_xref232.png) |
| `Loại ký hiệu` | **Mũi tên vòng xuyến chếch phải (nước ngoài)** (`海外右前环岛箭头`) | — | ![Mũi tên vòng xuyến chếch phải](../../assets/haiwai-v1.2/p24_03_xref233.png) |
| `Loại ký hiệu` | **Đi thẳng nhường rẽ phải (nước ngoài)** (`海外直行让右转`) | — | ![Đi thẳng nhường rẽ phải](../../assets/haiwai-v1.2/p25_01_xref236.png) |
| `Loại ký hiệu` | **Ký hiệu giảm tốc nhường đường (nước ngoài)** (`海外减速让行标志`) | Thường đặt trước nút giao gần chỗ kết thúc làn đường, nhắc nhở cần giảm tốc nhường đường. | ![Ký hiệu giảm tốc nhường đường nước ngoài](../../assets/haiwai-v1.2/p25_02_xref237.png) |
| `Loại ký hiệu` | **Khu vực cấm dừng đỗ (nước ngoài)** (`海外禁停区`) | Thường là đường zíc-zắc ven lề đường, khác với vạch làn đường; màu vàng hoặc trắng, chiếm một phần bề rộng làn. Cách gán nhãn giống `Khu vực cấm dừng đỗ`. | ![Khu vực cấm dừng đỗ nước ngoài](../../assets/haiwai-v1.2/p26_01_xref240.png) |
| `Loại ký hiệu` | **Mặt nút giao đặc biệt (nước ngoài)** (`海外特殊路口面`) | Chỉ có đèn giao thông, thiếu các phần tử tham chiếu cần thiết của nút giao như vạch ngựa vằn, vạch dừng..., và không phải ngã tư hay ngã ba thông thường; tương tự cảnh nhập/tách làn. | ![Mặt nút giao đặc biệt nước ngoài](../../assets/haiwai-v1.2/p26_02_xref241.png) |
| `Loại ký hiệu` | **Khác** (`其他`) | Loại chưa định nghĩa / ký hiệu mặt đường không thể nhận diện. | — |

---

## 3. Yêu cầu gán nhãn (标注要求)

### 3.1 Yêu cầu gán nhãn tổng thể (整体标注要求)

#### 3.1.1 Phạm vi gán nhãn (标注范围)

**Nguyên tắc chung:** Đối tượng gán nhãn chỉ cần thực hiện gán nhãn khi **đồng thời đáp ứng cả hai điều kiện** sau:
1. Nằm trong **vùng bản đồ nền hợp lệ** (`有效底图区域`);
2. Nằm trong **vùng đường hợp lệ** (`有效道路区域`).

##### 1. Vùng bản đồ nền hợp lệ (`有效底图区域`)

Trên bản đồ nền BEV, khu vực có **màu xám đậm** là khu vực có độ tin cậy đám mây điểm cao, được gọi là **vùng bản đồ nền hợp lệ**; khu vực màu **xám trắng và màu đen** là khu vực có độ tin cậy đám mây điểm thấp hoặc không có đám mây điểm, không thuộc vùng bản đồ nền hợp lệ. Như hình dưới đây, khu vực mũi tên vàng chỉ là vùng không hợp lệ, khu vực mũi tên đỏ chỉ là vùng bản đồ nền hợp lệ.

![Vùng bản đồ nền hợp lệ và không hợp lệ](../../assets/haiwai-v1.2/p27_01_xref246.png)

##### 2. Vùng đường hợp lệ (`有效道路区域`)

Khi hai bên đường có **cách ly vật lý** (hộ lan/lan can, dải cây xanh cách ly, bụi cây và các công trình thực thể khác — có thể là một dạng đơn lẻ hoặc kết hợp, như *"hộ lan + bụi cây"* trên đường cao tốc), khu vực nằm giữa **mép trong của hai dải cách ly vật lý hai bên** là vùng đường hợp lệ. Như hình dưới đây, phạm vi mũi tên vàng chỉ đã nằm ngoài vùng đường hợp lệ nên **không** cần gán nhãn.

![Vùng đường hợp lệ bên trong cách ly vật lý](../../assets/haiwai-v1.2/p28_01_xref249.png)

---

#### 3.1.2 Kịch bản hai chiều ngược hướng / Trên–dưới chiều (`上下行场景`)

- **Cơ sở phán đoán:** Có gán nhãn các đối tượng thuộc **làn đối diện (ngược chiều)** hay không phụ thuộc vào việc đặc trưng gán nhãn của chúng có **rõ ràng** hay không.
- **Đặc trưng gán nhãn rõ ràng:** Chỉ các đối tượng phía đối diện có thể nhận diện ổn định trên bản đồ nền hợp lệ.

1. **Cách ly bằng vạch kẻ (`标线隔离` — hai chiều ngăn cách bởi vạch sơn):**
   - Nếu đặc trưng gán nhãn phía đối diện rõ ràng: **cần gán nhãn** (đối tượng là các mục tiêu làn đối diện nằm trong vùng bản đồ nền hợp lệ và vùng đường hợp lệ).
   - Nếu đặc trưng gán nhãn phía đối diện không rõ ràng: **không** gán nhãn, dùng `goodpolygon` để **loại trừ** phạm vi làn đối diện. Thông thường, khi cách ly bằng vạch kẻ, phạm vi làn đối diện đa số khá rõ ràng nên cần gán nhãn.
2. **Cách ly cứng vật lý (`物理硬隔离` — giữa hai chiều ngăn cách bởi công trình thực thể):**
   - Nếu đặc trưng gán nhãn phía đối diện rõ ràng: **cần gán nhãn**, dùng `goodpolygon` **bao gồm** phạm vi làn đối diện.
   - Nếu đặc trưng gán nhãn phía đối diện không rõ ràng: **không** gán nhãn, dùng `goodpolygon` **loại trừ** phạm vi làn đối diện.
3. **Đặc trưng rõ ràng / không rõ ràng xen kẽ ngắt quãng:**
   Khi đặc trưng gán nhãn phía đối diện xen kẽ lúc rõ lúc mờ, phán đoán theo **chiều dài liên tục của từng đoạn rõ ràng**:
   - Một đoạn rõ ràng có chiều dài liên tục **`< 50 m`** → đoạn đó **không** gán nhãn;
   - Một đoạn rõ ràng có chiều dài liên tục **`≥ 50 m`** → đoạn đó **cần gán nhãn**, và dùng `goodpolygon` bao gồm phần được gán nhãn;
   - Toàn bộ các đoạn rõ ràng đều **`< 50 m`** → toàn bộ phía đối diện **không** gán nhãn, dùng `goodpolygon` loại trừ phạm vi làn đối diện.

---

#### 3.1.3 Yêu cầu gán nhãn (标注要求)

##### 1. Chọn vị trí bắt đầu gán nhãn (`V1.3`)

Trong phạm vi gán nhãn, vị trí bắt đầu *(và kết thúc)* gán nhãn đường cần chọn sao cho **bằng phẳng nhất có thể**. Vì đám mây điểm tại đầu bắt đầu và đầu kết thúc của quỹ đạo có thể không đầy đủ, lúc này có thể **bỏ qua một phần vùng đường thiếu dữ liệu** và chọn vị trí có các yếu tố tương đối đầy đủ để bắt đầu gán nhãn *(theo ranh giới mũi tên đỏ trên Feishu Wiki V1.4; vùng khung đỏ thiếu đám mây điểm ở rìa không cần gán nhãn)*. Khi đó, cạnh bắt đầu và cạnh kết thúc của **khung phạm vi hợp lệ (`Goodpolygon`)** về cơ bản **vuông góc với hướng lưu thông của đường**.

##### 2. Nội dung cốt lõi (`核心内容` — Bảng tổng hợp 6 lớp đối tượng)

*(Được khôi phục nguyên vẹn từ bảng nhúng Feishu Sheet trên V1.4 — phần từng bị lỗi hiển thị trong PDF V1.2.)*

| Lớp đối tượng (`Feature Layer`) | Kiểu hình học (`Geometry Type`) | Nội dung kiểm soát cốt lõi (`Core Content`) |
| :--- | :--- | :--- |
| **`Border`** | `Polyline` | **Hình học:** Thứ tự điểm *(hướng vẽ)*, độ chính xác, bắt dính (`snapping`), cao độ, ngắt đoạn<br>**Thuộc tính:** Hướng *(Một chiều / Hai chiều)*, loại (`type`), màu (`color`), độ rộng (`width`) |
| **`Roadedge`** | `Polyline` | **Hình học:** Thứ tự điểm *(hướng vẽ)*, độ chính xác, bắt dính (`snapping`), cao độ, ngắt đoạn<br>**Thuộc tính:** Loại (`type`) |
| **`Lane`** | `Polyline` | **Hình học:** Thứ tự điểm *(hướng vẽ)*, vị trí, bắt dính (`snapping`), cao độ, ngắt đoạn<br>**Thuộc tính:** Hướng *(Một chiều / Hai chiều)*, loại (`type`) |
| **`Stopline`** | `Polyline` | **Hình học:** Vị trí, độ chính xác<br>**Thuộc tính:** Loại (`type`) |
| **`RoadMarker`** | `Polygon` *(mặt đa giác)* | **Hình học:** Thứ tự điểm *(ngược chiều kim đồng hồ)*, độ chính xác<br>**Loại:** `Mặt nút giao`, `Vùng đảo dẫn hướng`, `Vạch qua đường`, `Khu vực cấm dừng đỗ`, `Khu chờ xe phi cơ giới`, `Mặt nút giao chữ T`, `Mặt nút giao vòng xuyến`, `Khác` |
| **`RoadMarker`** | `Rotated Rectangle` *(khung chữ nhật xoay)* | **Hình học:** Thứ tự điểm *(ngược chiều kim đồng hồ)*, hướng khung, độ chính xác<br>**Loại:** Nhóm mũi tên chỉ hướng; Nhóm ký hiệu mặt đất *(`Ký hiệu báo trước vạch qua đường`, `Cảnh báo giảm tốc nhường đường`, `Gờ giảm tốc`, `Biển người đi bộ`, `Biển xe đạp`, `Khác`)* |

---

#### 3.1.4 Đường tâm làn (`Lane`)

1. Toàn bộ các đường tâm làn nằm trong vùng hợp lệ đều phải được gán nhãn:
   - Nhìn thấy rõ: gán nhãn trực tiếp theo vị trí thực tế;
   - Bị che khuất một phần nhưng có thể suy luận tồn tại (trước sau nhận diện được, hướng tuyến liên tục): suy đoán bù đầy đủ theo hướng đi của làn;
   - Không thể xác nhận tồn tại (che khuất hoàn toàn và không có căn cứ suy luận): **không** gán nhãn.
2. Làn đường bị cách ly bởi cọc tiêu hoặc thiết bị tạm thời nhưng vẫn lưu thông bình thường thì **vẫn phải gán** đường tâm làn; khu vực thi công bị rào kín (làn không thể lưu thông) thì **không** gán nhãn.
3. Làn đường được gán đường tâm làn phải có bề rộng **`≥ 2.5 m`** *(ngoại trừ làn khẩn cấp, làn xe phi cơ giới và làn xe máy)*.
4. Hướng vẽ đường tâm làn một chiều phải khớp với hướng lưu thông của làn xe.
5. Đường tâm làn phải **ngắt đoạn** tại vị trí thay đổi thuộc tính hoặc tại vị trí tách/nhập topo:
   - Hai đoạn trước và sau chỗ ngắt dùng chung một tọa độ điểm hình học tại điểm ngắt (**nối khớp chặt / 咬合连接**);
   - Góc kẹp giữa tiếp tuyến của hai đoạn trước và sau tại điểm ngắt phải **`< 45°`**.
6. Ngoại trừ làn xe phi cơ giới, bên trong nút giao và vị trí biến đổi làn, mỗi làn chỉ có duy nhất **một** đường tâm làn; chiều dài đường tâm làn phải khớp với phạm vi đầu–cuối thực tế của làn đó.

   ![Minh họa đường tâm làn đơn cho mỗi làn](../../assets/haiwai-v1.2/p29_01_xref260.png)

7. **Kết nối topo tại vị trí thay đổi số lượng làn (`V1.1`):**
   - Khi đường tâm làn xuất hiện tình huống `1 biến N` (tách làn / tăng số làn) hoặc `N biến 1` (nhập làn / giảm số làn), bắt buộc phải tạo kết nối topo:
     - **Trường hợp cấm kết nối:** Giữa tâm làn khẩn cấp với bất kỳ loại tâm làn nào khác; giữa tâm làn xe cơ giới với tâm làn xe phi cơ giới.
     - **Trường hợp cho phép kết nối:** Giữa các làn cùng loại với nhau; giữa làn loại khác với làn thường *(ngoại trừ các trường hợp bị cấm nêu trên)*.

   ![Kết nối topo 1 biến N và làn khẩn cấp không nối](../../assets/haiwai-v1.2/p30_01_xref268.png)

8. **Đoạn đường có bề rộng làn biến đổi dần (mở rộng hoặc thu hẹp):** Lấy vị trí mà vạch biên làn bắt đầu chạy song song với hướng đường làm **điểm kết thúc đoạn biến đổi**:
   - **Bề rộng sau biến đổi `≥ 6 m`:** Tại điểm kết thúc đoạn biến đổi, vẽ $N$ đường tâm làn theo nguyên tắc chia đều, mỗi làn có bề rộng gần `3 m` ($N = \lfloor \text{tổng bề rộng làn sau mở rộng} / 3 \rfloor$, làm tròn xuống);
   - **Bề rộng sau biến đổi `< 6 m`:** Không tách nhánh, sau đoạn biến đổi vẫn là `1` đường tâm làn, nối `1-1` với tâm làn trước/sau.

   ![Mở rộng làn >= 6m và < 6m](../../assets/haiwai-v1.2/p30_02_xref271.png)

9. **Kịch bản có khu vực không vạch nhưng số làn không đổi (số lượng tâm làn trước và sau bằng nhau) (`V1.1`):**
   - Nếu thuộc tính làn trước và sau **giống nhau**: đường tâm làn **không ngắt đoạn**, vẽ thành **một đường tâm làn liên tục**.

   ![Khu vực không vạch cùng thuộc tính không ngắt đoạn](../../assets/haiwai-v1.2/p31_01_xref275.png)

   - Nếu thuộc tính thay đổi (ví dụ nối giữa làn cơ giới loại khác với làn thường) thì cần **ngắt đoạn**; khi đó khu vực không vạch **ưu tiên gán loại làn cơ giới khác** *(như mũi tên đỏ trong hình bên dưới: đoạn tâm làn trong vùng không vạch được gán là làn xe buýt / làn thủy triều / làn biến đổi)*.

   ![Khu vực không vạch khác thuộc tính ưu tiên loại làn đặc biệt](../../assets/haiwai-v1.2/p31_02_xref277.png)

10. **Kịch bản đường tâm làn `N biến M` (cả $N$ và $M$ đều `≥ 2`, ví dụ `2` làn biến thành `3` làn) (`V1.1`):**
    Cần nối **tất cả các đường tâm làn khả dĩ** với nhau. Các đường nối tâm làn bên trong khu vực không vạch gán loại **`Làn khu vực không vạch`** (`无线区域车道`).

    ![Kịch bản N biến M qua khu vực không vạch](../../assets/haiwai-v1.2/p32_01_xref281.png)

11. **`(V1.4)` Tiếp giáp giữa đường tâm làn với mặt nút giao (`车道中心线与路口面的衔接`):**
    1. Đường tâm làn cần phải vẽ tới vị trí nút giao, đảm bảo kết nối nút giao hoàn chỉnh *(xem thêm minh họa đoạn thiếu vạch làn trong ảnh bên dưới)*.
    2. Đường tâm làn **đi vào vị trí nút giao** được vẽ **tới vạch dừng (`Stopline`)**, **không được vượt quá vạch dừng** *(ngoại trừ khu chờ `待行区`)*.
    3. Đường tâm làn **đi ra khỏi vị trí nút giao** kéo dài **tề biên (căn thẳng hàng)** với mép của **mặt nút giao (`路口面`)**.

    ![Kéo tâm làn tới sát mặt nút giao khi không có vạch làn](../../assets/haiwai-v1.2/p32_02_xref282.png)
    ![Sơ đồ V1.4 tiếp giáp Lane với Mặt nút giao, phạm vi 3 cạnh và điểm đầu 0](../../assets/diagrams-vi/v14-intersection-lane-scope.png)

12. Bên trong **vạch dẫn hướng** (vạch dẫn hướng nút giao, vạch dẫn hướng xe phi cơ giới) **không** cần gán nhãn đường tâm làn, chỉ cần gán nhãn vạch dẫn hướng theo đúng loại vạch thực tế.

    ![Vạch dẫn hướng nút giao trên ảnh thực tế](../../assets/haiwai-v1.2/p33_01_xref130.png)
    ![Vạch dẫn hướng nút giao trên ảnh BEV](../../assets/haiwai-v1.2/p33_02_xref286.png)

13. Đường nông thôn không có vạch làn: xác định bề rộng đường theo mép đường (`Roadedge`), căn cứ theo bề rộng đường để tạo đường tâm làn.
14. Trong kịch bản `1 tách 2` hoặc `2 gộp 1`, khi tạo kết nối topo tách/nhập làn cần đảm bảo khoảng cách từ đường tâm làn được vẽ tới vạch làn bên cạnh **lớn hơn `1.3 m`** *(hơn nửa bề rộng làn)*. Chiều dài đoạn tách hoặc nhập làn từ lúc bắt đầu đến lúc kết thúc **nhỏ hơn `90 m`**.

    ![Khoảng cách tâm làn tách/nhập tới vạch làn > 1.3m](../../assets/haiwai-v1.2/p34_01_xref289.png)

15. **Gán nhãn topo đường tâm làn theo tình trạng tồn tại thực tế của vạch làn:**
    - **a.** Làn nhập vào gồm nhiều làn và **giữa các làn có vạch phân tách thực tế**: từng đường tâm làn giữ độc lập, lần lượt nhập vào làn chính qua điểm nhập riêng của mình *(cho phép nhiều điểm nhập)*.
    - **b.** Làn nhập vào gồm nhiều làn nhưng **giữa các làn không có vạch phân tách thực tế**: trước tiên gộp các đường tâm làn thành một đường, sau đó đường tâm làn đã gộp này mới nhập vào làn chính *(chỉ giữ một điểm nhập)*.
16. **Kịch bản làn xe phi cơ giới đi ngang (qua nút giao):** Không cần gán đường tâm làn, chỉ cần gán vạch làn theo loại nét thực tế thành `Vạch dẫn hướng xe phi cơ giới - nét đứt` hoặc `Vạch dẫn hướng xe phi cơ giới - nét liền`.

    ![Vạch dẫn hướng xe phi cơ giới đi ngang](../../assets/haiwai-v1.2/p34_02_xref290.png)

---

#### 3.1.5 Vạch làn đường (`Border`)

1. **Phạm vi gán nhãn vạch làn:** Cần gán toàn bộ vạch làn nằm trong vùng hợp lệ *(vùng hợp lệ: khu vực mặt đường nằm bên trong hai dải cách ly vật lý hai bên)*.
2. **Yêu cầu tính đầy đủ:** Cần gán toàn bộ vạch làn, bao gồm cả các vạch làn nhìn thấy thực tế lẫn các vạch làn bị che khuất một phần nhưng tồn tại về mặt logic.
3. **Thuộc tính vạch làn:** Gán theo đúng loại, màu sắc và hướng thực tế *(thứ tự điểm trùng với hướng xe chạy của làn có vạch đó)*.
4. Khi thuộc tính của vạch làn (**hướng, loại, màu sắc, độ rộng**) thay đổi, cần **ngắt đoạn tại vị trí thay đổi**, sau đó gán đúng thuộc tính thực tế cho từng đoạn. Ví dụ một đường chuyển từ nét liền sang nét đứt thì phải ngắt đoạn: nửa đầu là nét liền, nửa sau là nét đứt; tại vị trí ngắt, đầu mút hai đoạn phải **bắt dính (snap)** với nhau.
5. **Thuộc tính hướng của vạch làn (Một chiều / Hai chiều):** Nếu đáp ứng **một trong hai trường hợp** sau thì phải gán là **Hai chiều** (`双向`):
   - Vạch làn là vạch đơn và hai làn ở hai bên có hướng lưu thông ngược nhau (ngăn cách hai chiều trên/dưới);
   - Vạch làn là vạch kép, khoảng cách giữa hai vạch **`< 50 cm`**, và cả cặp vạch kép ngăn cách hai chiều lưu thông ngược nhau. *Lưu ý:* Hai vạch trong cặp vạch kép phải giữ **cùng thuộc tính hướng**.

   ![Vạch kép ngăn cách hai chiều < 0.5m gán hướng hai chiều](../../assets/haiwai-v1.2/p35_01_xref295.png)

6. **Kịch bản vạch kép:** Khi một trong hai vạch bị thay đổi thuộc tính cần ngắt đoạn, vạch còn lại cũng phải được **ngắt đoạn tại cùng vị trí mặt cắt ngang** *(như vị trí đường nét đứt màu đen trong hình minh họa bên dưới, cả hai vạch đều phải ngắt)*.

   ![Ngắt đồng thời hai vạch trên cùng mặt cắt ngang](../../assets/haiwai-v1.2/p36_01_xref298.png)

7. **Yêu cầu độ chính xác khi gán nhãn vạch làn:** Kết quả gán nhãn vạch làn phải bám sát **vị trí chính giữa vệt sơn thực tế trên mặt đường**, không được vượt ra ngoài biên vệt sơn.

   | Yêu cầu gán nhãn | Ví dụ Đúng | Ví dụ Sai |
   | :--- | :--- | :--- |
   | **Gán chính giữa trên bản đồ nền BEV** | ![Gán chính giữa BEV - Đúng](../../assets/haiwai-v1.2/p36_02_xref299.png) | ![Gán chính giữa BEV - Sai](../../assets/haiwai-v1.2/p36_03_xref300.png)<br>*Không gán tại chính giữa vệt sơn thực tế, bị lệch ra ngoài phạm vi vệt sơn trên bản đồ nền.* |
   | **Thuộc tính vạch làn chính xác** *(gán theo thực tế)* | ![Thuộc tính chính xác - Đúng](../../assets/haiwai-v1.2/p36_04_xref301.png) | — |
   | **Hướng vẽ vạch làn** *(trùng với chiều lưu thông của đường)* | ![Hướng vẽ đúng](../../assets/haiwai-v1.2/p37_01_xref304.png) | ![Hướng vẽ sai](../../assets/haiwai-v1.2/p37_02_xref305.png)<br>*Hướng vẽ ngược với chiều lưu thông của đường.* |
   | **Cao độ chính xác, điểm hình học bám sát mặt đất** | ![Cao độ đúng](../../assets/haiwai-v1.2/p37_03_xref306.png) | ![Cao độ sai](../../assets/haiwai-v1.2/p37_04_xref307.png)<br>*Điểm số 1 có cao độ bất thường.* |
   | **Ngắt đoạn tại vị trí thay đổi thuộc tính** | ![Ngắt đúng khi đổi thuộc tính](../../assets/haiwai-v1.2/p37_05_xref308.png) | ![Không ngắt khi đổi thuộc tính](../../assets/haiwai-v1.2/p37_06_xref309.png)<br>*Không ngắt đoạn tại vị trí nét đứt chuyển sang nét liền.* |
   | **Ánh xạ chính xác trên ảnh 2D** | ![Ánh xạ 2D đúng](../../assets/haiwai-v1.2/p37_07_xref310.png) | ![Ánh xạ 2D sai](../../assets/haiwai-v1.2/p37_08_xref311.png)<br>*Bị lệch khỏi phạm vi vệt sơn.* |

8. Khi vạch liền kề phía trước hoặc phía sau của **vạch đơn** là **vạch kép**, đầu mút của vạch đơn phải nối với **vạch có góc lệch nhỏ hơn** trong hai vạch của vạch kép *(góc lệch = góc kẹp giữa hướng kéo dài tại đầu mút vạch đơn và hướng tiếp tuyến tại đầu mút từng vạch của vạch kép, tính tại đầu tiếp giáp)*; đầu mút của vạch còn lại không được nối giữ nguyên trạng thái để hở. Phải ngắt đoạn tại vị trí chuyển từ vạch đơn sang vạch kép.

   ![Sơ đồ nối vạch đơn sang vạch kép đúng/sai](../../assets/haiwai-v1.2/p38_01_xref314.png)
   ![Ảnh thực tế vị trí cần ngắt khi chuyển đơn sang kép](../../assets/haiwai-v1.2/p38_02_xref315.png)

9. **Kịch bản tách/nhập làn có giao cắt giữa vạch đơn và nhiều vạch (`1 → nhiều` hoặc `nhiều → 1`):** Xử lý theo tình trạng tiếp nối thực tế của vạch sơn:
   - **Thực tế có nối liền** *(tại chỗ giao vạch sơn nối liên tục với nhau, không có khe hở)*: Ngắt đoạn tại chỗ giao, đầu mút vạch đơn bắt dính chung điểm với đầu mút các vạch nhánh thành **3 đường chung 1 điểm** *(thường gặp tại mũi nhọn của dải dẫn hướng)*.

   ![Ví dụ 1 đường tách nhiều đường có nối liền](../../assets/haiwai-v1.2/p39_01_xref319.png)

   - **Thực tế không nối liền** *(tại chỗ giao giữa các vạch sơn có khoảng hở / miệng mở)*: **Không** ngắt đoạn, vẽ từng đường riêng theo đúng vị trí thực tế, giữ nguyên các đầu mút.

   ![Ví dụ không ngắt đoạn 1](../../assets/haiwai-v1.2/p39_02_xref321.png) ![Ví dụ không ngắt đoạn 2](../../assets/haiwai-v1.2/p39_03_xref322.png)

10. **Kịch bản 4 vạch có hai vạch trắng ngoài cùng nối cong hình vòng cung (cua chữ U):** Phần vòng cung đó **không** thể hiện:
    - Hai vạch trắng ngoài cùng: vẽ dừng lại ở điểm bắt đầu cung tròn (tiếp điểm), **không** vẽ đoạn cung tròn;
    - Cặp vạch vàng kép bên trong: **ngắt đoạn** tại cùng mặt cắt ngang với đầu mút của vạch trắng.

    ![Ảnh thực tế gán nhãn đúng bỏ qua cung tròn](../../assets/haiwai-v1.2/p40_01_xref327.png)
    ![Sơ đồ phần đường xanh lá không cần biểu diễn](../../assets/haiwai-v1.2/p40_02_xref328.png)

11. **Khi vạch làn bị nắp cống, chỗ vá mặt đường đè lên cục bộ hoặc bị xe cộ che khuất gây thiếu/mờ một phần:**
    - Nếu kiểu vạch của đoạn nhìn thấy trước và sau chỗ che khuất **giống nhau**: suy đoán bù nối thông dọc theo hướng làn bằng đúng kiểu vạch đó;
    - Nếu kiểu vạch trước và sau **khác nhau**: phần bị che khuất gán là **vạch nét đứt** và giữ nối thông với hai đoạn trước/sau.
12. **Khi vạch làn bị vật cản không thể di dời (khối bê tông, lan can giữa đoạn đường...) đè lên gây mất khả năng quan sát phần lớn:** Phần nào nhìn thấy được thì gán theo phần nhìn thấy; phần bị che kín hoàn toàn thì **không** gán nhãn.
13. **Khi vạch làn bị vật cản có thể di dời (ít cọc tiêu, rào chắn nước, xe cộ, đèn giao thông di động, hàng rào trong nút giao...) đè lên nhưng vẫn nhận biết được loại và vị trí vạch làn:** Vẽ đúng theo hướng tuyến thực tế và giữ nối thông với hai đoạn trước/sau.

    ![Cọc tiêu và biển thi công che đè vẫn gán bình thường](../../assets/haiwai-v1.2/p40_03_xref331.png)

14. **Khi vạch làn bị vật cản di dời được đè ngắt quãng từng đoạn (có đoạn nhận diện được loại và vị trí, có đoạn không nhận diện được):** Phần nhận diện được gán đúng loại và vị trí thực tế; phần không nhận diện được bổ sung theo quy tắc:
    - Nếu vạch làn trước và sau đoạn không nhận diện được **cùng loại** → bù nối thông dọc theo hướng làn bằng đúng loại đó;
    - Nếu vạch làn trước và sau đoạn không nhận diện được **khác loại** → đoạn không nhận diện được thống nhất gán là **nét liền** và giữ nối thông với hai đoạn trước/sau.

    ![Sơ đồ rào chắn nước che ngắt quãng hai trường hợp](../../assets/haiwai-v1.2/p41_01_xref336.png)

15. **Khi vạch làn trên đoạn đường bị khu vực cấm dừng đỗ (vạch kẻ vùng) đè lên:** Phần bị đè được gán bù theo quy tắc:
    - Nếu vạch trước và sau đoạn bị đè **cùng loại** → bù nối thông dọc theo hướng làn bằng đúng loại đó;
    - Nếu vạch trước và sau đoạn bị đè **khác loại** → phần bị đè thống nhất gán là **nét liền** và giữ nối thông với hai đoạn trước/sau.

    ![Sơ đồ vạch làn bị khu vực cấm dừng xe buýt đè](../../assets/haiwai-v1.2/p41_02_xref339.png)

16. **Tại chỗ mở dải phân cách (`豁口`) và vị trí tách/nhập làn**, nếu vạch làn bị khu vực cấm dừng đỗ đè lên thì **không** cần gán nhãn.
17. **Kịch bản vạch làn sát cạnh mép đường:** Khi thực tế có vạch sơn trắng/vàng dạng vạch làn nằm sát mép đường thì **cần gán cả vạch làn lẫn mép đường**.

    ![Gán cả vạch làn sát mép đường và mép đường](../../assets/haiwai-v1.2/p42_01_xref342.png)

18. **Biên làn xe phi cơ giới đi ngang trong nút giao:** Cần gán vạch làn theo đúng kiểu nét thực tế thành **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** hoặc **`Vạch dẫn hướng xe phi cơ giới - nét liền`**.

    ![Vạch dẫn hướng xe phi cơ giới trong nút giao 1](../../assets/haiwai-v1.2/p42_02_xref343.png)
    ![Vạch dẫn hướng xe phi cơ giới trong nút giao 2](../../assets/haiwai-v1.2/p42_03_xref290.png)

---

#### 3.1.6 Mép đường (`Roadedge`)

1. Khi hai bên đường có thời tiết cực đoan (tuyết rơi), gán mép đường dọc theo **viền ngoài đống tuyết**.

   ![Gán mép đường theo viền ngoài đống tuyết](../../assets/haiwai-v1.2/p43_01_xref347.png)

2. Khi mép đường gặp bồn hoa hoặc chỗ mở dải phân cách, cần bám theo **đường cong chữ U** để gán hoàn chỉnh mép đường.

   ![Mép đường bám theo cung chữ U tại bồn hoa và chỗ mở](../../assets/haiwai-v1.2/p43_02_xref348.png)

3. Khi trên đường xuất hiện liên tiếp các vật cản cố định không thể di dời (như tường rào thi công, cột chắn, khối bê tông), cần vẽ mép đường theo xu hướng của hàng vật cản *(đường biên màu xanh lá trong hình)*; vạch làn gán trung thực theo tình trạng thực tế.

   ![Mép đường bám theo vật cản cố định](../../assets/haiwai-v1.2/p44_01_xref351.png)

4. Khi trên đường có vật cản di dời được và ranh giới đường rõ ràng, **không** cần vẽ mép đường theo vị trí vật cản mà gán theo mép đường thực tế *(đường biên màu xanh lá trong hình)*.

   ![Mép đường không bám theo vật cản tạm thời](../../assets/haiwai-v1.2/p44_02_xref352.png)

5. **Đường dân sinh trong khu dân cư nông thôn:** Khi khu vực liền kề có chất liệu mặt nền đồng nhất hoặc tương đồng thì **không** gán mép đường; mép đường phải bám sát mép các vật thể nhô ra thực tế *(nhà cửa, hố cây, bồn hoa, cột điện...)* để phản ánh đúng hiện trạng.

   ![Mép đường dân sinh nông thôn bám theo vật thể nhô ra](../../assets/haiwai-v1.2/p45_01_xref355.png)

6. Khi đường đi vào khu dân cư, hầm đỗ xe ngầm..., cần kéo dài mép đường vào bên trong lối vào với chiều dài phần kéo dài **không nhỏ hơn bề rộng lối vào**.
7. **Vị trí lấy mép đường:** Nếu có hộ lan/lan can cao hơn mặt đất, chọn **cạnh dưới của hộ lan** làm mép đường; nếu không có hộ lan nhô cao, chọn ranh giới đường có ngữ nghĩa rõ ràng và có thể nối thành đường cong hoàn chỉnh.
8. **Suy đoán bù mép đường (`路沿脑补`):**
   - **Được phép suy đoán bù:** Khi đám mây điểm mép đường trên bản đồ nền BEV thưa hoặc bị che khuất một phần, nhưng qua ảnh camera có thể xác định được hình dạng và vị trí tương đối thì tiến hành suy đoán bù; **`(V1.3)` Khi đường bằng phẳng, thẳng đều mà mép đường bị che khuất từng đoạn, có thể kéo thẳng qua đoạn bị che, chỉ cần bảo đảm vị trí và cao độ các điểm hình dạng chính xác.**
   - **Không suy đoán bù:** Khi đám mây điểm mép đường trên BEV mất hoàn toàn cả đoạn hoặc ảnh camera cho thấy hình thái phức tạp *(như có khúc gấp, khe hở)* khiến sai số suy đoán bù lớn.
9. **Tính độc lập của gán nhãn mép đường:** Chỉ cần bản thân mép đường nhìn thấy được hoặc thỏa mãn điều kiện suy đoán bù nêu trên thì đều phải gán nhãn, bất kể gần mép đường có vạch làn hay không, hay vạch làn trên tuyến đường đó có rõ ràng/đầy đủ hay không.
10. Mép đường tại ranh giới mọi loại ngã rẽ đều phải gán nhãn, không giới hạn hình thái ngã rẽ, cấp đường hay có vạch dừng/vạch ngựa vằn hay không:
    - Hình thái ngã rẽ: ngã tư, ngã ba chữ T, ngã rẽ tách, ngã nhập, chỗ mở quay đầu...
    - Cấp đường: đường trục, đường nhánh, đường nội khu, và các lối vào khu dân cư, khu công nghiệp, bãi đỗ xe, trạm xăng...
    - Hướng gán nhãn mép đường tại ranh giới ngã rẽ phải giữ đồng nhất với mép đường lân cận; khi tồn tại hai mép đường lân cận ngược chiều nhau, cần **ngắt đôi** tại chính giữa hai mép đường lân cận hoặc tại vị trí góc kẹp lớn nhất, **bề rộng khe hở ngắt không vượt quá `40 cm`**.
11. Thứ tự điểm của mép đường phải trùng với **hướng xe chạy** *(như mũi tên đỏ trong hình bên dưới là hướng gán nhãn)*.

    ![Hướng thứ tự điểm mép đường tại đảo giao thông và bục điều tiết](../../assets/haiwai-v1.2/p46_01_xref362.png)

12. **`(V1.3)` Tính liên tục của loại mép đường:** Nếu trên một đoạn rìa đường, mép đường có cao độ (`Height-varying curb`) và mép đường không có cao độ (`Flat_curb`) **xuất hiện xen kẽ nhau trong cự ly ngắn** thì **không cần ngắt đoạn**, vẽ liền một dải và gán toàn bộ thành loại **`Mép đường có thay đổi cao độ`** (`Height-varying curb`).

---

#### 3.1.7 Vạch dừng (`Stopline`)

1. Vạch dừng được gán theo thực tế, chỉ cần dùng **một đường** để gán nhãn.
2. **Cách vẽ vạch dừng dạng bậc thang:** Các làn nằm ở các mặt ngang dọc khác nhau thì vẽ mỗi nhóm một vạch dừng riêng.

   ![Vạch dừng dạng bậc thang](../../assets/haiwai-v1.2/p46_02_xref363.png)

3. **Cách vẽ vạch dừng dạng nghiêng và dạng ngang:** Nhiều làn thẳng hàng vẽ chung **một** vạch dừng; vạch dừng là một đoạn thẳng gồm **hai điểm nút đầu–cuối**.

   ![Vạch dừng dạng ngang và dạng nghiêng](../../assets/haiwai-v1.2/p46_03_xref364.png)

4. **Vạch dừng của làn thủy triều:**
   - Khi làn thủy triều gần vị trí nút giao có vạch nét đứt hoặc tổ hợp *"nét liền + nét đứt"* vuông góc với hướng xe chạy, xác định là **vạch dừng riêng của làn thủy triều** và phải gán nhãn thành phần tử `stopline`;
   - Nếu vạch dừng làn thủy triều nằm thẳng hàng với vạch dừng thông thường thì chỉ vẽ **một** vạch dừng chung; nếu phân bố lệch dạng bậc thang với vạch dừng thông thường thì vẽ tách riêng từng vạch dừng.

   ![Vạch dừng làn thủy triều thẳng hàng và bậc thang](../../assets/haiwai-v1.2/p47_01_xref369.png)

5. **Kịch bản vạch dừng kép (`双停止线`):** Chỉ gán nhãn **vạch dừng xe cơ giới**; không gán nhãn vạch dừng xe phi cơ giới và vạch dừng xe cỡ lớn; không gán nhãn các vạch làn nằm giữa hai nhóm vạch dừng; vùng nằm giữa hai vạch dừng gán nhãn là **`Khu chờ xe phi cơ giới`**.

   ![Kịch bản vạch dừng kép](../../assets/haiwai-v1.2/p47_02_xref370.png)

6. **`(V1.3)` Phân biệt Vạch giảm tốc nhường đường và Vạch dừng:**
   1. Vị trí dừng là **vạch nét đứt** và gần đó có **ký hiệu tam giác ngược giảm tốc nhường đường**, cần gán nhãn là **`Vạch giảm tốc nhường đường`** (`减速让行线`) *(ngay cả khi tại nút giao có đèn giao thông hoặc các biển báo khác — xem minh họa trên Feishu Wiki V1.4)*.
   2. Vị trí dừng là **vạch nét đứt** và gần đó có **biển báo giao thông mang ý nghĩa dừng** *(như biển `STOP` / dừng nhường đường)*, cần gán nhãn là **`Vạch dừng`** (`停止线`) *(ngay cả khi nút giao không có đèn giao thông)*.

---

#### 3.1.8 Ký hiệu mặt đường (`Roadmarker`)

Sử dụng khung chữ nhật bao ngoài và khung đa giác để gán nhãn. Phân loại chi tiết xem tại **Mục 2.5**.

1. **Mũi tên chỉ hướng:** Sử dụng **khung chữ nhật** để gán nhãn, hướng trùng với hướng mũi tên chỉ dẫn.
   **`(V1.4)` Lưu ý chỉ gán nhãn mũi tên chỉ hướng cho xe cơ giới; mũi tên chỉ hướng cho xe phi cơ giới KHÔNG cần gán nhãn.**

   ![Gán khung chữ nhật mũi tên chỉ hướng](../../assets/haiwai-v1.2/p48_01_xref373.png)

2. **Ký hiệu xe đạp, người đi bộ:** Sử dụng **khung chữ nhật** để gán nhãn, hướng trùng với hướng của ký hiệu *(ký hiệu xe đạp lấy theo hướng làn của hình vẽ; ký hiệu người đi bộ lấy theo hướng quay mặt của hình người)*.

   ![Ký hiệu xe đạp và hướng khung](../../assets/haiwai-v1.2/p48_02_xref374.png)
   ![Ký hiệu người đi bộ và hướng khung](../../assets/haiwai-v1.2/p48_03_xref375.png)

3. **Vạch qua đường (ngựa vằn):** Sử dụng **khung đa giác**, gán nhãn **ngược chiều kim đồng hồ**; hai điểm bắt đầu *(tức cạnh đầu tiên của đa giác)* phải đảm bảo **song song với hướng của làn đường**. Kiểm tra theo ánh xạ ảnh 2D để đảm bảo không có điểm bị bất thường về cao độ.

   ![Vạch qua đường trên BEV với cạnh 0-1 song song hướng đường](../../assets/haiwai-v1.2/p50_01_xref382.png)
   ![Kiểm tra ánh xạ 2D vạch qua đường](../../assets/haiwai-v1.2/p50_02_xref383.png)

4. **Khu vực dẫn hướng (`导流区`):** Sử dụng **khung đa giác**, gán nhãn **ngược chiều kim đồng hồ**, điểm bắt đầu là **góc trên bên trái tương đối theo `(V1.4)` hướng lưu thông thực tế của đường**. Tại vị trí kết thúc đặc trưng dải dẫn hướng *(hình chữ "V", "V" ngược hoặc chỉ có đường chéo)* mà không có vạch biên, cần bám chéo sát theo phần đặc trưng đó. Mặt đa giác của khu vực dẫn hướng phải **bao trọn hoàn toàn vệt sơn vạch biên**. Kiểm tra theo ánh xạ ảnh 2D để đảm bảo không có điểm bị bất thường về cao độ.

   ![Khu vực dẫn hướng trên BEV](../../assets/haiwai-v1.2/p50_03_xref384.png)
   ![Kiểm tra ánh xạ 2D khu vực dẫn hướng](../../assets/haiwai-v1.2/p51_01_xref387.png)

5. **Khu vực cấm dừng đỗ (`禁停区`):** Sử dụng **khung đa giác**, gán nhãn **ngược chiều kim đồng hồ**, điểm bắt đầu là **góc trên bên trái tương đối theo `(V1.4)` hướng lưu thông thực tế của đường**. Kiểm tra theo ánh xạ ảnh 2D để đảm bảo không có điểm bị bất thường về cao độ.

   ![Khu vực cấm dừng đỗ trên 2D và BEV](../../assets/haiwai-v1.2/p51_02_xref388.png)

6. **Mặt nút giao (`路口面`, `V1.4`)** *(Ghi chú biên dịch: trong bản gốc Feishu V1.4 đánh số nhảy từ `5.` sang `7.` và đặt cùng số `7.` cho cả Mặt nút giao lẫn Gờ giảm tốc)*: Sử dụng **khung đa giác**, gán nhãn **ngược chiều kim đồng hồ**, lấy **góc trên bên trái theo hướng quỹ đạo đi vào nút giao** làm vị trí bắt đầu gán nhãn:
   1. Không được giao cắt với khung phạm vi hợp lệ (`Goodpolygon`) / mép đường (`Roadedge`) *(ngoại trừ dải cách ly cứng nằm giữa đường hai chiều)*.
   2. **`(V1.4)` Xác định phạm vi (`范围判断`):**
      1. **Vị trí đi vào nút giao:** Khi có vạch dừng (`Stopline`), vẽ áp sát dọc theo vạch dừng, **không** đưa vạch dừng vào trong phạm vi mặt nút giao.
      2. **Vị trí đi ra khỏi nút giao:** Lấy **vạch làn đường (`Border`) xuất hiện đầu tiên theo hướng đi ra** làm ranh giới, căn **tề biên (thẳng hàng)** với vạch làn đường đó.
      3. **Cạnh chuyển tiếp trung gian (`中间过渡边`):**
         - Khi có mép đường (`Roadedge`): vẽ áp sát dọc theo mép đường, nhưng biên mặt nút giao **không được giao cắt** với mép đường;
         - Khi không có mép đường (`Roadedge`): vẽ vòng tránh khu vực màu xám không có đám mây điểm, biên mặt nút giao **có thể kéo đường thẳng nối**, không cần cố đồ theo đường viền lồi lõm của vùng xám.
   3. Với dải cách ly cứng giữa hai chiều xe ngược nhau, khi vẽ mặt nút giao có thể **kéo thẳng qua bằng hai điểm**, không cần thêm điểm để vòng tránh.
   4. Kiểm tra theo ánh xạ ảnh 2D để đảm bảo không có điểm bị bất thường về cao độ.

   ![Kéo thẳng hai điểm qua dải cách ly cứng](../../assets/haiwai-v1.2/p52_03_xref394.png)
   ![Kiểm tra ánh xạ 2D mặt nút giao](../../assets/haiwai-v1.2/p53_01_xref397.png)

7. **Gờ giảm tốc:** Sử dụng **khung chữ nhật** để gán nhãn. Nếu cắt ngang làn một chiều thì hướng khung chỉ theo hướng lưu thông của làn có gờ giảm tốc; nếu cắt ngang đường hai chiều thì hướng chỉ theo hướng quỹ đạo hoặc theo mặt đường có quỹ đạo đi qua.

   ![Gờ giảm tốc cắt ngang một chiều](../../assets/haiwai-v1.2/p49_01_xref378.png)
   ![Gờ giảm tốc cắt ngang hai chiều](../../assets/haiwai-v1.2/p49_02_xref379.png)

---

### 3.2 Kịch bản làn quay đầu chuyên biệt (掉头专用道场景)

1. Làn quay đầu kết nối topo với các đường tâm làn khác; nếu phía đối diện có nhiều làn thì chỉ vẽ **1 làn quay đầu**.
2. Mép đường hai bên chỗ mở quay đầu gán nhãn bình thường; nếu dải phân cách ở giữa là bồn hoa có bề ngang rộng thì mép đường cần bám sát theo viền bồn hoa; nếu là hộ lan có bề ngang hẹp thì không cần thể hiện bề ngang của hộ lan.

   ![Sơ đồ làn quay đầu chuyên biệt](../../assets/haiwai-v1.2/p53_02_xref400.png)
   *Ghi chú minh họa: Điểm đỏ là vị trí ngắt đoạn tâm làn; màu xanh lá là đường tâm làn; màu tím là mép đường; khung vàng là vị trí xe Ego.*

3. **`(V1.2)`** Làn quay đầu **không được xung đột với quy tắc lưu thông**: các kịch bản **vạch liền kép**, **vạch liền đơn** **cấm quay đầu**; kịch bản **vạch kép một liền một đứt** chỉ được quay đầu từ phía **vạch nét đứt**.

---

### 3.3 Khu dừng kiểu vịnh / Vịnh dừng xe (港湾式停靠区)

**`(V1.2)`** Đường tâm làn được kết nối theo các kịch bản dưới đây, trong đó loại của đường tâm làn biểu diễn **vịnh xe buýt** phải gán là **`Làn dành riêng cho xe buýt + Vịnh xe buýt`** (`公交专用车道+公交港湾`).

1. **Khu dừng xe buýt:** Khi giữa khu dừng và làn xe cơ giới có vạch làn đường, kết nối đường tâm làn đúng như hình minh họa:

   ![Vịnh dừng xe buýt](../../assets/haiwai-v1.2/p54_01_xref404.png)

2. **Khu dừng khẩn cấp ven đường:** Khi có biển báo hoặc chữ sơn trên mặt đường ghi *"紧急停靠区"* (Khu dừng khẩn cấp), **không** vẽ đường tâm làn bên trong khu dừng khẩn cấp.

   ![Vịnh dừng khẩn cấp ven đường](../../assets/haiwai-v1.2/p54_02_xref405.png)

3. **Khi bên ngoài làn xe phi cơ giới là khu dừng kiểu vịnh:**
   - **a.** Khi vạch làn liền kề giữa làn xe cơ giới và làn xe phi cơ giới là **nét đứt**, vẽ đường tâm làn bên trong khu dừng bình thường và đảm bảo nối thông; làn xe phi cơ giới chỉ cần **ngắt đoạn** trước và sau chỗ chuyển làn.

   ![Vịnh dừng có vạch phân tách nét đứt](../../assets/haiwai-v1.2/p55_01_xref408.png)

   - **b.** Khi vạch làn liền kề giữa làn xe cơ giới và làn xe phi cơ giới là **nét liền**, **không** vẽ đường tâm làn vào khu dừng.

   ![Vịnh dừng có vạch phân tách nét liền](../../assets/haiwai-v1.2/p55_02_xref409.png)

4. Khi tồn tại đồng thời làn xe phi cơ giới và khu dừng kiểu vịnh như minh họa bên dưới, **không cần** tạo kết nối topo cho đường tâm làn của khu dừng.

   ![Không tạo kết nối topo khi có làn phi cơ giới và vịnh dừng song song](../../assets/haiwai-v1.2/p56_01_xref412.png)

---

### 3.4 Kịch bản làn đường có chỗ đỗ xe (停车位车道场景)

Chia thành hai trường hợp theo bề rộng `W` của làn đường chứa chỗ đỗ xe:

1. **Khi `W ≥ 3 m`:** Gán vạch làn theo đúng kiểu nét thực tế tại ranh giới chỗ đỗ xe; nếu khoảng cách giữa các chỗ đỗ xe **`H < 10 m`** thì không phân biệt khoảng hở giữa các chỗ đỗ xe, chia làn đường thành **2 làn**.

   ![Kịch bản làn đỗ xe W >= 3m](../../assets/haiwai-v1.2/p56_02_xref413.png)

2. **Khi `W < 3 m`:** Không vẽ vạch nét đứt tại ranh giới chỗ đỗ xe; vạch làn gán theo tình hình thực tế; đường tâm làn gán thuộc tính **làn thường**.

   ![Kịch bản làn đỗ xe W < 3m](../../assets/haiwai-v1.2/p56_03_xref414.png)

   Nếu cả một làn đường ven lề toàn bộ là chỗ đỗ xe nhưng bề rộng **không đủ `3 m`**, thì **không** gán nhãn làn chứa chỗ đỗ xe đó *(không được gộp chung với chỗ đỗ xe, nếu không sẽ thành một làn siêu rộng; chỉ gán nhãn theo làn có bề rộng thông thường)*.

   ![Ví dụ thực tế chỗ đỗ xe ven lề hẹp dưới 3m](../../assets/haiwai-v1.2/p57_01_xref417.png)

---

### 3.5 Kịch bản vòng xuyến (`V1.2` · Cập nhật `V1.3` & `V1.4`) (环岛场景)

1. **Nguyên tắc cơ bản:**
   1. **Làn bên trong vòng xuyến:** Vạch làn được vẽ theo đúng vạch làn thực tế; đường tâm làn được vẽ theo đúng số làn thực tế và bề rộng thực tế của làn. Bên trong vòng xuyến, chỉ cần **một trong hai bên trái hoặc phải** của làn có vạch làn thì **vẫn gán nhãn đường tâm làn**. *Lưu ý (chữ đỏ trong V1.4):* Bên trong vòng xuyến chỉ tạo đường tâm làn khi thực tế **có vạch sơn mặt đường** và các làn được phân tách đạt bề rộng làn thông thường (**khoảng `2.5–3 m`**); nếu không có vạch sơn phân tách làn bên trong vòng xuyến thì không cần vẽ tâm làn.
   2. **Logic nối khớp (`挂接逻辑`):** **Không nối khớp (`不挂接`)** vào vòng xuyến; các đường vào/ra vòng xuyến lấy theo chiều dài thực tế của vạch làn hai bên để quyết định chiều dài đường tâm làn. Bên ngoài vòng xuyến nếu **chỉ có vạch làn một bên** thì **không** gán nhãn đường tâm làn.
   3. **`(V1.4 bổ sung nhấn mạnh)` Mặt nút giao vòng xuyến:** Mặt nút giao **đi vào vòng xuyến** và **đi ra khỏi vòng xuyến** phải **vẽ tách riêng**, **không được dùng chung một mặt nút giao**.
   4. **`(V1.3)` Vòng xuyến nhỏ đặc biệt nước ngoài (`海外特殊环岛`):** Các vòng xuyến nhỏ đặc biệt ở nước ngoài dưới đây được gán nhãn thành **`Mặt nút giao thường`** *(chỉ có hình dáng trông giống vòng xuyến, trên thực tế dòng xe không chạy vòng quanh đảo trung tâm)*:
      - **Ví dụ 1:** Khu vực giữa chỉ có ký hiệu mặt đường giống đảo an toàn → bên trong nút giao gán vạch kép trái đứt phải liền + nét liền theo tình hình thực tế, ngắt đoạn tại điểm đổi kiểu nét; vùng nút giao gán thành **`Mặt nút giao thường`**. *(Xem thêm minh họa từ bản V1.2 và trên Feishu Wiki V1.4.)*
      - **Ví dụ 2:** Khu vực giữa có cách ly vật lý → tại vị trí cách ly gán **`Roadedge`** bình thường; vùng nút giao vẫn gán thành **`Mặt nút giao thường`**.

   ![Vòng xuyến nhỏ đặc biệt nước ngoài](../../assets/haiwai-v1.2/p58_01_xref421.png)

2. **Các kịch bản đặc biệt của đường tâm làn:**
   1. **Bên trong vòng xuyến không có vạch làn hoàn chỉnh:** Nếu bên trong vòng xuyến không có vạch làn thì **không** gán đường tâm làn. Nếu có một phần vạch làn bị mòn, hoặc có ký hiệu mặt đường và khu vực dẫn hướng hỗ trợ phán đoán tại đây thực tế có tồn tại làn xe thì **cần gán nhãn đường tâm làn**. Với trường hợp vạch làn bị mòn, nếu phần vạch làn còn nhìn thấy chiếm **trên `40%`** toàn bộ vòng xuyến thì gán nhãn đường tâm làn.

   ![Vòng xuyến có vạch làn bị mòn > 40%](../../assets/haiwai-v1.2/p58_02_xref422.png)

   2. **Đường tâm làn bên trong vòng xuyến:** Đường tâm làn bên trong vòng xuyến **không nối khớp (`不挂接`)** với đường tâm làn bên ngoài vòng xuyến; đường tâm làn trong vòng xuyến cần nối thành **một vòng tròn khép kín** *(nếu vạch làn đi thẳng cắt ngang làm ngắt vạch làn của vòng xuyến thì đường tâm làn vòng xuyến không cần khép kín)*. Bên trong vòng xuyến chỉ cần một bên có vạch làn là phải gán đường tâm làn; nếu vạch làn bên trong vòng xuyến nằm gần và có xung đột với vạch làn đi thẳng thì **ưu tiên gán nhãn vạch làn bên trong vòng xuyến**, tức **độ ưu tiên của đường tâm làn bên trong vòng xuyến cao hơn làn ra/vào vòng xuyến**.

   ![Vòng xuyến bị vạch đi thẳng cắt qua](../../assets/haiwai-v1.2/p59_01_xref425.png)
   ![Đường tâm làn vòng xuyến khép kín](../../assets/haiwai-v1.2/p59_02_xref426.png)
   ![Ưu tiên tâm làn trong vòng xuyến khi xung đột với làn ra/vào](../../assets/haiwai-v1.2/p59_03_xref427.png)

   3. **Đường tâm làn ra/vào vòng xuyến:** Khi cả hai bên trái và phải của nhánh ra/vào vòng xuyến đều có vạch làn thì gán nhãn đường tâm làn bình thường. Nếu **chỉ có một bên** có vạch làn, bên còn lại không có vạch làn thì gán nhãn theo **quy tắc làn siêu rộng** đồng thời kết hợp số lượng làn trước và sau vạch ngựa vằn để vẽ đường tâm làn; **ngắt đoạn theo chiều dài của vạch làn ngắn hơn**, **không cần nối khớp** vào vạch/làn bên trong vòng xuyến và **không cần tạo topo**.

   ![Tâm làn ra vào vòng xuyến trên BEV 1](../../assets/haiwai-v1.2/p60_01_xref430.png)
   ![Tâm làn ra vào vòng xuyến trên BEV 2](../../assets/haiwai-v1.2/p60_02_xref431.png)

3. **Trường hợp đặc biệt của vạch làn trong vòng xuyến — vạch làn trong vòng xuyến bị mòn:**
   Chỉ **ngắt đoạn** vạch làn khi vạch làn bị mòn hoàn toàn **vượt quá `15 m`**; nếu dưới `15 m` thì vẫn gán nhãn liền một vạch làn thống nhất.
4. **Quy định khác:**
   1. Nếu bên trong vòng xuyến xuất hiện khu vực dẫn hướng thì cần gán nhãn ký hiệu mặt đường `Khu vực dẫn hướng`; **đường tâm làn không được đè lên khu vực dẫn hướng**.

   ![Vòng xuyến có khu vực dẫn hướng](../../assets/haiwai-v1.2/p61_01_xref434.png)

   2. Vạch làn vòng xuyến và vạch làn rẽ phải vòng xuyến được gán nhãn theo thực tế; đường tâm làn dựa theo khoảng cách giữa **vạch làn vòng xuyến ngoài cùng bên phải** và **vạch làn rẽ phải vòng xuyến** để chia làm 2 cách gán nhãn:
      1. Nếu khoảng cách giữa hai vạch làn **`< 4 m`**: vẽ **một** đường tâm làn ở chính giữa và kết nối lần lượt với làn bên trong vòng xuyến cùng làn rẽ phải vòng xuyến.
      2. Nếu khoảng cách giữa hai vạch làn **`> 4 m`**: gán nhãn tách riêng đường tâm làn cho làn bên trong vòng xuyến và làn rẽ phải vòng xuyến; khi đó đường tâm làn giữ **liên tục**, không cần ngắt đoạn.

   ![Sơ đồ khoảng cách < 4m và > 4m tại nhánh rẽ phải vòng xuyến](../../assets/haiwai-v1.2/p61_02_xref435.png) ![Ví dụ thực tế trên BEV](../../assets/haiwai-v1.2/p61_03_xref436.png)

   3. Nếu bên trong vòng xuyến không có vạch làn thì **không** gán đường tâm làn.

---

### 3.6 Kịch bản trạm thu phí (收费站场景)

1. **Gán nhãn đoạn đường dẫn vào/ra trạm thu phí:**
   - **a.** Cần gán nhãn vạch làn (`Border`) theo hình thái thực tế.
   - **b.** Cần gán nhãn mép đường (`Roadedge`) hai bên đoạn đường; mép đường phải bám sát cảnh thực tế và giữ tính liên tục với mép đường hiện hữu ở hai đầu.
   - **c.** Cần gán nhãn đường tâm làn (`Lane`) theo hình thái thực tế; nếu đoạn dẫn vào/ra có khu vực không vạch thì cần suy đoán bù vạch làn để gán tâm làn, và loại đường tâm làn gán là **`Làn khu vực không vạch trước trạm thu phí`** (`收费站前无线区域车道`), đồng thời đường tâm làn đoạn vào/ra phải nối thành **một instance dài liên tục** với tâm làn bên trong trạm thu phí.
2. **Gán nhãn khu vực bên trong trạm thu phí:** Bên trong thường có vạch làn; cần bám sát vị trí phân bố và hình thái thực tế của vạch làn để gán nhãn chính xác. Khi có mép đường thì gán theo thực tế; đường tâm làn gán theo thực tế.
3. **Kịch bản mở rộng số làn tại lối vào trạm thu phí:** Khi số lượng làn lối vào tăng lên, nối **1-1 thành instance dài liên tục** giữa làn lối vào và làn bên trong trạm thu phí theo **"nguyên tắc gần nhất"** *(góc kẹp nối nhỏ nhất)*; các làn còn lại kết nối topo theo **"nguyên tắc gần nhất"**.
4. **Kịch bản thu hẹp số làn tại lối ra trạm thu phí:** Khi số lượng làn lối ra giảm đi, nối **1-1 thành instance dài liên tục** giữa làn bên trong trạm thu phí và làn lối ra theo **"nguyên tắc gần nhất"** *(góc kẹp nối nhỏ nhất)*; các làn còn lại kết nối topo theo **"nguyên tắc gần nhất"**.

   ![Sơ đồ kết nối đường tâm làn qua trạm thu phí](../../assets/haiwai-v1.2/p62_01_xref441.png)

5. **Gán nhãn công trình phụ trợ đoạn trạm thu phí:** Mặt dẫn hướng (`导流面`) và các công trình phụ trợ khác phải gán trung thực theo hiện trạng thực tế; tại các khu vực như mép đường có đám mây điểm thưa cần gán nhãn hoặc suy đoán bù hợp lý dựa trên hình ảnh.

---

### 3.7 Làn siêu rộng không vạch ở nước ngoài (海外无线超宽车道)

#### Định nghĩa (`V1.1`)

1. Đường lưu thông **hai chiều**, bề rộng khu vực xe cơ giới lưu thông **`≥ 6 m`** và trong khu vực không có vạch làn để xác định chính xác vị trí đường tâm làn.
2. Một bên hoặc cả hai bên của đường lưu thông **hai chiều**, **`3.5 m <` bề rộng khu vực lưu thông một bên `< 6 m`**, và trong khu vực bên đó không có vạch làn để xác định chính xác vị trí đường tâm làn.
3. Đường lưu thông **một chiều**, **`3.5 m <` bề rộng toàn bộ khu vực đường lưu thông `< 6 m`**, và trong khu vực không có vạch làn để xác định chính xác vị trí đường tâm làn.

#### Yêu cầu gán nhãn

1. **Vạch làn / mép đường hai bên khu vực:** Gán nhãn theo tình trạng tồn tại thực tế; nếu thực tế không có vạch làn thì cũng **không cần suy đoán bù** vạch làn ảo.
2. **Đường tâm làn:**
   - **a.** Đường lưu thông hai chiều rộng `> 6 m` và không có vạch làn: lấy vị trí chính giữa làm ranh giới phân tách hai chiều trên/dưới, sau đó tùy theo bề rộng mỗi bên mà vẽ các đường tâm làn sao cho đáp ứng bề rộng mỗi làn đơn **`≥ 3 m`**; loại làn gán là **`Làn siêu rộng không vạch nước ngoài`**, hướng là **Một chiều**.

   ![Đường hai chiều không vạch rộng > 6m](../../assets/haiwai-v1.2/p63_01_xref444.png)

   - **b.** Đường lưu thông hai chiều có một bên khu vực xe cơ giới lưu thông **`≥ 6 m`**: phân bố đều phần bên `≥ 6 m` sao cho mỗi làn đơn **`≥ 3 m`** để vẽ đường tâm làn; loại làn gán là **`Làn siêu rộng không vạch nước ngoài`**, hướng là **Một chiều**.

   ![Đường hai chiều có một bên >= 6m](../../assets/haiwai-v1.2/p63_02_xref445.png)

   - **c.** Đường lưu thông hai chiều với **`3.5 m <` khu vực xe cơ giới lưu thông hai chiều `< 6 m`**: vẽ **1** đường tâm làn; loại làn gán là **`Làn siêu rộng không vạch nước ngoài`**, hướng là **Hai chiều**.

   ![Đường hai chiều 3.5m < w < 6m](../../assets/haiwai-v1.2/p64_01_xref448.png)

   - **d.** Đường lưu thông một chiều với **`3.5 m <` khu vực xe cơ giới lưu thông `< 6 m`**: vẽ **1** đường tâm làn; loại làn gán là **`Làn siêu rộng không vạch nước ngoài`**, hướng là **Một chiều**.

#### `(V1.2)` Bổ sung kịch bản có chỗ đỗ xe cho làn siêu rộng không vạch nước ngoài

1. **Khu vực lưu thông (bao gồm cả bề rộng chỗ đỗ xe) `< 6 m`:** Đường tâm làn được gán tại **vị trí chính giữa của phần làn không tính chỗ đỗ xe**; nếu bề rộng phần không tính chỗ đỗ xe **`> 3.5 m`** thì loại làn gán là **`Làn siêu rộng không vạch nước ngoài`**. Chỗ đỗ xe **không** gán đường tâm làn.

   ![Ảnh thực tế đường có chỗ đỗ xe tổng rộng < 6m](../../assets/haiwai-v1.2/p64_02_xref449.png) ![Sơ đồ đường có chỗ đỗ xe tổng rộng < 6m](../../assets/haiwai-v1.2/p64_03_xref450.png)

2. **Khu vực lưu thông (bao gồm cả bề rộng chỗ đỗ xe) `≥ 6 m`:** Đường tâm làn được gán tại **vị trí chính giữa của phần làn không tính chỗ đỗ xe** *(nếu phần này chưa tới `6 m` thì vẽ 1 đường, gán `Làn siêu rộng không vạch nước ngoài`)*. Nếu chỗ đỗ xe **không tồn tại suốt toàn bộ tuyến đường**, thì tại **vị trí chỗ đỗ xe kết thúc**, cần tạo kết nối **`1 tách nhiều`** cho đường tâm làn *(đoạn sau không có chỗ đỗ xe tính theo khoảng cách giữa hai mép đường, nếu vượt `6 m` thì chia đều `3 m`/làn)*, loại làn gán là **`Làn siêu rộng không vạch nước ngoài`**.

   ![Sơ đồ đường tổng rộng >= 6m tách nhánh tại nơi hết chỗ đỗ xe](../../assets/haiwai-v1.2/p65_01_xref453.png)

---

### 3.8 Khu chờ (待行区)

Đường tâm làn của khu chờ phải **đi xuyên qua vạch qua đường (ngựa vằn)** và kết nối với đường tâm làn bên ngoài nút giao; đường tâm làn phải **ngắt đoạn và kết thúc tại vạch dừng**.

![Đường tâm làn khu chờ xuyên qua vạch ngựa vằn và kết thúc tại vạch dừng](../../assets/haiwai-v1.2/p65_02_xref454.png)

---

### 3.9 Kịch bản đường chính–phụ không hướng, không vạch (无向无线主辅路场景)

Tạo một kết nối topo sang đường phụ dựa theo hướng di chuyển của xe Ego, với điểm đầu nằm trên làn xe Ego đang chạy.

![Sơ đồ kết nối topo đường chính-phụ không vạch](../../assets/haiwai-v1.2/p66_01_xref457.png)

**Quy tắc:**
1. Kết nối từ đường xe Ego đang chạy sang đường bên cạnh.
2. Đường tâm làn vẽ ở **chính giữa hai mép đường của nhánh nối**, giữ nằm ngang; điểm đầu và điểm cuối phải **bắt dính (snap)** vào đường tâm làn hai bên.
3. Thuộc tính `Lane` gán là **`Làn thường hai chiều`** (`双向普通车道`).

---

### 3.10 Đường cấp thấp (低等级道路)

#### 3.10.1 Đường tâm làn

1. Khi bề rộng đường **`< 6 m`**, gán **1 làn hai chiều** (`双向单车道`); khi bề rộng đường **`> 6 m`**, gán **2 làn một chiều** (`单向双车道`).
2. Khi bề rộng đường thay đổi từ hẹp sang rộng hoặc từ rộng sang hẹp: nếu chiều dài đoạn thay đổi **`< 60 m`** thì giữ nguyên cách gán ban đầu; nếu chiều dài **`> 60 m`** thì cần gán nhãn topo **`1 biến 2`** hoặc **`2 biến 1`**.

   ![Thay đổi bề rộng đường cấp thấp d < 60m và d > 60m](../../assets/haiwai-v1.2/p66_02_xref459.png)

3. Tại đoạn cong, đoạn gãy khúc, đoạn cua chữ S, đường tâm làn phải được gán **chính giữa** lòng đường.
4. Khi mặt đường trải nhựa/bê tông nối tiếp với mặt đường chưa trải mặt (đường đất), **không được** gán đường tâm làn lên phần mặt đường chưa trải mặt.
5. **Đường nhánh của đường cấp thấp** cần gán đường tâm làn với ngưỡng chiều dài **`10 m`** và ngưỡng bề rộng **`2.5 m`** *(khi bề rộng đường `< 2.5 m` thì không gán đường tâm làn)*:
   - **a.** Nếu đường nhánh là **1 làn hai chiều** (bề rộng **`< 6 m`**): gán **1 đường tâm làn hai chiều**, **không cần** gán kết nối topo.
   - **b.** Nếu đường nhánh là **2 làn một chiều** (bề rộng **`> 6 m`**): gán **2 đường tâm làn một chiều**, **không cần** gán kết nối topo.

   ![Sơ đồ đường nhánh đường cấp thấp case1 và case2](../../assets/haiwai-v1.2/p67_01_xref462.png)

6. Đường tâm làn **không được** gán trên mặt đường chưa trải mặt *(nhắc lại từ ý 4 trong bản gốc)*.
7. Đường tâm làn của đường nhánh cần được gán nhãn và phải **song song** với mép đường hai bên.

#### 3.10.2 Mép đường

1. Cần gán chính xác theo vị trí mép đường thực tế hai bên *(đặc biệt tại đoạn cong, đoạn gãy khúc, cua chữ S càng phải bám thật chuẩn)*.
2. Mép đường xi măng gãy khúc phải được gán chính xác theo đúng ranh giới thực tế của mép đường xi măng.

   ![Mép đường xi măng gãy khúc thực tế](../../assets/haiwai-v1.2/p68_01_xref465.png)

#### 3.10.3 Vạch làn đường

Khi trên mặt đường có vạch làn thực tế, cần gán chính xác theo vạch làn thực tế đó.

#### 3.10.4 Mặt nút giao thường (`普通路口面`)

1. **Ngã ba có gán mặt nút giao:** Khi quỹ đạo xe Ego đi qua cả đường chính và đường nhánh (có rẽ) và khu vực mặt nút giao không bị thiếu đám mây điểm thì gán **mặt nút giao thường** bình thường.

   ![Ngã ba có rẽ qua nhánh gán mặt nút giao thường](../../assets/haiwai-v1.2/p69_01_xref468.png)

2. **Chỗ mở dải phân cách hoặc ngã rẽ nhỏ không gán mặt nút giao:** Khi quỹ đạo xe Ego chỉ đi thẳng trên đường chính, không đi qua chỗ mở hoặc ngã rẽ nhỏ, và đường nhánh bị thiếu đám mây điểm thì tại chỗ mở/ngã rẽ nhỏ **không** gán mặt nút giao, đường tâm làn đường chính **không ngắt đoạn**.

   ![Ngã rẽ nhỏ không gán mặt nút giao và các trường hợp nhánh phụ](../../assets/haiwai-v1.2/p70_01_xref471.png)

---

### 3.11 Kịch bản thi công (施工场景)

#### 3.11.1 Vạch mới – vạch cũ (`新旧线`)

1. Khi vạch mới và vạch cũ có sự phân biệt rõ ràng nhưng **xuất hiện chồng lấn lên nhau**, phần vạch cũ bị chồng lấn **không cần** gán nhãn lại, lấy loại vạch theo **vạch mới** *(trong ảnh bên dưới, vạch nét đứt rõ nét hơn hẳn nên gán theo vạch nét đứt)*.
   Nếu vạch liền mà mũi tên đỏ chỉ vào nhạt màu hơn so với các vạch làn khác trên cùng đoạn đường, **không** chồng lấn và **không phù hợp** với quỹ đạo lưu thông hiện tại, thì xác định là vạch cũ và gán thuộc tính **`Vạch bỏ qua / Vạch cũ`**.

   ![Vạch nét đứt mới rõ hơn vạch cũ chồng lấn](../../assets/haiwai-v1.2/p71_01_xref475.png)
   ![Xác định vạch cũ nhạt màu và lệch quỹ đạo](../../assets/haiwai-v1.2/p71_02_xref476.png)

2. Khi độ rõ nét giữa các vạch làn không chênh lệch rõ rệt và mức độ cũ/mới của đám mây điểm mặt đường tương đương nhau, cần kết hợp **quỹ đạo xe chạy** với **đoạn trước và sau**: vạch khớp với đoạn trước/sau là vạch mới; vạch xung đột với quỹ đạo chạy xe là vạch cũ *(như hình dưới, căn cứ theo quỹ đạo xe chạy và bề rộng làn, vạch `1` và `2` xung đột với làn hiện tại nên phải gán thuộc tính **`Vạch bỏ qua / Vạch cũ`**)*.

   ![Phân biệt vạch cũ 1, 2 xung đột quỹ đạo trên BEV](../../assets/haiwai-v1.2/p72_01_xref479.png)
   ![Vạch cũ và vạch mới trên BEV và 2D](../../assets/haiwai-v1.2/p72_02_xref480.png)

3. Trong kịch bản thi công, vạch mới và vạch cũ thường phân biệt bằng màu sắc khi độ cũ/mới tương đồng: **vạch vàng là vạch mới, vạch trắng là vạch cũ** *(dùng để hỗ trợ phán đoán, không tuyệt đối chính xác trong mọi trường hợp)*; cần gán các vạch làn trắng tại vị trí thi công thuộc tính **`Vạch bỏ qua / Vạch cũ`**.

   ![Vạch vàng mới và vạch trắng cũ tại công trường](../../assets/haiwai-v1.2/p73_01_xref483.png)

#### 3.11.2 Đường tâm làn (`中心线`)

1. **Khi đường bị rào/thi công khiến một phần làn bị vật cản cố định che chắn, không thể đi thẳng bình thường, nhưng vẫn còn làn khác không bị ảnh hưởng (`V1.1`):**
   - **a.** Nếu giữa làn bị che chắn và làn bên cạnh không bị ảnh hưởng ngăn cách bởi **vạch nét đứt**, hoặc ngăn cách bởi **vạch nét liền** nhưng **có biển báo hoặc ký hiệu chỉ dẫn chuyển làn rõ ràng**, thì đường tâm làn phải **chuyển làn trước chỗ bị rào** sang làn thường không bị ảnh hưởng.

   ![Sơ đồ chuyển làn trước chỗ rào thi công](../../assets/haiwai-v1.2/p73_02_xref484.png)

   - **b.** Nếu giữa làn bị che chắn và làn bên cạnh không bị ảnh hưởng ngăn cách bởi **vạch nét liền** và **không có biển báo hoặc ký hiệu chỉ dẫn chuyển làn rõ ràng**, thì đường tâm làn **được phép cụt đầu tại vị trí bị che chắn**, không cần tạo kết nối chuyển làn.
   Như hình dưới đây, `Đường 1` vẫn còn phần làn đi thẳng mũi tên chỉ có thể lưu thông, nên cần căn cứ xu hướng rào chắn/che khuất để nối đường tâm làn vào làn lưu thông được.

   ![Đúng và sai khi chuyển làn tại đoạn rào chắn Đường 1](../../assets/haiwai-v1.2/p74_01_xref487.png)

2. **Khi toàn bộ tuyến đường bị vật cản cố định không thể di dời rào kín/che chắn hoàn toàn:** Cho phép đường tâm làn **ngắt cụt**, kéo tới ngang bằng cạnh ngắn của vạch làn/mép đường tại vị trí không thể đi tiếp. Như hình dưới đây, toàn bộ làn lưu thông thuộc phạm vi `Đường 2` bị rào kín không thể đi được nên đường tâm làn chỉ vẽ đến ngang biên ngắn chỗ không đi qua được, **không** chuyển làn sang `Đường 1`.

   ![Sai và đúng khi Đường 2 bị rào kín hoàn toàn](../../assets/haiwai-v1.2/p75_01_xref490.png)

---

### 3.12 Kịch bản vạch qua đường (ngựa vằn) không có topo (斑马线无拓扑场景)

1. **Kịch bản 1 vạch qua đường không có topo** *(tức trường hợp xe không được rẽ trái/rẽ phải, chỉ đi thẳng)*:
   Đường tâm làn giữ **kết nối liên tục** khi gán nhãn; đường tâm làn tại làn rẽ phải chuyên biệt (*提右 / nhánh rẽ phải riêng*) qua vạch ngựa vằn cũng giữ **kết nối liên tục, không ngắt đoạn**.
2. **Kịch bản 2 vạch qua đường không có topo:**
   - **Không** gán mặt nút giao;
   - Đường tâm làn gán **xuyên qua vạch qua đường** (giữ kết nối liên tục, không ngắt đoạn);
   - Vạch làn nằm giữa hai vạch qua đường: gán theo tình trạng có/không thực tế.
   *Lưu ý:* Khi khoảng cách giữa hai vạch qua đường **`> 7 m`** và ở giữa có vạch làn thực tế, xem như **hai kịch bản 1 vạch qua đường không topo độc lập**, gán nhãn riêng theo quy tắc 1 vạch qua đường.

   ![Sơ đồ kịch bản 2 vạch qua đường và 1 vạch qua đường không topo](../../assets/haiwai-v1.2/p76_01_xref498.png)

---

### 3.13 Mặt nút giao (`路口面` · Cập nhật `V1.4`)

**Định nghĩa:**
- Khi hai tuyến đường trở lên có hướng lưu thông khác nhau giao nhau tại một khu vực và xe có thể thay đổi đường đi và hướng đi, khu vực đó được định nghĩa là **Mặt nút giao thường** (`普通路口面`).
- Nếu hướng lưu thông **không giao cắt**, tức chỉ có thể đi từ đường phụ thuận theo dòng xe đường chính nhập vào đường chính và luồng xe đường phụ không thể cắt ngang luồng xe đường chính, nút giao đó được định nghĩa là **Mặt nút giao chữ T** (`丁字路口面`).

![Phân biệt Mặt nút giao chữ T và Không phải chữ T](../../assets/haiwai-v1.2/p76_02_xref499.png)

Hiện tại mặt nút giao chủ yếu gồm 3 loại: `Mặt nút giao thường`, `Mặt nút giao chữ T` và `Mặt nút giao vòng xuyến` *(phạm vi gán nhãn mặt nút giao vòng xuyến định nghĩa trong mục gán nhãn kịch bản vòng xuyến)*.
`Mặt nút giao thường` và `Mặt nút giao chữ T` đều sử dụng **đa giác** để gán bám sát biên, thông thường lấy **vạch dừng phía sau vạch qua đường** làm phạm vi tối thiểu của mặt nút giao.

1. **`(V1.1)` Kịch bản vạch dừng dạng bậc thang:** Mặt nút giao cần được vẽ tại **vạch dừng gần nút giao nhất**.
2. **Kịch bản không thể rẽ trái/rẽ phải:** Ngay cả khi có đèn giao thông và vạch qua đường cũng **không** gán nhãn mặt nút giao *(ví dụ như cảnh dưới đây không gán mặt nút giao)*.

   ![Cảnh không rẽ trái/phải không gán mặt nút giao](../../assets/haiwai-v1.2/p77_01_xref502.png)

3. **Mặt nút giao trong vòng xuyến:** Phần đi vào vòng xuyến và phần đi ra khỏi vòng xuyến phải **vẽ tách thành hai mặt riêng**.
4. **`(V1.4 bổ sung nhấn mạnh)` Mặt nút giao vòng xuyến:** Phần đi vào vòng xuyến và phần đi ra khỏi vòng xuyến phải **vẽ tách riêng**, **không được dùng chung một mặt nút giao**.
5. **`(V1.4)` Quy tắc gán nhãn bên trong từng loại mặt nút giao:**
   - **1. Mặt nút giao chữ T (`丁字路口面`):**
     1. **Vạch làn đường (`Border`):** Vạch làn bên trong mặt nút giao chữ T nếu thực tế liên tục thì **không cần ngắt đoạn**, thuộc tính gán theo thực tế là **nét liền** hoặc **nét đứt**.
     2. **Đường tâm làn (`Lane`):** Khi vạch biên trái và phải của làn bên trong mặt nút giao chữ T đều đầy đủ, đường tâm làn được vẽ **bình thường, không cần ngắt đoạn**.
   - **2. Mặt nút giao thường (`常规路口面`):**
     1. **Vạch làn đường (`Border`):** Vạch làn bên trong mặt nút giao thường gán bình thường theo loại thực tế, thuộc các loại: **`Vạch dẫn hướng nút giao`** (`路口引导线`), **`Vạch khu chờ tại nút giao`** (`路口待行区线`), **`Vạch dẫn hướng xe phi cơ giới - nét đứt`** (`非机动车引导线-虚线`), hoặc **`Vạch dẫn hướng xe phi cơ giới - nét liền`** (`非机动车引导线-实线`).
     2. **Đường tâm làn (`Lane`):** Bên trong mặt nút giao thường, ngoại trừ **`Làn khu chờ`** (`待行区车道`), **KHÔNG vẽ bất kỳ đường tâm làn nào khác**.

---

### 3.14 Quy tắc gán nhãn làn dành riêng cho tàu điện (有轨电车专用车道标注规则)

**Định nghĩa làn tàu điện nước ngoài:** Chỉ khi làn tàu điện có **cách ly vật lý** với làn xe cơ giới thì mới được gán thuộc tính **`Làn tàu điện nước ngoài`** (`海外有轨电车车道`). *(Quy tắc này cũng áp dụng cho Hồng Kông.)*

- Như hình bên dưới, làn tàu điện **dùng chung** với làn xe cơ giới thường → gán nhãn là **`Làn thường`**:

  ![Làn tàu điện dùng chung làn xe cơ giới thường](../../assets/haiwai-v1.2/p78_01_xref505.png)

- Như hình bên dưới, làn tàu điện nằm trong **khu vực cấm dừng đỗ** → gán nhãn là **`Làn thường`**:

  ![Làn tàu điện trong khu vực cấm dừng đỗ](../../assets/haiwai-v1.2/p78_02_xref506.png)

---

### 3.15 Làn xe máy (Brazil) (`V1.1`) (`（巴西）摩托车道`)

Làn thường nằm ở **giữa lòng đường** thay vì sát lề đường; người lái xe máy chạy dọc theo làn chuyên dụng màu xanh dương. Hai bên là vạch làn thường ở dạng **vạch kép một xanh dương – một trắng**.

![Làn xe máy Brazil nằm giữa đường](../../assets/haiwai-v1.2/p78_03_xref508.png)

1. **Gán nhãn vạch làn:** Vẽ riêng **một vạch làn dọc theo tâm vạch xanh dương** và **một vạch làn dọc theo tâm vạch trắng**, gán màu sắc theo đúng màu thực tế.
   Khi bắt đầu vào làn xe máy, vạch đơn chuyển thành vạch kép; khi kết thúc làn xe máy, vạch kép chuyển thành vạch đơn — **phải ngắt đoạn tại vị trí thay đổi giữa vạch đơn và vạch kép**.

   ![Sơ đồ gán vạch xanh và vạch trắng làn xe máy Brazil](../../assets/haiwai-v1.2/p79_01_xref511.png)
   ![Ngắt đoạn tại điểm chuyển đơn - kép làn xe máy Brazil](../../assets/haiwai-v1.2/p79_02_xref512.png)

2. **Đường tâm làn:** Bên trong loại làn xe máy này, **không** gán nhãn đường tâm làn.
3. **Các ký hiệu khác:** Các ký hiệu khác nằm bên trong làn xe máy **không** gán nhãn.

   ![Không gán ký hiệu bên trong làn xe máy Brazil](../../assets/haiwai-v1.2/p79_03_xref513.png)

---

## 4. Ví dụ các kịch bản đặc biệt (特殊场景示例)

| Kịch bản | Hình minh họa |
| :--- | :--- |
| Khi trên vạch làn đường có tấm phản quang thấp, **chỉ gán nhãn vạch làn đường** | ![Chỉ gán vạch làn khi có tấm phản quang thấp](../../assets/haiwai-v1.2/p80_01_xref518.png) |
| Khi gặp cọc tiêu hoặc rào chắn nước bít đường, gán nhãn theo **đường cụt** | ![Cọc tiêu và rào chắn nước bít đường](../../assets/haiwai-v1.2/p80_02_xref519.png) |
| Đối với làn đường có chỗ đỗ xe được cách ly cứng bởi bồn hoa, nếu chỉ còn duy nhất 1 làn lưu thông được thì **bỏ qua chỗ đỗ xe**, gán nhãn như làn đường bình thường | ![Bỏ qua chỗ đỗ cạnh bồn hoa khi chỉ còn 1 làn](../../assets/haiwai-v1.2/p81_01_xref522.png) |
| Đối với lối vào khu dân cư hoặc khuôn viên *(nút giao đường cấp thấp)*: nếu xác định chắc chắn được là mặt nút giao chữ T thì gán **`Mặt nút giao chữ T`**; nếu xác định không phải mặt nút giao chữ T thì theo quy chuẩn gán nhãn thủ công trước đây, đường cấp thấp vào khu dân cư/khuôn viên **không** gán là mặt nút giao | ![Lối vào khu dân cư / khuôn viên](../../assets/haiwai-v1.2/p81_02_xref523.png) |
| Kịch bản đường chính–phụ, nút giao chữ T được tách biệt bởi khu vực dẫn hướng: phạm vi gán nhãn mặt nút giao có thể lấy **khu vực dẫn hướng làm ranh giới** | ![Nút giao chữ T đường chính-phụ lấy khu dẫn hướng làm biên](../../assets/haiwai-v1.2/p81_03_xref524.png) |
| Vạch làn gán theo thuộc tính của vạch làn trước và sau ô dừng xe buýt, **bỏ qua vạch ô đỗ xe buýt** | ![Bỏ qua vạch ô dừng xe buýt](../../assets/haiwai-v1.2/p82_01_xref527.png) |
| **Kịch bản khu vực không vạch `N đối N`:** thuộc tính của đường tâm làn *(Lưu ý đối chiếu với quy tắc `V1.1` tại **Mục 3.1.4 (9)**: không ngắt đoạn nếu thuộc tính trước/sau giống nhau)* | ![Thuộc tính tâm làn khu vực không vạch N đối N](../../assets/haiwai-v1.2/p82_03_xref529.png) |
| **Kịch bản vòng xuyến:** Khi chỉ có một bên tồn tại vạch làn thì đường tâm làn vẫn được gán nhãn tương ứng; **mặt nút giao đi vào và đi ra vòng xuyến** phải được gán nhãn **tách riêng** | ![Vòng xuyến một bên có vạch làn vẫn gán tâm làn](../../assets/haiwai-v1.2/p83_01_xref532.png) |
