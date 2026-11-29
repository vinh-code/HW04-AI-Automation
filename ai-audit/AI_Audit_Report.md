# AI Audit Report — HW04

**MSSV** 23120202

**Tuyên bố** “I use AI tools for the following tasks.”

| Công cụ | Mục đích |
|---|---|
| ChatGPT/Codex | Đọc đề, đối chiếu HW02 với đặc tả, đề xuất test case, sinh và sửa script, chạy test, soạn tài liệu nháp |
| Playwright Test và Playwright HTML reporter | Chạy thật trên Chromium, Firefox, WebKit; xuất báo cáo, ảnh test fail |
| Playwright CLI | Quan sát giao diện đăng ký và kiểm tra cấu trúc phần tử |
| Git, Node.js, npm, SQLite, Python, Chrome | Theo dõi phiên bản, dựng môi trường test, chuẩn bị dữ liệu và xuất tài liệu |

Dưới đây là prompt đã gửi và nội dung AI hiển thị trong phiên làm HW04. Đường dẫn tuyệt đối trên máy được lược khỏi câu trả lời. Nhật ký dùng giờ Việt Nam (UTC+07:00). Các file test và diff theo từng bước lưu trong Git. Tài liệu do AI soạn còn cần sinh viên đối chiếu và xác nhận.


## Tương tác 1

**Công cụ** ChatGPT/Codex · **Prompt gửi lúc** 2026-11-29T12:44:10+07:00

> hãy đọc đề và giải thích đề giúp tôi


### Đầu ra lúc 2026-11-29T12:44:17+07:00

Mình sẽ tìm đề bài trong thư mục HW04, rồi giải thích từng yêu cầu và những gì bạn cần nộp.


### Đầu ra lúc 2026-11-29T12:45:05+07:00

HW04 yêu cầu bạn **tự động hóa tối thiểu 36 test case trên giao diện web của EShop**, chạy trên **3 trình duyệt**, rồi nộp báo cáo chạy thật, video demo và tài liệu ghi lại cách bạn dùng AI. Đây là bài cá nhân. Hạn nộp xem trên Moodle. [Đề HW04]

## 1. Bạn phải kiểm thử tính năng nào?

Mình đã đối chiếu báo cáo HW02 của bạn. HW04 yêu cầu giữ lại ba tính năng web đã chọn, mỗi Pool một tính năng. [Báo cáo HW02]

| Pool | Tính năng của bạn | Ví dụ thao tác cần tự động hóa |
|---|---|---|
| A | **FR-01 – Đăng ký tài khoản** | Điền form đăng ký, gửi form, kiểm tra thông báo hoặc màn hình sau khi gửi |
| B | **FR-09 – Mã giảm giá** | Nhập mã khi thanh toán, kiểm tra số tiền giảm, tổng tiền hoặc thông báo lỗi |
| C | **FR-15 – Quản lý sản phẩm** | Thêm, xem, sửa, xóa sản phẩm trên trang admin và kiểm tra kết quả |

FR-20 Giỏ hàng mobile nằm ngoài phạm vi HW04. Bạn có thể lấy test case từ HW02 làm đầu vào, ưu tiên các ca có thể thao tác và kiểm tra kết quả qua giao diện web.

## 2. Task 1 – Viết và chạy bộ test tự động

- **Ít nhất 12 test case cho mỗi tính năng.** Tổng cộng tối thiểu **36 test case**. Ca hợp lệ, không hợp lệ và giá trị biên đều được tính. Đề không quy định mỗi loại phải có bao nhiêu ca.
- **Viết test theo kiểu data-driven.** Ví dụ, mỗi dòng trong `coupons.csv` chứa mã giảm giá, dữ liệu đầu vào và kết quả mong đợi. Script đọc từng dòng rồi chạy cùng luồng thao tác. Dữ liệu test phải nằm trong file `.csv` hoặc `.json` riêng.
- **Dùng ít nhất 3 kiểu assertion.** Ví dụ, kiểm tra thông báo lỗi có đúng nội dung, URL có chuyển đến trang mong đợi, và hàng sản phẩm có xuất hiện trong bảng. Assertion là bước xác nhận ứng dụng thực sự cho ra kết quả mong đợi sau thao tác.
- **Chạy cả 3 tính năng trên cả 3 trình duyệt.** Nếu dùng Playwright, bạn có thể chạy Chromium, Firefox và WebKit. Cách đếm là **3 tính năng × 3 trình duyệt = 9 lượt chạy**. Mỗi lượt phải có báo cáo HTML tương ứng, hiển thị `Run by: 23120202` và thời điểm chạy theo định dạng ISO.
- **Rà soát và sửa code AI sinh ra.** Trong báo cáo, chỉ ra AI sai hoặc bỏ sót gì, vì sao, và bạn đã sửa thế nào. Ví dụ, script bấm **Áp dụng mã** rồi chỉ kiểm tra thông báo thành công, trong khi bạn bổ sung assertion kiểm tra số tiền thanh toán đã giảm đúng.
- **Ghi nhận lỗi thật.** Nếu test fail do lỗi của EShop, ghi bug trong báo cáo Markdown và tạo GitHub Issue có ảnh chụp. Nếu test fail do selector sai, dữ liệu chuẩn bị sai hoặc assertion sai, sửa bộ test. Ca nào không tự động hóa được thì ghi rõ lý do. [Đề bài, Task 1]

