# Kịch bản quay video HW04 — FR-09 Mã giảm giá

**Thời lượng dự kiến** Khoảng 6 phút. Các mốc là gợi ý. Dùng giọng của bạn, đọc trước phần lời thoại và điều chỉnh những câu về việc rà soát cho đúng với những gì bạn đã tự kiểm tra.

## 0:00–0:40 · Giới thiệu và xác nhận tác giả

**Trên màn hình** Mở terminal, chạy cả hai lệnh xác nhận tác giả.

```bash
cd "/home/pham-quang-vinh/School/HK1_NAM4/TESTING/HW04"
whoami
hostname
```

**Lời thoại**

> Em chào thầy cô. Em là Phạm Quang Vinh, mã số sinh viên 23120202. Đây là bài HW04 về kiểm thử tự động trên giao diện web của EShop. Bài gồm ba tính năng là đăng ký tài khoản, áp dụng mã giảm giá và quản lý sản phẩm. Trong video này em chọn FR-09, tính năng mã giảm giá. Em sẽ trình bày cách chuyển yêu cầu thành dữ liệu test, một chỗ đã sửa trong script AI, rồi chạy và xem kết quả trên ba trình duyệt.

## 0:40–1:50 · Dùng Agent Skill để thiết kế ca kiểm thử

**Trên màn hình** Mở [Agent Skill](../skills/web-automation/SKILL.md) và [dữ liệu FR-09](../data/fr-09.json). Chỉ vào `CPN-04`, `CPN-06` và `CPN-01`.

**Lời thoại**

> Đây là Agent Skill Web Automation của bài. Với FR-09, quy trình bắt đầu từ đặc tả mã giảm giá. Em xác định trước tổng tiền giỏ hàng, mã sẽ nhập và kết quả mong đợi. Sau đó em lưu dữ liệu vào JSON để cùng một luồng thao tác có thể chạy với nhiều bộ dữ liệu.
>
> Ví dụ, CPN-04 dùng mã BIGBUY cho giỏ hàng một triệu đồng. Đây là mã giảm cố định năm mươi nghìn, nên tổng còn chín trăm năm mươi nghìn đồng. CPN-06 cũng dùng BIGBUY, nhưng tổng giỏ đúng năm trăm nghìn, vừa bằng ngưỡng tối thiểu. Theo đặc tả, đơn này vẫn được áp mã. Còn CPN-01 dùng SAVE10 trên giỏ hàng một triệu đồng. Giảm mười phần trăm thì phải tiết kiệm một trăm nghìn, và tổng còn chín trăm nghìn đồng. Các ca này đều nhập mã ở cùng một màn hình, nhưng kiểm tra những quy tắc khác nhau.

## 1:50–3:00 · Giải thích chỗ đã sửa trong script AI

**Trên màn hình** Xem diff rồi chuyển sang [script FR-09](../tests/fr-09.spec.mjs). Chỉ vào `openCheckout` và `assertApplied`.

```bash
git --no-pager show --format=short eff6ffe -- tests/fr-09.spec.mjs
```

**Lời thoại**

> Bản đầu đăng nhập rồi mở thẳng trang chi tiết sản phẩm. Khi chạy thử trên Firefox, một số ca quay về màn hình đăng nhập trước lúc áp mã, nên các ca đó chưa đi đến phần cần kiểm tra. Ở bản sau, Playwright chờ nút Thoát hiển thị để xác nhận đã đăng nhập. Sau đó, script tìm đúng sản phẩm trên trang danh sách, bấm Thêm vào giỏ rồi đi đến thanh toán theo các nút trên giao diện.
>
> Trước khi áp mã, script kiểm tra đã đến đúng trang thanh toán và giỏ có đúng số tiền gốc. Đến hàm kiểm tra kết quả, script xác nhận thông báo áp dụng thành công, số tiền tiết kiệm và tổng thanh toán. Hai số tiền được so sánh với giá trị mong đợi trong JSON. Nếu giao diện báo thành công nhưng tính sai tiền, test vẫn phát hiện được.

## 3:00–4:25 · Chạy FR-09 trên ba trình duyệt

**Trên màn hình** Chạy lệnh sau và để terminal hiển thị kết quả của từng trình duyệt.

