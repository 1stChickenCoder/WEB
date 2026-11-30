import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bind } from '../exercises/06-bind.js';

function withNativeBindBanned(run) {
  const original = Function.prototype.bind;
  Function.prototype.bind = function () { throw new Error('Không được dùng Function.prototype.bind'); };
  try { return run(); } finally { Function.prototype.bind = original; }
}

function greet(greeting, mark) { return `${greeting}, ${this.name}${mark}`; }

test('cố định this', () => {
  const f = withNativeBindBanned(() => bind(greet, { name: 'An' }));
  assert.equal(f('Chào', '!'), 'Chào, An!');
});
test('partial application', () => {
  const hi = withNativeBindBanned(() => bind(greet, { name: 'An' }, 'Chào'));
  assert.equal(hi('?'), 'Chào, An?');
  const full = withNativeBindBanned(() => bind(greet, { name: 'Bình' }, 'Hi', '.'));
  assert.equal(full(), 'Hi, Bình.');
});
test('this không đổi khi gắn vào object khác hoặc dùng call', () => {
  const f = withNativeBindBanned(() => bind(function () { return this.name; }, { name: 'An' }));
  const other = { name: 'Chi', f };
  assert.equal(other.f(), 'An');
  assert.equal(f.call({ name: 'Dũng' }), 'An');
});
test('giữ giá trị trả về', () => {
  const sum = withNativeBindBanned(() => bind((...xs) => xs.reduce((a, b) => a + b, 0), null, 1, 2));
  assert.equal(sum(3, 4), 10);
});
test('bind lại hàm đã bind không đổi được this', () => {
  const f = withNativeBindBanned(() => bind(function () { return this.name; }, { name: 'An' }));
  const g = withNativeBindBanned(() => bind(f, { name: 'Chi' }));
  assert.equal(g(), 'An');
});
test('fn không phải function -> TypeError', () => {
  assert.throws(() => bind({}, null), TypeError);
});
test('⭐ gọi với new: bỏ qua thisArg, tạo instance của fn', () => {
  function Point(x, y) { this.x = x; this.y = y; }
  Point.prototype.sum = function () { return this.x + this.y; };
  const ignored = { x: 'không dùng' };
  const BoundPoint = withNativeBindBanned(() => bind(Point, ignored, 1));
  const p = new BoundPoint(2);
  assert.equal(p.x, 1);
  assert.equal(p.y, 2);
  assert.ok(p instanceof Point);
  assert.equal(p.sum(), 3);
  assert.equal(ignored.x, 'không dùng');
});