Ví dụ, nếu bạn chọn đúng 36 test case và mỗi ca chạy trên cả 3 trình duyệt, bạn có **36 test case khác nhau**, **108 lần thực thi test case** và **9 lượt chạy theo cặp tính năng–trình duyệt**. Đây là ba con số khác nhau khi tổng hợp kết quả trong README.

## 3. Task 2 – Quay video demo

Quay video **ít nhất 5 phút**, nói **tiếng Việt** bằng giọng của bạn và đăng YouTube ở chế độ **Unlisted**. Bạn chỉ cần chọn **một script** để trình diễn từ đầu đến cuối. Video phải cho thấy script chạy trên nhiều trình duyệt, mở báo cáo HTML được tạo ra và giải thích ít nhất **một chỗ bạn đã sửa trong code AI sinh**. Để xác nhận tác giả, dùng face-cam hoặc mở terminal chạy cả `whoami` và `hostname`. [Đề bài, Task 2]

## 4. Phần AI và cách tính điểm

- **AI Audit Report** là nhật ký sử dụng AI. Với mỗi tương tác, ghi tên công cụ, ngày giờ, prompt và đầu ra. Đề yêu cầu hướng dẫn AI theo từng bước, chẳng hạn xác định ca kiểm thử, chọn dữ liệu và kết quả mong đợi, viết script, rồi rà soát dựa trên lần chạy thật.
- **AI Critique** là một đoạn **200–300 từ** phân tích AI đã sai hoặc thiếu chỗ nào, vì sao và bạn rút ra nguyên tắc gì khi làm việc với AI.
- **Agent Skill** là phần được khuyến khích và có **10 điểm**. Nếu làm, bạn nộp skill tái sử dụng cùng link video cho thấy skill đã được dùng từ đầu đến cuối trên một tính năng hoàn chỉnh.

Điểm chia thành **25 điểm cho mỗi tính năng web**, **15 điểm cho video demo** và **10 điểm cho Agent Skill**. [Đề bài, phần AI và bảng điểm]

## 5. Bạn cần nộp gì?

Tạo **repo GitHub công khai** có script, dữ liệu test, báo cáo HTML và **ít nhất 8 commit có thay đổi file test** như `.spec.ts` hoặc `.spec.js`. Commit chỉ sửa README, PDF hoặc tài liệu không được tính vào 8 commit.

Nộp ZIP lên Moodle theo mẫu `23120202_HW04_AI_Automation_<điểm tự chấm>.zip`. Điểm tự chấm có 3 chữ số, từ `000` đến `100`. Trong ZIP cần có:

- Báo cáo chính ở dạng **Markdown và PDF**, gồm kết quả chạy và phần rà soát code AI.
- Báo cáo HTML đa trình duyệt và link repo GitHub công khai.
- Link video YouTube Unlisted.
- AI Audit Report và AI Critique, cả **Markdown và PDF**.
- Git commit log dạng văn bản.
- Bug report và ảnh chụp trên GitHub Issues nếu phát hiện bug.
- `README.md` có bảng tự chấm, số tính năng, số ca đã tự động hóa, số ca đã chạy, pass, fail, số lượt chạy theo trình duyệt, số bug và link demo.

Đề ghi rõ **thiếu tài liệu bắt buộc sẽ bị 0 điểm** và không cho nộp muộn. Ngoài ra, 30% sinh viên có thể được chọn ngẫu nhiên để vấn đáp 5–7 phút. [Đề bài, quy định nộp và chấm]

## Tương tác 2

**Công cụ** ChatGPT/Codex · **Prompt gửi lúc** 2026-11-29T12:47:44+07:00

> h có thể làm liền được không bạn còn phần nào hỏi tôi không


### Đầu ra lúc 2026-11-29T12:47:49+07:00

Mình sẽ kiểm tra lại mã nguồn EShop và bộ test case HW02 để xem có thể bắt đầu ngay với những gì đang có.


### Đầu ra lúc 2026-11-29T12:48:03+07:00

**Làm được ngay. Mình chưa cần hỏi bạn thêm gì để bắt đầu phần kỹ thuật.** Mình đã xác nhận có mã nguồn EShop, bộ test case HW02 và Node.js trên máy. Mình sẽ dùng Playwright với **FR-01 Đăng ký tài khoản**, **FR-09 Mã giảm giá** và **FR-15 Quản lý sản phẩm**.

Có thể làm ngay phần chọn ca kiểm thử, viết script, chạy trên Chromium, Firefox và WebKit, tạo báo cáo HTML từ kết quả chạy thật, rồi chuẩn bị báo cáo và tài liệu AI. Mình sẽ dùng **23120202** trong báo cáo chạy.

Đến bước hoàn tất bài nộp mới cần bạn:

