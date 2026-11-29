# Danh mục test case và kết quả

PASS và FAIL là kết quả assertion của từng trình duyệt.

## FR-01

| Ca | Nguồn từ HW02 hoặc phần mở rộng | Kịch bản | Chromium | Firefox | WebKit |
| --- | --- | --- | --- | --- | --- |
| REG-01 | EP-01 (adapted) | đăng ký bằng mật khẩu hợp lệ | FAILED | FAILED | FAILED |
| REG-02 | BVA-06 (adapted) | mật khẩu hợp lệ đúng 8 ký tự | FAILED | FAILED | FAILED |
| REG-03 | BVA-07 (adapted) | mật khẩu hợp lệ 9 ký tự | FAILED | FAILED | FAILED |
| REG-04 | EP-03 | bỏ trống họ tên | PASSED | PASSED | PASSED |
| REG-05 | EP-08 | bỏ trống email | PASSED | PASSED | PASSED |
| REG-06 | EP-12 | bỏ trống mật khẩu | PASSED | PASSED | PASSED |
| REG-07 | EP-11 | mật khẩu 7 ký tự | PASSED | PASSED | PASSED |
| REG-08 | EP-13 | mật khẩu thiếu chữ hoa | PASSED | PASSED | PASSED |
| REG-09 | EP-14 | mật khẩu thiếu chữ thường | PASSED | PASSED | PASSED |
| REG-10 | EP-15 | mật khẩu thiếu chữ số | PASSED | PASSED | PASSED |
| REG-11 | EP-16 | mật khẩu thiếu ký tự đặc biệt | PASSED | PASSED | PASSED |
| REG-12 | FR-01 confirmation requirement | form có trường xác nhận mật khẩu | FAILED | FAILED | FAILED |

## FR-09

| Ca | Nguồn từ HW02 hoặc phần mở rộng | Kịch bản | Chromium | Firefox | WebKit |
| --- | --- | --- | --- | --- | --- |
| CPN-01 | BVA-01 | giảm đúng 10 phần trăm | FAILED | FAILED | FAILED |
| CPN-02 | EP-03 (dùng mã fixed) | chuẩn hóa mã chữ thường | PASSED | PASSED | PASSED |
| CPN-03 | EP-04 | bỏ khoảng trắng hai đầu mã | PASSED | PASSED | PASSED |
| CPN-04 | EP-02 | giảm số tiền cố định | PASSED | PASSED | PASSED |
| CPN-05 | BVA-07 | tổng tiền cao hơn ngưỡng đúng một đồng | PASSED | PASSED | PASSED |
| CPN-06 | BVA-06 | tổng tiền bằng ngưỡng tối thiểu | FAILED | FAILED | FAILED |
| CPN-07 | BVA-05 | tổng tiền thấp hơn ngưỡng đúng một đồng | PASSED | PASSED | PASSED |
| CPN-08 | EP-05 | mã không tồn tại | PASSED | PASSED | PASSED |
| CPN-09 | EP-08 | mã hết hạn | PASSED | PASSED | PASSED |
| CPN-10 | EP-06 | mã rỗng | PASSED | PASSED | PASSED |
| CPN-11 | EP-06 (biến thể khoảng trắng) | mã chỉ có khoảng trắng | PASSED | PASSED | PASSED |
| CPN-12 | FR-09 UI state extension | xóa mã sau khi đã áp dụng hoàn lại tổng gốc | PASSED | PASSED | PASSED |

## FR-15

| Ca | Nguồn từ HW02 hoặc phần mở rộng | Kịch bản | Chromium | Firefox | WebKit |
| --- | --- | --- | --- | --- | --- |
| ADM-01 | EP-01 (tên tiếng Việt) | tạo sản phẩm có tên tiếng Việt | PASSED | PASSED | PASSED |
| ADM-02 | BVA-03 | tạo sản phẩm có tên một ký tự | PASSED | PASSED | PASSED |
| ADM-03 | BVA-02 | bỏ trống tên | PASSED | PASSED | PASSED |
| ADM-04 | EP-07 | tên chỉ chứa khoảng trắng | FAILED | FAILED | FAILED |
| ADM-05 | BVA-07 | tên dài 256 ký tự | FAILED | FAILED | FAILED |
| ADM-06 | BVA-08 | giá bằng 0 | FAILED | FAILED | FAILED |
| ADM-07 | EP-11 | giá âm | FAILED | FAILED | FAILED |
| ADM-08 | EP-09 | bỏ trống giá | FAILED | FAILED | FAILED |
| ADM-09 | EP-02 (kiểm tra sau tải lại) | đổi tên và giá của sản phẩm rồi tải lại | PASSED | PASSED | PASSED |
| ADM-10 | EP-02 (kiểm tra bảng ngay) | sửa một sản phẩm giữ nguyên sản phẩm khác trong bảng | FAILED | FAILED | FAILED |
| ADM-11 | FR-15 cancel UI extension | hủy sửa giữ nguyên dữ liệu | PASSED | PASSED | PASSED |
| ADM-12 | EP-03 | xóa sản phẩm và xác nhận sau khi tải lại | PASSED | PASSED | PASSED |
