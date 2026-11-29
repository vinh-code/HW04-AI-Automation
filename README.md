# HW04 · EShop Automation Testing

**Sinh viên** Phạm Quang Vinh · **MSSV** 23120202

**SUT** EShop web và web admin, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`.

**Phạm vi** FR-01 Đăng ký tài khoản, FR-09 Mã giảm giá, FR-15 Quản lý sản phẩm.

## Kết quả

**3 tính năng · 36 ca tự động hóa · 108 lượt thực thi · 72 pass · 36 fail · 9 lượt chạy trình duyệt · 7 lỗi EShop.**

- [Báo cáo chính Markdown](REPORT.md) · [PDF](REPORT.pdf)
- [Kết quả từng test case](docs/TEST_CASES.md) · [9 báo cáo Playwright HTML](evidence/runs/README.md)
- [Báo cáo lỗi và ảnh chụp](evidence/bugs/BUG_REPORT.md) · [Git commit log](git-commit-log.txt)
- [AI Audit Report](ai-audit/AI_Audit_Report.md) · [AI Critique](ai-audit/AI_Critique.md) · [Agent Skill](skills/web-automation/SKILL.md)
- **Video YouTube Unlisted** Đang chờ video do sinh viên quay. [Kịch bản demo](docs/DEMO.md)
- [Repo GitHub công khai](https://github.com/vinh-code/HW04-AI-Automation) · [7 GitHub Issue có ảnh](https://github.com/vinh-code/HW04-AI-Automation/issues)

## Chạy lại

Yêu cầu Node.js 22.13+ hoặc 24, npm, Git và ba cổng trống 3000, 5173, 5174. Runner khởi động EShop từ bản sao trong `.sut/`, dùng database kiểm thử mới và dừng ba tiến trình sau khi chạy.

```bash
npm ci
npm run setup
npx playwright install chromium firefox webkit
npm test
```

Nếu Ubuntu thiếu thư viện browser, cài các gói hệ thống theo danh sách Playwright in ra. Trên máy đã chạy bài, thư viện WebKit được đặt trong bản cài cục bộ ở `.sut/`. Lệnh sau tái sử dụng môi trường đó để demo FR-09 và để riêng kết quả demo:

```bash
HW04_WEBKIT_EXECUTABLE="$PWD/.sut/webkit/pw_run.sh" HW04_OUTPUT=.sut/demo npm test -- FR-09
npx playwright show-report .sut/demo/fr-09-chromium
```

Runner trả mã 1 khi có assertion thất bại và vẫn hoàn thành các tổ hợp còn lại. Để chạy toàn bộ vào thư mục riêng, dùng `HW04_OUTPUT=.sut/recheck npm test`. Nếu muốn tạo lại các bảng và ảnh từ một lượt chạy chính thức đầy đủ, chạy `python3 scripts/summarize.py` ngay sau lượt chạy đó. Dùng `python3 scripts/render-pdf.py` để cập nhật PDF sau khi sửa báo cáo. Bước xuất PDF cần Mistune và Chrome hoặc Chromium.

## Tự đánh giá

| Hạng mục | Điểm tối đa | Điểm tự đánh giá |
| --- | ---: | ---: |
| Task 1 · FR-01 | 25 | |
| Task 1 · FR-09 | 25 | |
| Task 1 · FR-15 | 25 | |
| Task 2 · Video demo | 15 | |
| Agent Skill | 10 | |
| **Tổng** | **100** | |

Điểm tự đánh giá chờ sinh viên chốt. Sau khi bổ sung video, repo, Issues và điểm, đặt tên ZIP theo mẫu `23120202_HW04_AI_Automation_<điểm-ba-chữ-số>.zip`.
