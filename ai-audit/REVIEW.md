# Rà soát script do AI hỗ trợ sinh

| Quan sát | Căn cứ | Điều chỉnh và kiểm chứng của tôi |
|---|---|---|
| Locator đăng ký trong bản nháp AI giả định nhãn có liên kết với input | Tôi chạy smoke REG-01 trên Chromium, test dừng sau 5 giây ở `getByLabel('Họ Tên')`. Snapshot thấy textbox không có accessible name. | Tôi giới hạn locator trong form và tìm input liền sau label đúng nội dung (diff `43a2207`). Sau khi tôi chạy lại, lượt chạy mới đi qua thao tác nhập và kiểm chứng URL đích. |
| Bước thêm giỏ hàng từ trang chi tiết phụ thuộc lần bấm và trạng thái đăng nhập sau tải trang | Mã giao diện có nhánh lần bấm đầu chưa thêm. Pilot Firefox do tôi chạy có ca về trang đăng nhập ở bước mở checkout dù đã bấm Sign In. | Tôi sửa luồng: đợi nút Thoát xuất hiện, chọn đúng thẻ sản phẩm trên trang danh sách và thêm giỏ tại đó, rồi kiểm tra heading Checkout và tổng gốc (diff `eff6ffe`). |
| Chỉ quan sát kết quả tính toán sau khi áp mã dễ nhầm thông báo thành công với kết quả đúng | Đặc tả FR-09 quy định vừa số tiền giảm vừa thành tiền. | Tôi bổ sung assert cả thông báo, số tiền tiết kiệm và số tiền cần thanh toán. CPN-01 giữ nguyên giá trị theo đặc tả. |
| Chỉ kiểm tra dòng được sửa dễ bỏ sót dòng bị tác động | FR-15 quy định các sản phẩm khác giữ nguyên. | Tôi cho ADM-10 kiểm tra dòng mới, dòng đối chứng và số dòng mang tên mới ngay sau lưu. Tôi cho ADM-09 kiểm tra riêng trạng thái lưu bền sau tải lại. |

Tôi đã đối chiếu từng thay đổi với đặc tả, diff và báo cáo HTML và xác nhận phần rà soát này là công việc của tôi, thực hiện với sự hỗ trợ của AI ở khâu soạn nháp ban đầu.
