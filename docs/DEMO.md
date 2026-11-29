# Kịch bản quay video HW04

Dùng giọng của bạn để thuyết minh. Video tối thiểu 5 phút. Có thể dùng cùng video để trình bày Task 2 và Agent Skill nếu clip cho thấy đầy đủ các bước dưới đây.

| Mốc gợi ý | Thao tác trên màn hình | Nội dung trình bày |
|---|---|---|
| 0:00–0:45 | Face-cam hoặc mở terminal và chạy `whoami`, `hostname` | Giới thiệu tên, MSSV 23120202 và mục tiêu của HW04. Giới thiệu FR-09 ở màn hình thanh toán. |
| 0:45–1:45 | Mở `skills/web-automation/SKILL.md`, `data/fr-09.json` và `tests/fr-09.spec.mjs` | Trình bày cách dùng skill để nối yêu cầu, ca kiểm thử, fixture và code. Chọn CPN-04 để giải thích BIGBUY giảm 50.000 ₫ cho giỏ 1.000.000 ₫. |
| 1:45–2:40 | Mở diff `git show 43a2207 -- tests/fr-01.spec.mjs`. Có thể mở diff `git show eff6ffe -- tests/fr-09.spec.mjs`. | Giải thích vì sao `getByLabel('Họ Tên')` ban đầu không tìm được ô nhập. EShop hiển thị label cạnh input nhưng thiếu cặp `for/id`. Trình bày locator đã kiểm thử lại. Với FR-09, giải thích vì sao thêm hàng từ danh sách để giữ phiên đăng nhập, rồi xác nhận tổng tiền giỏ trước khi áp mã. |
| 2:40–4:20 | Gõ lệnh chạy bên dưới, quan sát Chromium, Firefox, WebKit. | Trong khi chạy, giải thích các kiểu assertion. Phân biệt pass theo giá cố định và fail do sai công thức phần trăm hoặc điều kiện ngưỡng. |
| 4:20–5:40 | Mở báo cáo, mục metadata và screenshot ca fail; mở báo cáo của các trình duyệt còn lại. | Chỉ vào `Run by: 23120202`, thời gian ISO, kết quả pass/fail và cách từ ảnh đối chiếu lại yêu cầu. |

Từ thư mục HW04 trên máy hiện tại:

```bash
whoami
hostname
HW04_WEBKIT_EXECUTABLE="$PWD/.sut/webkit/pw_run.sh" HW04_OUTPUT=.sut/demo npm test -- FR-09
npx playwright show-report .sut/demo/fr-09-chromium
```

`npm test` có thể trả mã 1 khi báo cáo chứa assertion phát hiện lỗi EShop. Trình bày kết quả thực tế quan sát được trong video. Bạn có thể mở trực tiếp từng report trong `.sut/demo/fr-09-*/index.html`. Để xem giờ ISO, thêm `#?show-metadata-other` vào cuối URL báo cáo rồi bấm **Metadata**. Nếu mở file trực tiếp mà ảnh không hiện, dùng lệnh `show-report` ở trên. Video tải lên YouTube ở chế độ Unlisted.
