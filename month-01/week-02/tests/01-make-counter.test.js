import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCounter } from '../exercises/01-make-counter.js';

test('mặc định start = 0, step = 1', () => {
  const c = makeCounter();
  assert.equal(c.value(), 0);
  assert.equal(c.increment(), 1);
  assert.equal(c.increment(), 2);
  assert.equal(c.decrement(), 1);
  assert.equal(c.value(), 1);
});
test('start và step tùy chỉnh, reset', () => {
  const c = makeCounter(10, 5);
  assert.equal(c.increment(), 15);
  assert.equal(c.increment(), 20);
  assert.equal(c.decrement(), 15);
  assert.equal(c.reset(), 10);
  assert.equal(c.value(), 10);
});
test('hai counter độc lập', () => {
  const a = makeCounter();
  const b = makeCounter();
  a.increment(); a.increment();
  assert.equal(a.value(), 2);
  assert.equal(b.value(), 0);
});
test('state là private: chỉ có đúng 4 method', () => {
  const c = makeCounter(3);
  assert.deepEqual(Object.keys(c).sort(), ['decrement', 'increment', 'reset', 'value']);
  for (const k of Object.keys(c)) assert.equal(typeof c[k], 'function');
});
test('sửa object trả về không ảnh hưởng state', () => {
  const c = makeCounter();
  c.count = 100;
  assert.equal(c.increment(), 1);
});
test('method vẫn chạy khi bị tách khỏi object', () => {
  const { increment, value } = makeCounter();
  increment();
  assert.equal(value(), 1);
});
test('start/step không hợp lệ -> TypeError', () => {
  assert.throws(() => makeCounter('1'), TypeError);
  assert.throws(() => makeCounter(0, NaN), TypeError);
  assert.throws(() => makeCounter(Infinity), TypeError);
});
