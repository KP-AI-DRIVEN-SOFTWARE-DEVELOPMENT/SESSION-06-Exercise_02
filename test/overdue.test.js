const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./helpers');

test('GET /tasks/overdue trả về các việc quá hạn sắp theo hạn cũ nhất', async () => {
  const app = await startApp({
    today: '2026-12-14',
    tasks: [
      { id: 2, title: 'Chuẩn bị dữ liệu demo', assignee_id: 2, due_date: '2026-12-10', done: false },
      { id: 5, title: 'Gửi báo cáo', assignee_id: 1, due_date: '2026-12-13', done: false },
      { id: 6, title: 'Việc đã xong', assignee_id: 1, due_date: '2026-12-09', done: true },
    ],
  });
  try {
    const res = await app.call('GET', '/tasks/overdue');
    assert.equal(res.status, 200);
    assert.equal(res.body.length, 2);
    assert.equal(res.body[0].id, 2);
    assert.equal(res.body[0].days_overdue, 4);
    assert.equal(res.body[1].id, 5);
    assert.equal(res.body[1].days_overdue, 1);
  } finally {
    await app.close();
  }
});

test('GET /tasks/overdue trả về mảng rỗng khi không có việc trễ', async () => {
  const app = await startApp({
    today: '2026-12-01',
    tasks: [
      { id: 1, title: 'Việc tương lai', assignee_id: 1, due_date: '2026-12-10', done: false },
    ],
  });
  try {
    const res = await app.call('GET', '/tasks/overdue');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, []);
  } finally {
    await app.close();
  }
});