- **Thu giọng cho video demo.** Mình có thể chuẩn bị lời thoại và lệnh demo. Bạn cần tự thuyết minh bằng tiếng Việt và dùng face-cam hoặc chạy `whoami` và `hostname` khi quay.
- **Chốt điểm tự chấm** sau khi xem kết quả thực tế để điền README và đặt tên ZIP.
- **Xác nhận trước khi đăng repo công khai.** Phần code, báo cáo và lịch sử commit có thể chuẩn bị trên máy trước.

## Tương tác 3

**Công cụ** ChatGPT/Codex · **Prompt gửi lúc** 2026-11-29T12:48:34+07:00

> ok bắt đầu làm giúp tôi


### Đầu ra lúc 2026-11-29T12:48:36+07:00

Mình bắt đầu với ba tính năng đã chọn từ HW02. Trước tiên mình sẽ đối chiếu test case với giao diện EShop, rồi dựng Playwright và chạy trên ba trình duyệt để lấy kết quả thật. Mình dùng skill Playwright để kiểm tra các luồng trong trình duyệt.


### Đầu ra lúc 2026-11-29T12:48:58+07:00

Bản EShop trong HW02 có dữ liệu đã thay đổi, nên mình sẽ chạy test trên một bản sao riêng để giữ nguyên bài cũ. Mình cũng sẽ dùng skill-creator để soạn Agent Skill mà đề chấm 10 điểm.


### Đầu ra lúc 2026-11-29T12:53:33+07:00

Bộ test đã có 36 ca, tương ứng 108 lượt thực thi trên ba trình duyệt. Lần chạy thử đã phát hiện script đăng ký bị kẹt vì nhãn hiển thị chưa liên kết với ô nhập. Mình đã sửa cách tìm phần tử và sẽ chạy lại để phân biệt lỗi script với lỗi thật của EShop.

### Đầu ra lúc 2026-11-29T12:56:27+07:00

Lượt chạy thử đã xác nhận form đăng ký từ chối mật khẩu hợp lệ trên cả ba trình duyệt. Mình cũng thấy một số ca coupon trên Firefox bị đưa về trang đăng nhập trước khi áp mã. Mình đã sửa bước chuẩn bị giỏ hàng và sẽ chạy lại để xác nhận kết quả coupon.

### Đầu ra lúc 2026-11-29T13:01:44+07:00

FR-09 đã chạy ổn định trên cả ba trình duyệt sau khi sửa bước chuẩn bị giỏ. Hai ca vẫn fail ở đúng chỗ cần kiểm tra: số tiền giảm theo phần trăm và điều kiện đơn hàng bằng ngưỡng tối thiểu. Mình đang đối chiếu loạt cuối của FR-15 với ảnh chụp để chốt báo cáo lỗi.

## Đầu ra triển khai và kiểm chứng

Các bước bên dưới là những gì Codex thực hiện sau prompt bắt đầu làm bài. Bảng dựa trên mã commit và lượt chạy thật. Ba prompt ở trên là các prompt người dùng đã gửi trực tiếp trong phiên.

| Giai đoạn | Đầu ra có thể đối chiếu |
| --- | --- |
| Chọn 12 ca mỗi tính năng từ phạm vi HW02 và cụ thể hóa kết quả mong đợi | Bộ dữ liệu `data/fr-01.json`, `data/fr-09.json`, `data/fr-15.json` và bảng `docs/TEST_CASES.md`. |
| Sinh ba script | Commit `f5af3c2`, `d2a004b`, `bfd5247`, `e0ed8cf`, `4a44d3a`, `dde2b63`. |
| Smoke REG-01 trên Chromium | Assertion chưa được thực thi. Locator `getByLabel('Họ Tên')` dừng sau 5 giây. Playwright CLI thấy textbox không có tên truy cập. |
| Rà soát và thử lại | `43a2207` sửa locator đăng ký; `274c285` xử lý bước chuẩn bị giỏ và tên thử riêng; `eff6ffe` dùng thẻ sản phẩm trên danh sách để giữ phiên; `f00a9e0` kiểm tra giá trị tiền chính xác và đưa hàng lỗi vào khung ảnh. |
| Thực thi chính thức | 9 tổ hợp tính năng–trình duyệt, 108 lượt thực thi, 72 pass, 36 fail, 7 lỗi EShop. Nguồn `evidence/runs/manifest.json` và 9 HTML report. |
| Kiểm tra hiện vật | Mở 9 report bằng Chromium, xác nhận `Run by: 23120202`, thời điểm ISO, tên trình duyệt và số pass/fail. |

## Tương tác 4

**Công cụ** ChatGPT/Codex và GitHub CLI · **Prompt gửi lúc** 2026-11-29T13:04:03+07:00

> ok đăng lên repo giúp tôi lun đi

**Đầu ra** Đã tạo [repo GitHub công khai](https://github.com/vinh-code/HW04-AI-Automation), đẩy nhánh `main` và đăng [7 GitHub Issue](https://github.com/vinh-code/HW04-AI-Automation/issues) có ảnh bằng chứng từ lượt chạy chính thức.
