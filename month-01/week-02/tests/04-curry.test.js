import { test } from 'node:test';
import assert from 'node:assert/strict';
import { curry } from '../exercises/04-curry.js';

const add3 = (a, b, c) => a + b + c;

test('gọi từng tham số', () => {
  assert.equal(curry(add3)(1)(2)(3), 6);
});
test('gọi theo nhóm bất kỳ', () => {
  const c = curry(add3);
  assert.equal(c(1, 2)(3), 6);
  assert.equal(c(1)(2, 3), 6);
  assert.equal(c(1, 2, 3), 6);
});
test('các nhánh dùng chung không ảnh hưởng nhau', () => {
  const add1 = curry(add3)(1);
  const add1and2 = add1(2);
  assert.equal(add1(10)(20), 31);
  assert.equal(add1and2(3), 6);
  assert.equal(add1(2)(3), 6);
  assert.equal(add1and2(100), 103);
});
test('chưa đủ tham số thì trả về function', () => {
  const c = curry(add3);
  assert.equal(typeof c(1), 'function');
  assert.equal(typeof c(1)(2), 'function');
});
test('gọi không tham số không làm hỏng', () => {
  const c = curry(add3);
  assert.equal(typeof c(), 'function');
  assert.equal(c()(1)()(2, 3), 6);
});
test('tham số thừa được chuyển cho fn', () => {
  const collect = curry((a, b, ...rest) => [a, b, rest]);
  assert.deepEqual(collect(1)(2, 3, 4), [1, 2, [3, 4]]);
});
test('fn.length = 0 -> gọi ngay', () => {
  assert.equal(curry(() => 'now')(), 'now');
});
test('ứng dụng: tạo hàm cấu hình sẵn', () => {
  const formatPrice = curry((currency, locale, amount) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount));
  const vnd = formatPrice('VND', 'vi-VN');
  assert.equal(vnd(150000), formatPrice('VND')('vi-VN')(150000));
});
