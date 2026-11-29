# Rà soát script AI

| Quan sát | Căn cứ | Điều chỉnh và kiểm chứng |
|---|---|---|
| Locator đăng ký giả định nhãn có liên kết với input | Smoke REG-01 trên Chromium dừng sau 5 giây ở `getByLabel('Họ Tên')`. Snapshot thấy textbox không có accessible name. | Giới hạn locator trong form và tìm input liền sau label đúng nội dung. Diff `43a2207`. Lượt chạy mới đi qua thao tác nhập và kiểm chứng URL đích. |
| Bước thêm giỏ hàng từ trang chi tiết phụ thuộc lần bấm và trạng thái đăng nhập sau tải trang | Mã giao diện có nhánh lần bấm đầu chưa thêm. Pilot Firefox có ca về trang đăng nhập ở bước mở checkout dù đã bấm Sign In. | Đợi nút Thoát xuất hiện. Chọn đúng thẻ sản phẩm trên trang danh sách và thêm giỏ tại đó. Kiểm tra heading Checkout và tổng gốc. Diff `eff6ffe`. |
| Chỉ quan sát kết quả tính toán sau khi áp mã dễ nhầm thông báo thành công với kết quả đúng | Đặc tả FR-09 quy định vừa số tiền giảm vừa thành tiền. | Assert cả thông báo, số tiền tiết kiệm và số tiền cần thanh toán. CPN-01 giữ nguyên giá trị theo đặc tả. |
| Chỉ kiểm tra dòng được sửa dễ bỏ sót dòng bị tác động | FR-15 quy định các sản phẩm khác giữ nguyên. | ADM-10 kiểm tra dòng mới, dòng đối chứng và số dòng mang tên mới ngay sau lưu. ADM-09 kiểm tra riêng trạng thái lưu bền sau tải lại. |

Sinh viên đối chiếu từng thay đổi với đặc tả, diff và báo cáo HTML trước khi xác nhận phần rà soát của mình.
