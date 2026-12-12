# HW04 · Automation Testing EShop

**Sinh viên** Phạm Quang Vinh · **MSSV** 23120202

**Hệ thống kiểm thử** EShop tại commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`

**Phạm vi** FR-01 Đăng ký tài khoản (Pool A), FR-09 Mã giảm giá (Pool B), FR-15 Quản lý sản phẩm (Pool C)

## Chọn ca và tổ chức dữ liệu

Ba tính năng được giữ từ HW02. Mỗi tính năng có 12 ca trên web, gồm ca hợp lệ, ca không hợp lệ hoặc ca giá trị biên. Các ca được chọn từ thiết kế kiểm thử HW02 và bổ sung tình huống quan sát trạng thái giao diện khi cần. Chi tiết nguồn và kết quả trên từng trình duyệt nằm trong [danh mục test case](docs/TEST_CASES.md).

| Tính năng | Dữ liệu và các luồng được tự động hóa | Cách kiểm chứng |
| --- | --- | --- |
| FR-01 | `data/fr-01.json`. Mật khẩu hợp lệ, biên 7/8/9 ký tự, thiếu từng lớp ký tự, trường bắt buộc, trường xác nhận. | URL đích, thông báo lỗi, native validity và số ô mật khẩu. Email mới được tạo cho mỗi ca để tránh trùng. |
| FR-09 | `data/fr-09.json`. Mã phần trăm, mã cố định, chuẩn hóa chữ hoa/thường và khoảng trắng, mã không tồn tại hoặc hết hạn, biên ngưỡng ±1 ₫ và xóa mã. | Đối chiếu số tiết kiệm và tổng thanh toán với giá trị chính xác, trạng thái nút Áp dụng và thông báo lỗi. |
| FR-15 | `data/fr-15.json`. Tạo, đọc lại, sửa, hủy sửa, xóa, trường bắt buộc, tên quá dài và giá không hợp lệ. | Kiểm tra hàng theo tên chính xác, giá trong bảng, dữ liệu sau tải lại và tên của dòng sản phẩm đối chứng. Trạng thái HTTP được quan sát từ request do thao tác trên giao diện tạo. |

Tài khoản demo lấy từ seed của EShop. Các sản phẩm bổ sung cho FR-09 có giá 499.999, 500.000, 500.001 và 1.000.000 ₫, được nạp vào SQLite của bản sao trước khi chạy. Test vẫn đăng nhập, thêm sản phẩm, mở giỏ và áp mã bằng giao diện để giá gốc được hình thành từ giỏ hàng. Bộ test dùng browser context riêng cho từng ca. Tạo sản phẩm quản trị dùng tên nhận diện theo trình duyệt hoặc hậu tố riêng khi ca có chỉnh sửa dữ liệu.

## Môi trường và kết quả chính thức

Playwright Test 1.61.1, Node.js 24.18.0, Ubuntu 24.04.5. Trình duyệt đã xác nhận khởi động gồm Chromium 149.0.7827.55, Firefox 151.0 và WebKit 26.5. Ứng dụng chạy cục bộ trên các cổng 3000, 5173 và 5174. WebKit sử dụng bản phân phối của Playwright với các thư viện Ubuntu bổ sung trong workspace.

| Tính năng | Chromium pass/fail | Firefox pass/fail | WebKit pass/fail |
| --- | ---: | ---: | ---: |
| FR-01 | 8/4 | 8/4 | 8/4 |
| FR-09 | 10/2 | 10/2 | 10/2 |
| FR-15 | 6/6 | 6/6 | 6/6 |

Tổng cộng **36 ca kiểm thử** được chạy qua **9 tổ hợp tính năng–trình duyệt**. Có **108 lượt thực thi**, gồm **72 pass** và **36 fail**, không skip. Lượt đầu bắt đầu lúc `2026-11-29T05:58:23.992Z`.

Mỗi báo cáo HTML có `Run by: 23120202`, thời điểm chạy ISO 8601, mã tính năng và trình duyệt. Mở [danh mục báo cáo HTML](evidence/runs/README.md) để xem kết quả đầy đủ và ảnh đính kèm. Các lượt chạy thử trước khi sửa locator và bước chuẩn bị checkout được dùng để chẩn đoán. Số liệu trong bảng được tính từ lần chạy chính thức.

## Rà soát đầu ra AI

1. **FR-01** Bản nháp AI dùng locator `getByLabel('Họ Tên')`, ngầm giả định label có liên kết với input. Tôi chạy smoke Chromium và test dừng tại bước nhập họ tên. Tôi đối chiếu DOM, thấy nhãn và input đứng cạnh nhau nhưng thiếu liên kết, rồi sửa locator thành tìm input liền sau label trong form. Sau khi tôi sửa, ca hợp lệ đi qua toàn bộ thao tác và bộc lộ lỗi mật khẩu của ứng dụng.
2. **FR-09** Bản nháp AI mở trực tiếp trang chi tiết sau khi đăng nhập và bấm thêm giỏ. Ở Firefox, tôi quan sát một số ca trở về màn hình đăng nhập trước khi áp mã. Tôi sửa luồng cuối chờ trạng thái đã đăng nhập rồi thêm hàng từ danh sách, giữ phiên điều hướng hiện tại. Tôi bổ sung assert giá gốc trước khi áp mã và so sánh đủ hai giá trị tiền sau khi áp mã.
3. **FR-15** Tôi tách một ca xác nhận riêng việc sửa bền sau khi tải lại. Tôi cho ca khác quan sát ngay bảng sau thao tác và giữ một dòng đối chứng để phát hiện tác động ngoài sản phẩm đang sửa. Kết quả mong đợi tôi lấy từ đặc tả thay vì hành vi hiện tại của bảng.

Chi tiết từng thay đổi ở [bảng rà soát](ai-audit/REVIEW.md), [AI Critique](ai-audit/AI_Critique.md) và [AI Audit Report](ai-audit/AI_Audit_Report.md). Tôi đã đối chiếu và xác nhận toàn bộ phần rà soát này.

## Phạm vi và các ca chưa chuyển sang web automation

| Phạm vi | Giới hạn của lượt kiểm thử |
| --- | --- |
| FR-01 | So khớp mật khẩu xác nhận chưa thực hiện được vì form hiện tại thiếu ô xác nhận. Email không hợp lệ hoặc trùng cần kiểm tra riêng khi bước mật khẩu hợp lệ hoạt động để tránh cùng một thông báo che nguyên nhân. |
| FR-09 | Ca chạm giới hạn số lượt dùng và ca ngày hết hạn theo ngày hiện tại cần fixture sử dụng/thời gian riêng. Bộ test hiện dùng mã seed hết hạn cố định. |
| FR-15 | Danh mục không tồn tại, ID của sản phẩm không tồn tại và một số ràng buộc chỉ truy cập qua API ngoài phạm vi bộ test giao diện. |
| Mobile | FR-20 thuộc Pool D, nằm ngoài yêu cầu HW04. |

## Báo cáo lỗi và demo

Có **7 lỗi** khi gộp các ca có cùng nhóm nguyên nhân. Ảnh và bước tái hiện nằm ở [báo cáo lỗi chi tiết](evidence/bugs/BUG_REPORT.md).

- `HW04-FR01-01` Form từ chối mật khẩu hợp lệ (REG-01, REG-02, REG-03).
- `HW04-FR01-02` Thiếu ô xác nhận mật khẩu (REG-12).
- `HW04-FR09-01` Sai số tiền giảm và tổng phải trả cho mã phần trăm (CPN-01).
- `HW04-FR09-02` Từ chối mã khi tổng giỏ đúng bằng ngưỡng (CPN-06).
- `HW04-FR15-01` Admin lưu được tên sản phẩm chỉ có khoảng trắng hoặc vượt giới hạn (ADM-04, ADM-05).
- `HW04-FR15-02` Admin lưu được sản phẩm có giá không hợp lệ (ADM-06, ADM-07, ADM-08).
- `HW04-FR15-03` Sửa một sản phẩm đổi tên các sản phẩm khác trong bảng Admin (ADM-10).

[Kịch bản quay video](docs/DEMO.md) dùng FR-09 để minh họa luồng trọn vẹn. [Agent Skill](skills/web-automation/SKILL.md) quy định cách chọn ca, dựng dữ liệu, xác nhận kết quả và thu thập minh chứng cho một tính năng web. [Video YouTube Unlisted](https://youtu.be/cPaTUjM2ef0). [Repo GitHub công khai](https://github.com/vinh-code/HW04-AI-Automation) · [7 GitHub Issue có ảnh](https://github.com/vinh-code/HW04-AI-Automation/issues).
