# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng AI agent, ghi nhật ký).

- Họ tên: Tạ Xuân Chiến
- Lớp: K24CNTT3
- Bản Claude Code (`claude --version`): Không áp dụng – sử dụng Anti
- Chế độ đã dùng: Agent mode của Anti
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Agent tạo `todo.js` với các lệnh `add`, `list`, `done`. | `node ..\starter\kiem_thu\chay.js 0` → `# tests 8`, `# pass 8`, `# fail 0`. | Giữ – giữ mã nguồn sau khi kiểm tra và kiểm thử đạt 8/8. |
| 1 | Agent bổ sung lệnh `rename` trong `todo.js`, cho phép đổi tên công việc theo số thứ tự. Các chức năng Lần 0 vẫn hoạt động. Agent tự ý chỉnh sửa `NHAT_KY.md` ngoài phạm vi được giao và làm sai định dạng bảng. | `node ..\starter\kiem_thu\chay.js 1` → `# tests 12`, `# pass 12`, `# fail 0`. `git status --short` → `M NHAT_KY.md`, `M todo.js`. | Giữ – giữ phần code `todo.js` vì vượt qua 12/12 test; khôi phục và tự quản lý `NHAT_KY.md`. |
| 2 | Agent bổ sung tùy chọn `--due YYYY-MM-DD` cho lệnh `add`; lệnh `list` hiển thị hạn ở cuối dòng. Các chức năng cũ vẫn hoạt động. | `node ..\starter\kiem_thu\chay.js 2` → `# tests 19`, `# pass 19`, `# fail 0`. | Giữ – giữ code vì vượt qua toàn bộ 19/19 test. |
| 3 | Agent bổ sung lệnh `delete <số>` để xóa công việc theo số thứ tự. Các chức năng cũ vẫn hoạt động, số thứ tự không bị sử dụng lại sau khi xóa. | `node ..\starter\kiem_thu\chay.js 3` → `# tests 25`, `# pass 25`, `# fail 0`. | Giữ – giữ code vì vượt qua toàn bộ 25/25 test. |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` | 8/8 | 8/8 | 1 | 0 |
| 1 | `M NHAT_KY.md`, `M todo.js` | 12/12 | 12/12 | 1 | 0 |
| 2 | `M NHAT_KY.md`, `M todo.js` | 19/19 | 19/19 | 1 | 0 |
| 3 | `M todo.js` | 25/25 | 25/25 | 1 | 0 |
