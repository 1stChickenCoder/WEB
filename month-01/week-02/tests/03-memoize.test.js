import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoize } from '../exercises/03-memoize.js';

test('cache theo tham số đầu tiên', () => {
  let calls = 0;
  const sq = memoize((n) => { calls++; return n * n; });
  assert.equal(sq(9), 81);
  assert.equal(sq(9), 81);
  assert.equal(sq(3), 9);
  assert.equal(calls, 2);
});
test('key mặc định chỉ là tham số đầu tiên', () => {
  const add = memoize((a, b) => a + b);
  assert.equal(add(1, 2), 3);
  assert.equal(add(1, 100), 3); // cùng key 1 -> lấy cache (đây là hành vi của lodash)
});
test('resolver tùy chỉnh', () => {
  let calls = 0;
  const area = memoize((w, h) => { calls++; return w * h; }, (w, h) => `${w}x${h}`);
  assert.equal(area(2, 3), 6);
  assert.equal(area(2, 3), 6);
  assert.equal(area(2, 4), 8);
  assert.equal(calls, 2);
});
test('object được so theo tham chiếu', () => {
  let calls = 0;
  const keys = memoize((o) => { calls++; return Object.keys(o); });
  const obj = { a: 1 };
  keys(obj); keys(obj);
  keys({ a: 1 });
  assert.equal(calls, 2);
});
test('NaN là cùng một key', () => {
  let calls = 0;
  const f = memoize(() => { calls++; return 'x'; });
  f(NaN); f(NaN);
  assert.equal(calls, 1);
});
test('kết quả undefined cũng được cache', () => {
  let calls = 0;
  const f = memoize(() => { calls++; return undefined; });
  f('k'); f('k'); f('k');
  assert.equal(calls, 1);
});
test('giữ this và toàn bộ tham số', () => {
  const obj = {
    factor: 3,
    calc: memoize(function (a, b) { return (a + b) * this.factor; }),
  };
  assert.equal(obj.calc(1, 2), 9);
});
test('cache là Map, clear() xóa cache', () => {
  let calls = 0;
  const f = memoize((n) => { calls++; return n; });
  f(1); f(2);
  assert.ok(f.cache instanceof Map);
  assert.equal(f.cache.size, 2);
  assert.equal(f.cache.get(1), 1);
  f.clear();
  assert.equal(f.cache.size, 0);
  f(1);
  assert.equal(calls, 3);
});
test('hai hàm memoize có cache riêng', () => {
  const a = memoize((n) => n + 1);
  const b = memoize((n) => n + 2);
  assert.equal(a(1), 2);
  assert.equal(b(1), 3);
});
test('tham số không hợp lệ -> TypeError', () => {
  assert.throws(() => memoize(null), TypeError);
  assert.throws(() => memoize((x) => x, 'abc'), TypeError);
});
