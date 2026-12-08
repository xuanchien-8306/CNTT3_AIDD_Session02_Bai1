# Nhật ký giữ - sửa - loại bỏ: commit "Lần 2: thêm hạn công việc" (`04cbfe3`, dự án `todo-vibe`)

Mức AI: AI-0 (theo biểu mẫu tài liệu hướng dẫn phản biện).

- Họ tên: Tạ Xuân Chiến
- Lớp: K24CNTT3
- Đối tượng phản biện: Commit `04cbfe3bd42c5190919d39e3dd2823d28aaa4235` (`04cbfe3`) – `"Lần 2: thêm hạn công việc"` trong `Bai thuc hanh/todo-vibe`
- Test trước khi sửa (`node ../starter/kiem_thu/chay.js 3` trong `Bai thuc hanh/todo-vibe`): `# tests 25`, `# pass 25`, `# fail 0` (trong đó Lần 2: 7/7 test `2.1`–`2.7` đạt)
- Test sau khi sửa (không sửa mã nguồn theo giới hạn phạm vi): `# tests 25`, `# pass 25`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.
*(Lưu ý: Các dòng ghi `Sửa` và `Loại bỏ` dưới đây là nhận xét và đề xuất xử lý qua phản biện; mã nguồn `todo.js` và lịch sử Git được giữ nguyên không chỉnh sửa.)*

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 43–66 (`parseDueDate`) | Giữ | Kiểm tra chặt định dạng `YYYY-MM-DD` và tính có thật của ngày dương lịch (kể cả năm nhuận) bằng `Date.UTC` và đối chiếu ngược `getUTCFullYear/Month/Date`, tránh lỗi lệch múi giờ và không dùng gói npm ngoài | `git show 04cbfe3 -- todo.js` (dòng 43–66); `node ../starter/kiem_thu/chay.js 3` đạt `ok 15 - 2.3`, `ok 16 - 2.4`, `ok 17 - 2.5`; `node todo.js add "Test" --due 2026-02-30` → `Lỗi: Ngày hạn không hợp lệ (định dạng YYYY-MM-DD).` (mã thoát `1`) |
| `todo.js` dòng 72–86 (xử lý `--due` trong `handleAdd`) | Giữ | Cho phép đặt `--due` trước hoặc sau tên việc; chặn trùng `--due`, thiếu ngày sau `--due` và ngày sai định dạng trước khi đọc/ghi `todos.json` nên không làm hỏng dữ liệu | `git show 04cbfe3 -- todo.js` (dòng 72–86); `node ../starter/kiem_thu/chay.js 3` đạt `ok 18 - 2.6`; `node todo.js add "Test" --due` → `Lỗi: Thiếu ngày sau --due (định dạng YYYY-MM-DD).` (mã thoát `1`) |
| `todo.js` dòng 101–105 & 119–120 (lưu `item.due` và `handleList`) | Giữ | Chỉ thêm trường `due` khi có hạn; `list` giữ nguyên mẫu `#<số> [ ] <tên>` của `HOP_DONG.md` khi không có hạn và nối ` (hạn YYYY-MM-DD)` khi có hạn; `done` và `rename` vẫn giữ nguyên hạn | `git show 04cbfe3 -- todo.js` (dòng 101–105, 119–120); `node ../starter/kiem_thu/chay.js 3` đạt `ok 13 - 2.1`, `ok 14 - 2.2`, `ok 19 - 2.7` |
| `todo.js` dòng 87–91 (nhánh `else if (name === null)` trong `handleAdd`) | Sửa | Trường hợp biên: nếu người dùng gõ nhầm cờ như `--du 2026-12-10 "Test"` hoặc `--due=2026-12-10`, nhánh này gán nhầm chuỗi bắt đầu bằng `--` vào `name`, dẫn tới báo lỗi sai nguyên nhân ở tham số sau hoặc tạo nhầm việc tên `--due=2026-12-10`; cần chặn cờ lạ bắt đầu bằng `--` trước khi gán `name` | `git show 04cbfe3 -- todo.js` (dòng 87–91); `node todo.js add --du 2026-12-10 "Test"` → `Lỗi: Tham số không hợp lệ "2026-12-10".` (mã thoát `1`) |
| `todo.js` dòng 94–107 (lưu `name` chưa `trim()` trong `handleAdd`) | Sửa | Đã chặn tên toàn khoảng trắng bằng `name.trim() === ''`, nhưng chưa chuẩn hóa `name = name.trim()` trước khi lưu như `parseDueDate` (`raw.trim()`) và `parseId` (`raw.trim()`), nên tên có khoảng trắng thừa hai đầu vẫn bị lưu nguyên | `git show 04cbfe3 -- todo.js` (dòng 36, 47, 94–107) |
| `todo.js` dòng 174 tại `04cbfe3` (dòng 195 ở `HEAD`, nhánh `default` trong `main`) | Sửa | Câu hướng dẫn khi nhập sai lệnh chưa liệt kê tùy chọn `[--due YYYY-MM-DD]` của lệnh `add`, làm người dùng không thấy cú pháp đặt hạn từ thông báo lỗi CLI | `git show 04cbfe3 -- todo.js` (dòng 174); `node todo.js unknown` → `Lỗi: Lệnh không hợp lệ. Dùng: node todo.js <add|list|done|rename|delete> [tham số]` (mã thoát `1`) |
| `NHAT_KY.md` trong commit `04cbfe3` (dòng 1–29) | Loại bỏ | Thay đổi ngoài phạm vi kỹ thuật của commit `"Lần 2: thêm hạn công việc"`: xóa mất dòng hướng dẫn chuẩn dưới `## 1. Nhật ký` và vẫn để trống (`...`) dòng Lần 2 ngay trong commit Lần 2 (đến commit `d6aad39` mới điền lại) | `git show 04cbfe3 --stat` (`NHAT_KY.md \| 17 ++++++++---------`); `git show 04cbfe3 -- NHAT_KY.md` (xóa dòng `Cột "Bằng chứng"...` và giữ `\| 2 \| ... \| ... \| ... \|`) |

## Tóm tắt phân tích commit `04cbfe3`

- **Mục đích và đối chiếu `HOP_DONG.md`:** Thực hiện yêu cầu Lần 2 (`add "<tên>" --due 2026-12-10` và `list` in `(hạn YYYY-MM-DD)` ở cuối dòng), tuân thủ `HOP_DONG.md` (Node thuần không gói ngoài, tệp gốc `todo.js`, lưu `todos.json` cạnh `todo.js`, mã thoát `1` và bảo toàn dữ liệu khi lỗi).
- **Phạm vi thay đổi (`git show --stat 04cbfe3`):** `2 files changed, 66 insertions(+), 12 deletions(-)` gồm `todo.js` (`+61/-3`) và `NHAT_KY.md` (`+8/-9`). Chức năng cũ (`add` không hạn, `list`, `done`, `rename`) không bị ảnh hưởng.
- **Kết luận:** Mã nguồn trong commit `04cbfe3` đạt chất lượng chức năng tốt và vượt qua toàn bộ kiểm thử chính thức (`7/7` test Lần 2, `25/25` test toàn bộ ở `HEAD`). Chỉ còn các điểm nhỏ cần lưu ý ở xử lý cờ gõ nhầm (`--du`, `--due=...`), chuẩn hóa `trim()` tên việc, cập nhật chuỗi hướng dẫn `default` và tách bạch cập nhật `NHAT_KY.md` theo đúng commit.
