import { test, mock, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { debounce } from '../exercises/07-debounce.js';

beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'Date'] }));
afterEach(() => mock.timers.reset());

test('chỉ chạy một lần sau khi ngừng gọi đủ wait ms', () => {
  const calls = [];
  const d = debounce((x) => calls.push(x), 300);
  d('a'); d('ab'); d('abc');
  mock.timers.tick(299);
  assert.deepEqual(calls, []);
  mock.timers.tick(1);
  assert.deepEqual(calls, ['abc']);
});
test('mỗi lần gọi hẹn giờ lại từ đầu', () => {
  const calls = [];
  const d = debounce((x) => calls.push(x), 100);
  d(1);
  mock.timers.tick(80);
  d(2);
  mock.timers.tick(80);
  assert.deepEqual(calls, []);
  mock.timers.tick(20);
  assert.deepEqual(calls, [2]);
});
test('dùng this và tham số của lần gọi cuối', () => {
  let seen;
  const d = debounce(function (a, b) { seen = [this.id, a, b]; }, 50);
  const o1 = { id: 1, d };
  const o2 = { id: 2, d };
  o1.d('x', 'y');
  o2.d('z', 'w');
  mock.timers.tick(50);
  assert.deepEqual(seen, [2, 'z', 'w']);
});
test('debounced() trả về undefined', () => {
  const d = debounce(() => 42, 10);
  assert.equal(d(), undefined);
});
test('sau khi chạy, chu kỳ mới hoạt động bình thường', () => {
  const calls = [];
  const d = debounce((x) => calls.push(x), 100);
  d(1);
  mock.timers.tick(100);
  d(2);
  mock.timers.tick(100);
  assert.deepEqual(calls, [1, 2]);
});
test('cancel hủy lần chạy đang chờ', () => {
  const calls = [];
  const d = debounce((x) => calls.push(x), 100);
  d(1);
  d.cancel();
  mock.timers.tick(500);
  assert.deepEqual(calls, []);
  d(2);
  mock.timers.tick(100);
  assert.deepEqual(calls, [2]);
});
test('flush chạy ngay và trả kết quả, rồi hủy hẹn giờ', () => {
  const calls = [];
  const d = debounce((x) => { calls.push(x); return x * 10; }, 100);
  d(1); d(2);
  assert.equal(d.flush(), 20);
  assert.deepEqual(calls, [2]);
  mock.timers.tick(500);
  assert.deepEqual(calls, [2]);
});
test('flush khi không có gì chờ: không gọi fn, trả undefined', () => {
  let calls = 0;
  const d = debounce(() => { calls++; return 1; }, 100);
  assert.equal(d.flush(), undefined);
  d();
  mock.timers.tick(100);
  assert.equal(d.flush(), undefined);
  assert.equal(calls, 1);
});
test('hai hàm debounce độc lập', () => {
  const calls = [];
  const a = debounce(() => calls.push('a'), 100);
  const b = debounce(() => calls.push('b'), 200);
  a(); b();
  mock.timers.tick(100);
  assert.deepEqual(calls, ['a']);
  mock.timers.tick(100);
  assert.deepEqual(calls, ['a', 'b']);
});
test('tham số không hợp lệ', () => {
  assert.throws(() => debounce('x', 10), TypeError);
  assert.throws(() => debounce(() => {}, -1), RangeError);
  assert.throws(() => debounce(() => {}, '100'), RangeError);
});
