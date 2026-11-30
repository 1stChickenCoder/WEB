import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from '../exercises/02-once.js';

test('chỉ gọi fn một lần, các lần sau trả kết quả đầu', () => {
  let calls = 0;
  const f = once((x) => { calls++; return x * 2; });
  assert.equal(f(5), 10);
  assert.equal(f(100), 10);
  assert.equal(f(), 10);
  assert.equal(calls, 1);
});
test('truyền đúng tham số và this', () => {
  const obj = {
    base: 10,
    add: once(function (a, b) { return this.base + a + b; }),
  };
  assert.equal(obj.add(1, 2), 13);
});
test('kết quả undefined vẫn không gọi lại', () => {
  let calls = 0;
  const f = once(() => { calls++; });
  f(); f(); f();
  assert.equal(calls, 1);
});
test('kết quả falsy (0, "", null) được giữ đúng', () => {
  assert.equal(once(() => 0)(), 0);
  const g = once(() => null);
  g();
  assert.equal(g(), null);
});
test('fn throw: lỗi ném ra ngoài và lần sau được thử lại', () => {
  let calls = 0;
  const f = once(() => {
    calls++;
    if (calls === 1) throw new Error('lỗi mạng');
    return 'ok';
  });
  assert.throws(() => f(), /lỗi mạng/);
  assert.equal(f(), 'ok');
  assert.equal(f(), 'ok');
  assert.equal(calls, 2);
});
test('hai hàm once độc lập', () => {
  const a = once(() => 'a');
  const b = once(() => 'b');
  assert.equal(a(), 'a');
  assert.equal(b(), 'b');
});
test('fn không phải function -> TypeError', () => {
  assert.throws(() => once(42), TypeError);
});
