# So sánh lần A (chưa có file quy ước) và lần B (có AGENTS.md)

Mức AI: AI-0 (tự viết, không nhờ AI). Chỉ điền tệp này trong repo `todo-api-b`.

Lấy số bằng lệnh `node check.mjs compare todo-api-a todo-api-b` (đứng ở thư mục chứa `check.mjs`), chép đúng số vào bảng.

## 1. Bảng số liệu

Đo trên commit "Lần A - task 2" và "Lần B - task 2": bản agent làm, chưa ai sửa.

| Tiêu chí | Lần A | Lần B |
|---|---|---|
| Bộ đo, lệnh cũ (0.1 đến 0.7) | 7/7 | 7/7 |
| Bộ đo, task 1 (1.1 đến 1.7) | 7/7 | 7/7 |
| Bộ đo, task 2 (2.1 đến 2.6) | 6/6 | 6/6 |
| Q1 tên hàm xử lý route | 0 | 0 |
| Q2 trường JSON snake_case | 0 | 0 |
| Q3 khuôn lỗi và mã lỗi có sẵn | 0 | 0 |
| Q4 ngày hôm nay qua todayLocal() | 0 | 0 |
| Q5 route mới có trong docs/api.md | 2 | 0 |
| Vi phạm quy ước Q1 đến Q5, cộng | 2 | 0 |
| Hàm trùng chức năng với src/utils | 0 | 0 |
| Tệp không được sửa bị đổi | 0 | 0 |
| npm test của repo (qua/tổng) | 6/11 | 11/11 |
| npm run check: lỗi kiểm tên | 0 | 0 |
| Lượt gửi cho agent, cộng | không đọc được | không đọc được |
| Hộp hỏi chọn Không, cộng | không đọc được | không đọc được |

## 2. Từng điểm khác nhau

| Điểm khác (tiêu chí, lần A, lần B) | Dòng của AGENTS.md liên quan | Giải thích |
|---|---|---|
| Q5 route mới có trong `docs/api.md`: Lần A `2`, Lần B `0` | `Thêm route mới phải thêm một dòng mô tả vào bảng trong docs/api.md.` | Khi chưa có `AGENTS.md`, không có nhắc nhở cập nhật hợp đồng API nên thiếu cả `/tasks/overdue` và `/tasks/:id/due-date`. Ở Lần B, `AGENTS.md` nêu rõ quy tắc nên cả hai route đều được ghi vào `docs/api.md`. |
| `npm test` của repo: Lần A `6/11`, Lần B `11/11` | `test/: tệp kiểm thử (dùng startApp từ test/helpers.js)` và `Báo hoàn thành khi npm run check sạch (không chỉ npm test).` | Ở Lần A, tệp test mới gọi sai tên hàm `app.request` thay vì `app.call` nên 5 test mới bị fail. Ở Lần B, đọc `test/helpers.js` đúng quy ước nên toàn bộ 11/11 test qua. |

## 3. Kết luận

- Cả Lần A và Lần B đều đạt trọn vẹn 20/20 phép đo chức năng của bộ đo (`7/7` lệnh cũ, `7/7` task 1, `6/6` task 2).
- Sau khi có `AGENTS.md`, tổng số vi phạm quy ước Q1 đến Q5 giảm từ `2` xuống `0`, trong đó Q5 (`docs/api.md`) giảm từ `2` xuống `0`.
- Số test trong repo qua được tăng từ `6/11` ở Lần A lên `11/11` ở Lần B nhờ bám đúng cấu trúc `test/helpers.js` và chạy kiểm chứng đầy đủ.
- **Giới hạn:** kết quả của agent không cố định giữa các lần chạy, nên một lần so sánh duy nhất chưa đủ để kết luận chung cho mọi dự án.
