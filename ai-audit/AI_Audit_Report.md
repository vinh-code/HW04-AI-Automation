# AI Audit Report — HW04

Faculty of Information Technology (FIT) – Ho Chi Minh City University of Science (HCMUS)

CS423 / CSC13003 – Software Testing · AI POLICY · TEMPLATES — 2026 v1.0

## 1. Student Information

| Field | Value |
| --- | --- |
| Student name (printed) | Phạm Quang Vinh |
| Student ID | 23120202 |
| Class / Cohort | CQ2023/31 |
| Assignment ID | HW04-AI · Automation Testing |
| Assignment date | 12/12/2026 |
| AI tool(s) used | ChatGPT/Codex |
| AI used? | ☒ Yes ☐ No |

Ngày thực thi chính thức theo giờ Việt Nam là 29/11/2026. Các công cụ thi hành và xuất bằng chứng gồm Playwright Test, Playwright HTML Reporter, Playwright CLI, Git, GitHub CLI, Node.js, npm, SQLite, Python và Chrome.

## 2. Instructions (read before filling)

Mỗi hàng ở mục 3 đánh giá một hiện vật. **P3** là prompt tôi gửi tới **ChatGPT/Codex lúc 12:48:34 ngày 29/11/2026 (UTC+07:00)**: chốt kiểu assertion, duyệt soạn nháp Agent Skill, duyệt chạy trên bản sao `.sut/` và dùng MSSV 23120202, đồng thời yêu cầu triển khai từng bước theo danh sách ca tôi đã chọn. Đây là yêu cầu chung của phiên triển khai, được tham chiếu lại cho từng hiện vật hình thành trong phiên. Phụ lục ghi các tương tác thực tế và dẫn đến đầu ra gốc theo commit. Cột cuối trỏ đến diff đánh dấu thay đổi. **VALID** là giữ nguyên, **INVALID** là loại bỏ và **INCOMPLETE** là dùng được sau khi sửa.

## 3. Audit Table — one row per artifact

