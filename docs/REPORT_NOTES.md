# Kết quả cần cập nhật trước khi nộp

- Repo GitHub công khai và link GitHub Issues có ảnh bằng chứng. Các ảnh mới lấy từ `evidence/bugs/`.
- Link YouTube Unlisted cho demo thực thi và Agent Skill.
- Điểm tự đánh giá trong README và tên ZIP.
- Xác nhận phần rà soát của sinh viên trong báo cáo. Khi có thêm tương tác AI, nối prompt và đầu ra thật vào AI Audit Report trước khi xuất lại PDF.

Xuất lại 3 PDF sau khi chốt nội dung bằng `python3 scripts/render-pdf.py`. Script cần Python 3, Mistune và Chrome/Chromium. Đóng gói README, báo cáo Markdown và PDF, nhật ký Git, test/data, evidence, báo cáo bug và skill. Thư mục môi trường và bản chạy thử nằm trong `.sut/`.
