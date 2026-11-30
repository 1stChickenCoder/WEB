/**
 * Bài 06: bind(fn, thisArg, ...boundArgs)
 *
 * Tự viết lại Function.prototype.bind (dưới dạng hàm thường cho dễ test).
 * KHÔNG được dùng Function.prototype.bind. Được dùng call/apply.
 *
 *   function greet(greeting, mark) { return `${greeting}, ${this.name}${mark}`; }
 *   const hi = bind(greet, { name: 'An' }, 'Chào');
 *   hi('!');   // 'Chào, An!'
 *
 * Yêu cầu:
 *   - `this` bên trong fn luôn là thisArg, kể cả khi hàm trả về được gắn vào object khác
 *     hoặc bị gọi bằng .call với this khác.
 *   - Partial application: boundArgs được đặt TRƯỚC các tham số lúc gọi.
 *   - fn không phải function -> throw TypeError.
 *   - ⭐ Thử thách (có test): khi hàm trả về được gọi với `new`, bỏ qua thisArg và tạo
 *     object mới như `new fn(...)`; object đó phải là instance của fn (instanceof fn === true).
 *     Gợi ý: new.target.
 *
 * Câu hỏi suy nghĩ (NOTES.md): bind(arrowFn, obj) có đổi được this của arrow function
 * không? Vì sao?
 */

export function bind(fn, thisArg, ...boundArgs) {
  // TODO
}
