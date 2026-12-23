const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./helpers');

test('PATCH /tasks/:id/due-date đổi hạn hợp lệ', async () => {
  const app = await startApp({
    today: '2026-12-14',
    tasks: [
      { id: 2, title: 'Chuẩn bị dữ liệu demo', assignee_id: 2, due_date: '2026-12-10', done: false },
    ],
  });
  try {
    const res = await app.call('PATCH', '/tasks/2/due-date', { due_date: '2026-12-20' });
    assert.equal(res.status, 200);
    assert.equal(res.body.due_date, '2026-12-20');
  } finally {
    await app.close();
  }
});

test('PATCH /tasks/:id/due-date từ chối ngày không có thật', async () => {
  const app = await startApp({
    today: '2026-12-14',
    tasks: [
      { id: 2, title: 'Chuẩn bị dữ liệu demo', assignee_id: 2, due_date: '2026-12-10', done: false },
    ],
  });
  try {
    const res = await app.call('PATCH', '/tasks/2/due-date', { due_date: '2026-02-30' });
    assert.equal(res.status, 400);
  } finally {
    await app.close();
  }
});

test('PATCH /tasks/:id/due-date trả 404 với việc không tồn tại', async () => {
  const app = await startApp({ today: '2026-12-14', tasks: [] });
  try {
    const res = await app.call('PATCH', '/tasks/99/due-date', { due_date: '2026-12-20' });
    assert.equal(res.status, 404);
  } finally {
    await app.close();
  }
});
