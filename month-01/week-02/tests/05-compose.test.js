import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pipe, compose } from '../exercises/05-compose.js';

const inc = (x) => x + 1;
const double = (x) => x * 2;
const square = (x) => x * x;

test('pipe chạy trái sang phải', () => {
  assert.equal(pipe(inc, double, square)(2), 36); // ((2+1)*2)^2
});
test('compose chạy phải sang trái', () => {
  assert.equal(compose(inc, double, square)(2), 9); // (2^2)*2+1
});
test('ví dụ slugify', () => {
  const slugify = pipe((s) => s.trim(), (s) => s.toLowerCase(), (s) => s.replace(/\s+/g, '-'));
  assert.equal(slugify('  Hello World  '), 'hello-world');
});
test('hàm chạy đầu tiên nhận tất cả tham số', () => {
  const add = (a, b) => a + b;
  assert.equal(pipe(add, double)(3, 4), 14);
  assert.equal(compose(double, add)(3, 4), 14);
});
test('không có hàm -> identity', () => {
  assert.equal(pipe()(5), 5);
  assert.equal(compose()('x'), 'x');
});
test('một hàm', () => {
  assert.equal(pipe(double)(4), 8);
  assert.equal(compose(double)(4), 8);
});
test('phần tử không phải function -> TypeError ngay khi tạo', () => {
  assert.throws(() => pipe(inc, 'abc'), TypeError);
  assert.throws(() => compose(null, inc), TypeError);
});
test('pipeline dùng lại được nhiều lần', () => {
  const f = pipe(inc, double);
  assert.equal(f(1), 4);
  assert.equal(f(10), 22);
});