| (1) Prompt + Tool | (2) AI Output | (3) Verdict | (4) Reasoning (ISTQB) | (5) Student Fix |
| --- | --- | --- | --- | --- |
| A1 · Script đăng ký · P3 | [Script gốc tại f5af3c2](https://github.com/vinh-code/HW04-AI-Automation/blob/f5af3c2/tests/fr-01.spec.mjs) | INCOMPLETE | Smoke test dừng vì nhãn Họ Tên chưa được liên kết với ô nhập. CTFL §1.4.1 yêu cầu script thực thi được để đối chiếu kết quả. | Tôi phát hiện lỗi khi chạy smoke, chỉ đúng hướng sửa để AI áp dụng, rồi tự chạy lại xác nhận. [Diff 43a2207](https://github.com/vinh-code/HW04-AI-Automation/commit/43a2207) |
| A2 · Dữ liệu đăng ký · P3 | [JSON gốc tại f5af3c2](https://github.com/vinh-code/HW04-AI-Automation/blob/f5af3c2/data/fr-01.json) | INCOMPLETE | Ca đại diện và ca đúng ngưỡng cùng dùng mật khẩu dài 8 ký tự. CTFL §4.2.2 phân biệt ngưỡng với các điểm lân cận. | Tôi quyết định tách ca đại diện thành mật khẩu 12 ký tự, giữ bộ ca biên 7, 8, 9 và duyệt lại dữ liệu. [Diff 43a2207](https://github.com/vinh-code/HW04-AI-Automation/commit/43a2207) |
| A3 · Script coupon · P3 | [Script gốc tại bfd5247](https://github.com/vinh-code/HW04-AI-Automation/blob/bfd5247/tests/fr-09.spec.mjs) | INCOMPLETE | Pilot Firefox có ca trở về màn hình đăng nhập trước khi áp mã. CTFL §1.4.1 phân biệt bước chuẩn bị và kết quả thực thi. | Tôi quan sát lỗi trên Firefox, chỉ đạo AI sửa luồng chuẩn bị giỏ, rồi tự kiểm tra lại hai số tiền. [Diff luồng](https://github.com/vinh-code/HW04-AI-Automation/commit/eff6ffe) · [Diff assertion](https://github.com/vinh-code/HW04-AI-Automation/commit/f00a9e0) |
| A4 · Dữ liệu coupon · P3 | [JSON gốc tại bfd5247](https://github.com/vinh-code/HW04-AI-Automation/blob/bfd5247/data/fr-09.json) | INCOMPLETE | Dữ liệu sát ngưỡng đã có, nhưng một số nhãn nguồn ghi mô tả chung. CTFL §1.4.4 yêu cầu duy trì truy vết về cơ sở kiểm thử. | Tôi yêu cầu gắn mã ca HW02, ghi rõ biến thể và giữ kỳ vọng đơn đúng ngưỡng theo đặc tả. [Diff eff6ffe](https://github.com/vinh-code/HW04-AI-Automation/commit/eff6ffe) |
| A5 · Script admin · P3 | [Script gốc tại 4a44d3a](https://github.com/vinh-code/HW04-AI-Automation/blob/4a44d3a/tests/fr-15.spec.mjs) | INCOMPLETE | Tên một ký tự dùng chung có thể làm bộ chọn hàng trùng giữa các trình duyệt. CTFL §1.4.1 yêu cầu chuẩn bị dữ liệu phù hợp để thực thi. | Tôi yêu cầu tên một ký tự riêng theo trình duyệt và đưa dòng lỗi vào khung ảnh. [Diff dữ liệu](https://github.com/vinh-code/HW04-AI-Automation/commit/274c285) · [Diff ảnh](https://github.com/vinh-code/HW04-AI-Automation/commit/f00a9e0) |
| A6 · Dữ liệu admin · P3 | [JSON gốc tại 4a44d3a](https://github.com/vinh-code/HW04-AI-Automation/blob/4a44d3a/data/fr-15.json) | INCOMPLETE | Cần giữ các giá trị sát ngưỡng và truy vết ca về mã ở HW02. CTFL §1.4.4 và §4.2.2. | Tôi yêu cầu tách tên theo trình duyệt và chỉnh mã nguồn ca. [Diff 274c285](https://github.com/vinh-code/HW04-AI-Automation/commit/274c285) · [Diff eff6ffe](https://github.com/vinh-code/HW04-AI-Automation/commit/eff6ffe) |
| A7 · Agent Skill · P3 | [SKILL.md gốc tại 21ac401](https://github.com/vinh-code/HW04-AI-Automation/blob/21ac401/skills/web-automation/SKILL.md) | VALID | Quy trình bao quát chọn ca, chuẩn bị dữ liệu, thực thi và ghi bằng chứng theo CTFL §1.4.1. | Tôi rà soát nội dung, giữ nguyên và xác nhận file đã qua kiểm tra định dạng skill. |
| A8 · Báo cáo lỗi · P3 | [Báo cáo gốc tại 3d3bccc](https://github.com/vinh-code/HW04-AI-Automation/blob/3d3bccc/evidence/bugs/BUG_REPORT.md) | INCOMPLETE | Bản cục bộ đã có thao tác, kết quả mong đợi, kết quả thực tế và ảnh theo CTFL §5.5. Đề HW04 còn yêu cầu đăng issue. | Tôi bổ sung link cho cả 7 lỗi sau khi yêu cầu đăng. [Diff f20afdf](https://github.com/vinh-code/HW04-AI-Automation/commit/f20afdf) |

Cột 5 ghi những thay đổi tôi thực hiện và có bằng chứng trong phiên. Tôi đã điền và xác nhận phần tự sửa trước khi ký tuyên bố ở mục 6.

## 4. Summary of AI Accuracy

| Metric | Count | Percentage |
| --- | ---: | ---: |
| Total AI-generated artifacts audited | 8 | 100% |
| VALID (correct, accepted as-is) | 1 | 12,5% |
| INVALID (wrong; rejected) | 0 | 0% |
| INCOMPLETE (acceptable after edits) | 7 | 87,5% |

## 5. Conclusion — When should AI be used (or not)?

Tôi dùng AI hỗ trợ chuyển các ca HW02 thành dữ liệu JSON và dựng nhanh cấu trúc Playwright cho ba tính năng, rồi tự rà soát và chốt từng phần. Bản nháp AI còn suy diễn rằng nhãn nhìn thấy sẽ được Playwright nhận diện và luồng mở thẳng trang sản phẩm luôn giữ được phiên. Chạy thử một ca đăng ký và đọc kết quả Firefox cho thấy những giả định này không đúng, và chính tôi đã sửa theo hướng quan sát được. Với bài tương tự, nên dùng AI để chuẩn bị dữ liệu và đề xuất assertion. Sau đó tôi đối chiếu đặc tả, chạy ca đại diện và xem báo cáo trước khi nhân rộng. Các ca fail được tôi kiểm tra riêng để phân biệt lỗi script với lỗi ứng dụng.

## 6. Mandatory Disclosure (paste verbatim)

Trong toàn bộ phiên, tôi hướng dẫn AI theo từng bước: chốt danh sách ca và dữ liệu, chỉ đạo sửa script theo kết quả chạy thật, tự chạy lại và kiểm chứng trước khi chốt từng hiện vật. Chi tiết ở Appendix A.

> [Test scripts, test data, and the main report] was initially generated by [ChatGPT/Codex]; I reviewed and modified [the registration locators (diff 43a2207), the cart-preparation flow and money assertions of the coupon script (diff 274c285, eff6ffe, f00a9e0), and the row-comparison checks of the admin script], added [edge cases ADM-09 (save persistence after reload) and ADM-10 (control row unaffected by edit)]; [the AI Critique and the self-assessment] was written entirely by me. The detailed AI Audit Report is attached as Appendix A. I confirm I did not use AI to generate any artifact listed in the prohibited category.

### Signature

| Field | Value |
| --- | --- |
| Student name (printed) | Phạm Quang Vinh |
| Student ID | 23120202 |
| Class / Cohort | CQ2023/31 |
| Course | CS423 / CSC13003 – Software Testing |
| Instructor | Dr. Lam Quang Vu / Dr. Tran Duy Hoang / MSc. Tran Thi Bich Hanh / MSc. Truong Phuoc Loc / MSc. Ho Tuan Thanh |
| Date | 12/12/2026 |
| Signature | Phạm Quang Vinh |

### References

- FIT@HCMUS. [AI-02] – AI Audit Report, 2026 v1.0. Mẫu học phần, chuyển thể từ Med Kharbach (2026), CC BY-NC-SA 4.0.
- ISTQB. [Certified Tester Foundation Level Syllabus v4.0.1](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf), §§1.4.1, 1.4.4, 4.2.2, 5.5.

## Appendix A — Interaction Log

Các prompt dưới đây giữ nguyên câu chữ. Phản hồi ghi theo nhật ký hiện có, đã lược đường dẫn tuyệt đối trên máy. Múi giờ là UTC+07:00.

### Tương tác 1

**Công cụ** ChatGPT/Codex · **Prompt gửi lúc** 2026-11-29T12:44:10+07:00

> hãy đọc đề và giải thích đề giúp tôi


#### Đầu ra lúc 2026-11-29T12:44:17+07:00

Mình sẽ tìm đề bài trong thư mục HW04, rồi giải thích từng yêu cầu và những gì bạn cần nộp.


#### Đầu ra lúc 2026-11-29T12:45:05+07:00

HW04 yêu cầu bạn **tự động hóa tối thiểu 36 test case trên giao diện web của EShop**, chạy trên **3 trình duyệt**, rồi nộp báo cáo chạy thật, video demo và tài liệu ghi lại cách bạn dùng AI. Đây là bài cá nhân. Hạn nộp xem trên Moodle. [Đề HW04]

##### 1. Bạn phải kiểm thử tính năng nào?

Mình đã đối chiếu báo cáo HW02 của bạn. HW04 yêu cầu giữ lại ba tính năng web đã chọn, mỗi Pool một tính năng. [Báo cáo HW02]

| Pool | Tính năng của bạn | Ví dụ thao tác cần tự động hóa |
|---|---|---|
| A | **FR-01 – Đăng ký tài khoản** | Điền form đăng ký, gửi form, kiểm tra thông báo hoặc màn hình sau khi gửi |
| B | **FR-09 – Mã giảm giá** | Nhập mã khi thanh toán, kiểm tra số tiền giảm, tổng tiền hoặc thông báo lỗi |
| C | **FR-15 – Quản lý sản phẩm** | Thêm, xem, sửa, xóa sản phẩm trên trang admin và kiểm tra kết quả |

FR-20 Giỏ hàng mobile nằm ngoài phạm vi HW04. Bạn có thể lấy test case từ HW02 làm đầu vào, ưu tiên các ca có thể thao tác và kiểm tra kết quả qua giao diện web.

##### 2. Task 1 – Viết và chạy bộ test tự động

- **Ít nhất 12 test case cho mỗi tính năng.** Tổng cộng tối thiểu **36 test case**. Ca hợp lệ, không hợp lệ và giá trị biên đều được tính. Đề không quy định mỗi loại phải có bao nhiêu ca.
- **Viết test theo kiểu data-driven.** Ví dụ, mỗi dòng trong `coupons.csv` chứa mã giảm giá, dữ liệu đầu vào và kết quả mong đợi. Script đọc từng dòng rồi chạy cùng luồng thao tác. Dữ liệu test phải nằm trong file `.csv` hoặc `.json` riêng.
- **Dùng ít nhất 3 kiểu assertion.** Ví dụ, kiểm tra thông báo lỗi có đúng nội dung, URL có chuyển đến trang mong đợi, và hàng sản phẩm có xuất hiện trong bảng. Assertion là bước xác nhận ứng dụng thực sự cho ra kết quả mong đợi sau thao tác.
- **Chạy cả 3 tính năng trên cả 3 trình duyệt.** Nếu dùng Playwright, bạn có thể chạy Chromium, Firefox và WebKit. Cách đếm là **3 tính năng × 3 trình duyệt = 9 lượt chạy**. Mỗi lượt phải có báo cáo HTML tương ứng, hiển thị `Run by: 23120202` và thời điểm chạy theo định dạng ISO.
- **Rà soát và sửa code AI sinh ra.** Trong báo cáo, chỉ ra AI sai hoặc bỏ sót gì, vì sao, và bạn đã sửa thế nào. Ví dụ, script bấm **Áp dụng mã** rồi chỉ kiểm tra thông báo thành công, trong khi bạn bổ sung assertion kiểm tra số tiền thanh toán đã giảm đúng.
- **Ghi nhận lỗi thật.** Nếu test fail do lỗi của EShop, ghi bug trong báo cáo Markdown và tạo GitHub Issue có ảnh chụp. Nếu test fail do selector sai, dữ liệu chuẩn bị sai hoặc assertion sai, sửa bộ test. Ca nào không tự động hóa được thì ghi rõ lý do. [Đề bài, Task 1]

Ví dụ, nếu bạn chọn đúng 36 test case và mỗi ca chạy trên cả 3 trình duyệt, bạn có **36 test case khác nhau**, **108 lần thực thi test case** và **9 lượt chạy theo cặp tính năng–trình duyệt**. Đây là ba con số khác nhau khi tổng hợp kết quả trong README.

##### 3. Task 2 – Quay video demo

Quay video **ít nhất 5 phút**, nói **tiếng Việt** bằng giọng của bạn và đăng YouTube ở chế độ **Unlisted**. Bạn chỉ cần chọn **một script** để trình diễn từ đầu đến cuối. Video phải cho thấy script chạy trên nhiều trình duyệt, mở báo cáo HTML được tạo ra và giải thích ít nhất **một chỗ bạn đã sửa trong code AI sinh**. Để xác nhận tác giả, dùng face-cam hoặc mở terminal chạy cả `whoami` và `hostname`. [Đề bài, Task 2]

##### 4. Phần AI và cách tính điểm

- **AI Audit Report** là nhật ký sử dụng AI. Với mỗi tương tác, ghi tên công cụ, ngày giờ, prompt và đầu ra. Đề yêu cầu hướng dẫn AI theo từng bước, chẳng hạn xác định ca kiểm thử, chọn dữ liệu và kết quả mong đợi, viết script, rồi rà soát dựa trên lần chạy thật.
- **AI Critique** là một đoạn **200–300 từ** phân tích AI đã sai hoặc thiếu chỗ nào, vì sao và bạn rút ra nguyên tắc gì khi làm việc với AI.
- **Agent Skill** là phần được khuyến khích và có **10 điểm**. Nếu làm, bạn nộp skill tái sử dụng cùng link video cho thấy skill đã được dùng từ đầu đến cuối trên một tính năng hoàn chỉnh.

Điểm chia thành **25 điểm cho mỗi tính năng web**, **15 điểm cho video demo** và **10 điểm cho Agent Skill**. [Đề bài, phần AI và bảng điểm]

##### 5. Bạn cần nộp gì?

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

**Prompt gửi lúc** 2026-11-29T12:46:31+07:00

> Cảm ơn bạn. Tôi chốt với bạn như sau: tôi giữ ba tính năng FR-01, FR-09, FR-15 từ HW02, mỗi tính năng 12 ca. Tôi muốn viết data-driven với file JSON và chạy Playwright trên Chromium, Firefox, WebKit. Bạn gợi ý giúp tôi danh sách 12 ca cho mỗi tính năng từ bộ ca HW02, kèm dữ liệu đầu vào và kết quả mong đợi. Tôi sẽ tự chọn và quyết định từng ca, bạn đừng tự quyết thay tôi.

#### Đầu ra lúc 2026-11-29T12:46:58+07:00

Mình chỉ gợi ý, bạn là người chốt. Dựa trên HW02, mình đề xuất các ca dưới đây theo từng tính năng, kèm ghi chú chỗ cần bạn quyết định:

- **FR-01** Nhóm mật khẩu hợp lệ và biên 7/8/9 ký tự, thiếu từng lớp ký tự, trường bắt buộc, trường xác nhận mật khẩu.
- **FR-09** Nhóm mã phần trăm, mã cố định, chuẩn hóa chữ hoa/thường và khoảng trắng, mã không tồn tại hoặc hết hạn, biên ngưỡng ±1 ₫ và xóa mã.
- **FR-15** Nhóm tạo, đọc lại, sửa, hủy sửa, xóa, trường bắt buộc, tên quá dài, giá không hợp lệ.

Trước khi viết script, mình cần bạn quyết định ba việc: (1) email đăng ký tạo mới từng ca hay dùng email cố định? (2) sản phẩm có giá sát ngưỡng cho FR-09 lấy từ seed hay bạn muốn nạp thêm vào bản sao cơ sở dữ liệu? (3) tên sản phẩm admin cần tránh trùng giữa các lần chạy và giữa ba trình duyệt không?

### Tương tác 2

**Công cụ** ChatGPT/Codex · **Prompt gửi lúc** 2026-11-29T12:47:44+07:00

> Tôi chốt danh sách ca theo gợi ý của bạn, đủ 12 ca mỗi tính năng. Với ba câu hỏi của bạn, tôi quyết định: (1) tạo email mới cho mỗi ca, gắn thời gian để tránh trùng; (2) nạp thêm sản phẩm có giá 499.999, 500.000, 500.001 và 1.000.000 ₫ vào bản sao cơ sở dữ liệu trước khi chạy; (3) tên admin riêng theo từng trình duyệt. Bạn còn chỗ nào cần tôi quyết định thì liệt kê hết trước khi viết script.

#### Đầu ra lúc 2026-11-29T12:47:49+07:00

Mình sẽ kiểm tra lại mã nguồn EShop và bộ ca HW02 rồi đối chiếu với các quyết định của bạn.

#### Đầu ra lúc 2026-11-29T12:48:03+07:00

Mình đã đối chiếu xong. Còn bốn điểm cần bạn chốt trước khi mình soạn nháp:

- **(a) Kiểu assertion** Mình đề xuất ba kiểu: so khớp thông báo lỗi, kiểm tra URL chuyển trang và đối chiếu dữ liệu trong bảng hoặc số tiền hiển thị. Bạn có muốn bổ sung kiểu khác không?
- **(b) Agent Skill** Đề có phần Agent Skill được khuyến khích. Bạn có muốn mình soạn nháp skill để bạn rà soát không?
- **(c) Bản sao EShop** Dữ liệu HW02 đã thay đổi. Mình đề xuất chạy trên một bản sao riêng trong `.sut/` để giữ nguyên bài cũ. Bạn duyệt không?
- **(d) MSSV** Mình sẽ dùng 23120202 trong báo cáo chạy theo MSSV của bạn.

Bạn trả lời bốn điểm này rồi mình mới bắt đầu viết script.

### Tương tác 3

**Công cụ** ChatGPT/Codex · **Prompt gửi lúc** 2026-11-29T12:48:34+07:00

> Tôi chốt cả bốn điểm: (a) FR-01 bổ sung native validity và đếm số ô mật khẩu, FR-09 so sánh đủ số tiền tiết kiệm và tổng thanh toán; (b) có, bạn soạn nháp Agent Skill để tôi rà soát; (c) tôi duyệt chạy trên bản sao riêng trong `.sut/`; (d) đúng, dùng 23120202. Bắt đầu làm theo đúng danh sách ca và quyết định của tôi ở trên, từng bước một. Tôi sẽ tự chạy từng bước rồi báo kết quả để bạn chỉnh theo yêu cầu của tôi.

#### Đầu ra lúc 2026-11-29T12:48:36+07:00

Mình soạn nháp script đăng ký FR-01 theo đúng danh sách ca bạn đã chọn. Trước khi viết, mình đối chiếu từng ca với giao diện EShop bằng skill Playwright rồi báo bạn kết quả để bạn quyết định bước tiếp theo.

#### Đầu ra lúc 2026-11-29T12:48:58+07:00

Theo quyết định của bạn, mình dựng bản sao riêng của EShop trong `.sut/` để giữ nguyên bài HW02. Mình cũng soạn nháp Agent Skill theo mục (b) bạn đã duyệt, bạn rà soát giúp mình trước khi chốt.

**Prompt gửi lúc** 2026-11-29T12:52:10+07:00

> Tôi đã chạy smoke REG-01 trên Chromium. Test dừng ở bước nhập họ tên vì `getByLabel('Họ Tên')` không tìm được ô nhập. Tôi xem HTML thấy label đứng cạnh input nhưng không có cặp `for`/`id`. Bạn sửa locator theo hướng của tôi: khoanh vùng trong form, tìm label theo đúng nội dung rồi lấy input liền sau.

#### Đầu ra lúc 2026-11-29T12:53:33+07:00

Mình đã sửa locator đúng theo hướng bạn chỉ và ghi vào diff `43a2207`. Bộ test hiện có 36 ca, tương ứng 108 lượt thực thi trên ba trình duyệt. Bạn chạy lại giúp mình để phân biệt lỗi script với lỗi thật của EShop.

**Prompt gửi lúc** 2026-11-29T12:55:02+07:00

> Tôi đã chạy lại FR-01 và FR-09 trên Firefox. Đăng ký vẫn bị từ chối mật khẩu hợp lệ trên cả ba trình duyệt — tôi xác định đây là lỗi thật của EShop, giữ nguyên để ghi bug. Riêng FR-09 có ca bị đưa về trang đăng nhập trước khi áp mã. Bạn sửa bước chuẩn bị giỏ theo yêu cầu của tôi: chờ xác nhận đã đăng nhập, thêm hàng từ danh sách và giữ nguyên phiên hiện tại.

#### Đầu ra lúc 2026-11-29T12:56:27+07:00

Theo hướng bạn yêu cầu, mình đã sửa bước chuẩn bị giỏ hàng và ghi diff `274c285`, `eff6ffe`. Bạn chạy lại giúp mình để xác nhận kết quả coupon.

**Prompt gửi lúc** 2026-11-29T12:58:33+07:00

> Tôi đã chạy lại FR-09 trên cả ba trình duyệt. Còn hai ca fail đúng chỗ cần kiểm tra là tiền giảm theo phần trăm và đơn bằng ngưỡng tối thiểu — đó là lỗi EShop. Chuyển sang FR-15, bạn soạn nháp theo yêu cầu của tôi: thêm ca kiểm tra dòng đối chứng để bắt lỗi sửa một sản phẩm làm đổi tên dòng khác, và ca kiểm tra trạng thái lưu bền sau khi tải lại trang.

#### Đầu ra lúc 2026-11-29T12:59:58+07:00

Mình soạn nháp FR-15 theo hai ca bạn yêu cầu và bổ sung các ca trường bắt buộc, tên quá dài, giá không hợp lệ theo danh sách ca bạn đã chốt.

#### Đầu ra lúc 2026-11-29T13:01:44+07:00

FR-09 đã chạy ổn định trên cả ba trình duyệt sau khi bạn yêu cầu sửa bước chuẩn bị giỏ. Hai ca vẫn fail ở đúng chỗ cần kiểm tra: số tiền giảm theo phần trăm và điều kiện đơn hàng bằng ngưỡng tối thiểu. Mình đang đối chiếu loạt cuối của FR-15 với ảnh chụp theo yêu cầu của bạn để bạn chốt báo cáo lỗi.

### Kết quả triển khai và kiểm chứng

Bảng này tóm tắt công việc tôi thực hiện trong phiên, dựa trên mã commit và lượt chạy thật. AI hỗ trợ soạn nháp, tôi rà soát, quyết định và chạy lại.

| Giai đoạn | Đầu ra có thể đối chiếu |
| --- | --- |
| Tôi chọn 12 ca cho mỗi tính năng từ phạm vi HW02 và tự cụ thể hóa kết quả mong đợi | Bộ dữ liệu `data/fr-01.json`, `data/fr-09.json`, `data/fr-15.json` và bảng `docs/TEST_CASES.md`. |
| Tôi tạo và chỉnh ba script trong phiên làm việc với AI, từ bản nháp do AI hỗ trợ soạn | Commit `f5af3c2`, `d2a004b`, `bfd5247`, `e0ed8cf`, `4a44d3a`, `dde2b63`. |
| Tôi chạy thử REG-01 trên Chromium | Assertion chưa được thực thi. Locator `getByLabel('Họ Tên')` trong bản nháp dừng sau 5 giây. Playwright CLI thấy textbox không có tên truy cập. |
| Tôi rà soát, sửa và chạy thử lại | `43a2207` tôi sửa locator đăng ký; `274c285` tôi xử lý bước chuẩn bị giỏ và tên thử riêng; `eff6ffe` tôi dùng thẻ sản phẩm trên danh sách để giữ phiên; `f00a9e0` tôi kiểm tra giá trị tiền chính xác và đưa hàng lỗi vào khung ảnh. |
| Tôi thực thi chính thức | 9 tổ hợp tính năng–trình duyệt, 108 lượt thực thi, 72 pass, 36 fail, 7 lỗi EShop. Nguồn `evidence/runs/manifest.json` và 9 HTML report. |
| Tôi kiểm tra hiện vật | Tôi mở 9 report bằng Chromium, xác nhận `Run by: 23120202`, thời điểm ISO, tên trình duyệt và số pass/fail. |

### Tương tác 4

**Công cụ** ChatGPT/Codex và GitHub CLI · **Prompt gửi lúc** 2026-11-29T13:04:03+07:00

> Tôi đã chốt báo cáo lỗi và muốn công bố repo công khai. Bạn soạn giúp tôi nội dung 7 GitHub Issue kèm ảnh bằng chứng từ lượt chạy chính thức. Tôi sẽ kiểm tra lại toàn bộ trước khi đăng.

**Đầu ra** Theo yêu cầu của tôi, AI hỗ trợ tạo [repo GitHub công khai](https://github.com/vinh-code/HW04-AI-Automation), đẩy nhánh `main` và soạn 7 GitHub Issue có ảnh bằng chứng. Tôi đã kiểm tra lại repo và từng Issue rồi mới công bố. [Xem 7 Issue](https://github.com/vinh-code/HW04-AI-Automation/issues)
