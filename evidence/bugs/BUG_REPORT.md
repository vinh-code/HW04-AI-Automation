# Báo cáo lỗi EShop

Các lỗi dưới đây xuất hiện trên Chromium, Firefox và WebKit ở lượt chạy chính thức.
Ảnh được đính kèm tự động khi assertion thất bại. [Xem 7 GitHub Issue trên repo công khai](https://github.com/vinh-code/HW04-AI-Automation/issues).

## HW04-FR01-01 · Form từ chối mật khẩu hợp lệ

[GitHub Issue #1](https://github.com/vinh-code/HW04-AI-Automation/issues/1)

- **Mức độ** Nghiêm trọng
- **Ca thất bại** REG-01, REG-02, REG-03
- **Thao tác** Mở Đăng ký, nhập họ tên, email mới và mật khẩu hợp lệ có chữ hoa, chữ thường, chữ số, ký tự đặc biệt. Gửi form.
- **Mong đợi** Đăng ký thành công và chuyển sang trang Đăng nhập.
- **Thực tế** Form ở lại /register và hiện thông báo Mật khẩu quá yếu, kể cả mật khẩu có đúng 8 ký tự hoặc dài hơn.

![Ảnh chạy thật cho REG-01](HW04-FR01-01-REG-01.png)
- [Ảnh REG-02](HW04-FR01-01-REG-02.png)
- [Ảnh REG-03](HW04-FR01-01-REG-03.png)

## HW04-FR01-02 · Thiếu ô xác nhận mật khẩu

[GitHub Issue #2](https://github.com/vinh-code/HW04-AI-Automation/issues/2)

- **Mức độ** Trung bình
- **Ca thất bại** REG-12
- **Thao tác** Mở trang Đăng ký và quan sát form.
- **Mong đợi** Có trường Mật khẩu và trường Xác nhận mật khẩu.
- **Thực tế** Form chỉ có một ô mật khẩu.

![Ảnh chạy thật cho REG-12](HW04-FR01-02-REG-12.png)

## HW04-FR09-01 · Sai số tiền giảm và tổng phải trả cho mã phần trăm

[GitHub Issue #3](https://github.com/vinh-code/HW04-AI-Automation/issues/3)

- **Mức độ** Nghiêm trọng
- **Ca thất bại** CPN-01
- **Thao tác** Đăng nhập khách, đưa sản phẩm 1.000.000 ₫ vào giỏ, mở Checkout và áp dụng SAVE10.
- **Mong đợi** Giảm 100.000 ₫, còn phải trả 900.000 ₫.
- **Thực tế** Giao diện báo áp dụng thành công, nhưng hiển thị tiền giảm −9.000.000 ₫ và phải trả 10.000.000 ₫.

![Ảnh chạy thật cho CPN-01](HW04-FR09-01-CPN-01.png)

## HW04-FR09-02 · Từ chối mã khi tổng giỏ đúng bằng ngưỡng

[GitHub Issue #4](https://github.com/vinh-code/HW04-AI-Automation/issues/4)

- **Mức độ** Trung bình
- **Ca thất bại** CPN-06
- **Thao tác** Đăng nhập khách, đưa sản phẩm 500.000 ₫ vào giỏ, mở Checkout và áp dụng BIGBUY.
- **Mong đợi** Chấp nhận vì tổng giỏ bằng ngưỡng 500.000 ₫, giảm 50.000 ₫, còn 450.000 ₫.
- **Thực tế** Thông báo đơn hàng chưa đủ giá trị tối thiểu dù số tiền gốc đúng bằng ngưỡng.

![Ảnh chạy thật cho CPN-06](HW04-FR09-02-CPN-06.png)

## HW04-FR15-01 · Admin lưu được tên sản phẩm chỉ có khoảng trắng hoặc vượt giới hạn

[GitHub Issue #5](https://github.com/vinh-code/HW04-AI-Automation/issues/5)

- **Mức độ** Trung bình
- **Ca thất bại** ADM-04, ADM-05
- **Thao tác** Đăng nhập Admin, mở Sản phẩm và điền giá hợp lệ. Lần lượt thử tên chỉ có khoảng trắng và tên 256 ký tự, rồi nhấn Lưu sản phẩm.
- **Mong đợi** Từ chối cả hai giá trị theo ràng buộc tên bắt buộc và dài tối đa 255 ký tự. Với tên chỉ có khoảng trắng, dùng giả định trim của HW02.
- **Thực tế** Lưu thành công, request từ form trả HTTP 200 và có thêm dòng trong bảng.

![Ảnh chạy thật cho ADM-04](HW04-FR15-01-ADM-04.png)
- [Ảnh ADM-05](HW04-FR15-01-ADM-05.png)

## HW04-FR15-02 · Admin lưu được sản phẩm có giá không hợp lệ

[GitHub Issue #6](https://github.com/vinh-code/HW04-AI-Automation/issues/6)

- **Mức độ** Trung bình
- **Ca thất bại** ADM-06, ADM-07, ADM-08
- **Thao tác** Mở form tạo sản phẩm với tên và danh mục hợp lệ. Lần lượt nhập giá 0, giá −1000 hoặc bỏ trống, rồi nhấn Lưu sản phẩm.
- **Mong đợi** Từ chối vì giá là trường bắt buộc và phải lớn hơn 0.
- **Thực tế** Sản phẩm xuất hiện trong bảng và request từ form trả HTTP 200 trong cả ba tình huống.

![Ảnh chạy thật cho ADM-06](HW04-FR15-02-ADM-06.png)
- [Ảnh ADM-07](HW04-FR15-02-ADM-07.png)
- [Ảnh ADM-08](HW04-FR15-02-ADM-08.png)

## HW04-FR15-03 · Sửa một sản phẩm đổi tên các sản phẩm khác trong bảng Admin

[GitHub Issue #7](https://github.com/vinh-code/HW04-AI-Automation/issues/7)

- **Mức độ** Nghiêm trọng
- **Ca thất bại** ADM-10
- **Thao tác** Tạo sản phẩm thử. Sửa tên và giá của đúng sản phẩm đó, nhấn Lưu và quan sát bảng ngay sau thông báo.
- **Mong đợi** Dòng vừa sửa đổi tên. Dòng iPhone 15 Pro Max và các dòng khác giữ nguyên tên.
- **Thực tế** Các dòng đang hiển thị cùng mang tên mới và dòng tên cũ iPhone 15 Pro Max biến mất. Ca ADM-09 kiểm chứng thay đổi của dòng đã sửa sau khi tải lại.

![Ảnh chạy thật cho ADM-10](HW04-FR15-03-ADM-10.png)
