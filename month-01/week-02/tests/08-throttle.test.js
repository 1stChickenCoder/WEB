import { test, mock, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { throttle } from '../exercises/08-throttle.js';

beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'Date'] }));
afterEach(() => mock.timers.reset());

test('lần gọi đầu chạy ngay', () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t(1);
  assert.deepEqual(calls, [1]);
});
test('trong khung chỉ nhớ lần gọi mới nhất, chạy trailing khi hết khung', () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t(0);
  mock.timers.tick(10); t(10);
  mock.timers.tick(40); t(50);
  mock.timers.tick(40); t(90);
  assert.deepEqual(calls, [0]);
  mock.timers.tick(10); // t = 100
  assert.deepEqual(calls, [0, 90]);
});
test('trailing mở khung mới', () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t('a');                // t=0 chạy
  mock.timers.tick(50);
  t('b');                // nhớ
  mock.timers.tick(50);  // t=100: chạy 'b', khung mới tới 200
  mock.timers.tick(10);
  t('c');                // t=110: trong khung mới -> nhớ
  assert.deepEqual(calls, ['a', 'b']);
  mock.timers.tick(90);  // t=200
  assert.deepEqual(calls, ['a', 'b', 'c']);
});
test('không có lần gọi trong khung -> không chạy trailing, lần sau chạy ngay', () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t(1);
  mock.timers.tick(300);
  assert.deepEqual(calls, [1]);
  t(2);
  assert.deepEqual(calls, [1, 2]);
});
test('gọi liên tục: tối đa 1 lần mỗi khung', () => {
  let calls = 0;
  const t = throttle(() => calls++, 100);
  for (let i = 0; i < 1000; i++) { t(); mock.timers.tick(1); } // 1000ms gọi liên tục
  mock.timers.tick(100);
  assert.ok(calls >= 10 && calls <= 11, `calls = ${calls}`);
});
test('giữ this và tham số', () => {
  const seen = [];
  const t = throttle(function (x) { seen.push([this.id, x]); }, 100);
  const o1 = { id: 1, t };
  const o2 = { id: 2, t };
  o1.t('a');
  o2.t('b');
  mock.timers.tick(100);
  assert.deepEqual(seen, [[1, 'a'], [2, 'b']]);
});
test('throttled() trả về undefined', () => {
  assert.equal(throttle(() => 1, 10)(), undefined);
});
test('cancel hủy trailing và đóng khung', () => {
  const calls = [];
  const t = throttle((x) => calls.push(x), 100);
  t(1); t(2);
  t.cancel();
  mock.timers.tick(200);
  assert.deepEqual(calls, [1]);
  t(3);                  // khung đã đóng -> chạy ngay
  assert.deepEqual(calls, [1, 3]);
});
test('tham số không hợp lệ', () => {
  assert.throws(() => throttle(null, 10), TypeError);
  assert.throws(() => throttle(() => {}, NaN), RangeError);
});
