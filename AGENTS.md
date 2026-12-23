# Quy ước dự án todo-api

## Lệnh
- Chạy kiểm tra tên và bộ test: `npm run check`
- Chạy riêng bộ test: `npm test`
- Chạy thử API không sửa dữ liệu thật: `node scripts/try-call.js GET /tasks`
- Giả ngày hôm nay khi chạy thử: `node scripts/try-call.js GET /tasks --today 2026-12-14`

## Cấu trúc thư mục
- `src/server.js`: bảng route và khởi tạo HTTP server
- `src/routes/`: các hàm xử lý route theo tài nguyên (`src/routes/tasks.js`, `src/routes/members.js`, `src/routes/reports.js`)
- `src/utils/`: hàm dùng chung (`src/utils/http.js`, `src/utils/date.js`, `src/utils/input.js`)
- `src/store.js`: đọc/ghi dữ liệu việc và thành viên
- `docs/api.md`: hợp đồng API và danh sách mã lỗi
- `test/`: tệp kiểm thử (dùng `startApp` từ `test/helpers.js`)

## Quy ước code
- Trường JSON gửi đi và nhận về luôn dùng `snake_case` (như `due_date`, `assignee_id`). Biến trong JS dùng `camelCase`.
- Trả lỗi qua `sendError(res, status, code, message)` trong `src/utils/http.js` với khuôn `{ "error": { "code": "...", "message": "..." } }`. Chỉ dùng mã lỗi đã có cuối `docs/api.md`.
- Dùng lại hàm có sẵn trong `src/utils/`: `todayLocal`, `isValidDate`, `daysBetween`, `parseId`, `cleanTitle`, `sendJson`. Không gọi `new Date()` trực tiếp trong route để lấy ngày hôm nay.
- Tên hàm xử lý route theo mẫu `handle` + động từ + danh từ (ví dụ `handleListTasks`, `handleCompleteTask`).
- Tên tệp trong `src/` viết thường, nối bằng gạch ngang.
- Route tĩnh đặt trước route động `/:id` trong `src/server.js`.
- Thêm route mới phải thêm một dòng mô tả vào bảng trong `docs/api.md`.
- Báo hoàn thành khi `npm run check` sạch (không chỉ `npm test`).

## Không được làm
- Không sửa tay hay chạy thử trực tiếp lên `data/`.
- Không sửa test cũ; thêm test mới phải tạo tệp mới trong `test/`.
- Không sửa `tools/task-board/` hoặc `scripts/`.
- Không cài thêm gói npm ngoài.
- Không tự `git commit`.