```bash
HW04_WEBKIT_EXECUTABLE="$PWD/.sut/webkit/pw_run.sh" \
  HW04_OUTPUT=.sut/demo npm test -- FR-09
```

**Lời thoại trong lúc chạy**

> Lệnh này chạy riêng FR-09. Playwright lần lượt chạy 12 ca trên Chromium, Firefox và WebKit. Như vậy phần demo có 12 ca khác nhau và 36 lượt thực thi. Mỗi trình duyệt tạo một báo cáo HTML riêng.
>
> Em đặt thư mục đầu ra là demo để lát nữa mở đúng kết quả vừa tạo. Trước mỗi ca, script dùng sản phẩm thử có mức giá phù hợp, sau đó thao tác trên web để đăng nhập, thêm sản phẩm, mở giỏ và áp mã. Ca này thử mức giảm cố định, ca khác thử mức giảm phần trăm hoặc tổng tiền ở sát ngưỡng.
>
> Ở lượt chính thức, mỗi trình duyệt có mười ca pass và hai ca fail cho FR-09. Em sẽ căn cứ vào kết quả của lượt đang quay để mở báo cáo, xem assertion nào sai lệch và đối chiếu với ảnh chụp.

Đợi đủ kết quả của ba trình duyệt. Mã thoát 1 có thể xuất hiện khi có assertion fail. Lúc đó mở báo cáo để đọc kết quả.

## 4:25–6:15 · Mở báo cáo vừa tạo và giải thích lỗi

**Trên màn hình** Sau khi chạy xong, dùng lệnh sau để mở cả ba báo cáo qua một cổng. Giữ terminal này mở trong lúc xem.

```bash
python3 -m http.server 9323 --bind 127.0.0.1 --directory .sut/demo
```

- [Báo cáo Chromium](http://127.0.0.1:9323/fr-09-chromium/#?show-metadata-other)
- [Báo cáo Firefox](http://127.0.0.1:9323/fr-09-firefox/#?show-metadata-other)
- [Báo cáo WebKit](http://127.0.0.1:9323/fr-09-webkit/#?show-metadata-other)

Trong báo cáo Chromium, bấm **Metadata** để hiện mã số sinh viên và thời điểm chạy ISO. Mở CPN-04 để chỉ ca pass, rồi mở CPN-01 để xem assertion và ảnh đính kèm. Chuyển qua hai tab còn lại.

**Lời thoại**

> Đây là báo cáo Chromium của lượt vừa chạy. Phần đầu hiển thị Run by 23120202, còn Metadata có thời điểm chạy ở định dạng ISO. Hai tab còn lại là báo cáo Firefox và WebKit của cùng bộ ca.
>
> Em mở CPN-04 trước. Ca này xác nhận mã BIGBUY giảm đúng năm mươi nghìn đồng cho đơn một triệu. Tiếp theo là CPN-01. Theo yêu cầu, SAVE10 phải giảm một trăm nghìn đồng. Trong lượt chính thức, giao diện báo áp dụng thành công nhưng số tiền tiết kiệm hiển thị là âm chín triệu đồng và tổng thanh toán lên mười triệu. Trong báo cáo, em mở phần expected và received rồi đối chiếu với ảnh chụp.
>
> Ca CPN-06 kiểm tra đơn hàng đúng bằng ngưỡng năm trăm nghìn. Đơn đủ điều kiện theo đặc tả, nhưng EShop lại báo chưa đủ giá trị tối thiểu. Hai lỗi này đã được ghi thành GitHub Issues kèm ảnh. Qua ví dụ FR-09, em đã trình bày các bước dùng Agent Skill từ chọn ca, tổ chức dữ liệu và chạy đa trình duyệt đến đọc báo cáo và ghi lỗi. Em cảm ơn thầy cô đã theo dõi.

**Trước khi tải lên** Kiểm tra video dài ít nhất 5 phút, nghe rõ giọng bạn, đọc được kết quả `whoami` và `hostname`, thấy đủ ba báo cáo FR-09 và ít nhất một ảnh lỗi. Đăng YouTube ở chế độ **Unlisted**. Sau khi quay xong, nhấn `Ctrl+C` trong terminal đang phục vụ báo cáo.
