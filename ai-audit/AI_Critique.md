# AI Critique — bản nháp để sinh viên rà soát

Bản script đăng ký đầu tiên dùng `getByLabel('Họ Tên')` vì AI thấy trang có nhãn tương ứng với ô nhập. Giả định này sai trên EShop. Nhãn đứng cạnh input, nhưng mã HTML thiếu liên kết qua `for` và `id`. Khi chạy thử trên Chromium, test dừng ở bước nhập họ tên. Kết quả đó chỉ cho thấy script chọn sai phần tử. Sau khi xem snapshot và HTML, locator được giới hạn trong form, tìm nhãn theo đúng nội dung rồi lấy input liền sau. Ca hợp lệ lúc này mới đi đến bước xác nhận chuyển hướng. Việc tách hai lần chạy giúp thấy rõ lỗi selector và lỗi nghiệp vụ xuất hiện ở các giai đoạn khác nhau.

Bản đầu của luồng coupon cũng giả định phải bấm Thêm vào giỏ hàng đúng một lần. Trên bản EShop đang kiểm thử, lần bấm đầu có thể chưa thêm sản phẩm. Bản chạy thử Firefox còn có ca bị đưa về trang đăng nhập sau khi tải lại trang chi tiết. Luồng cuối thêm sản phẩm từ danh sách ngay sau đăng nhập, giữ nguyên phiên và xác nhận tổng tiền gốc. Assertion chính vẫn so sánh số tiền giảm và tổng thanh toán với đặc tả. Nếu chỉ kiểm tra thông báo “Áp dụng thành công”, ca phần trăm có thể bỏ sót lỗi tính tiền.

Bài học rút ra là kiểm tra một ca đại diện trên trình duyệt trước khi nhân rộng script. Mỗi lần sửa nên dựa vào DOM, nhật ký hoặc ảnh chụp. Kết quả mong đợi phải bám yêu cầu nghiệp vụ kể cả khi ứng dụng cho kết quả khác.
