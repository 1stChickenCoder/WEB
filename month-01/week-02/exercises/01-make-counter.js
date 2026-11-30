/**
 * Bài 01: makeCounter(start = 0, step = 1)
 *
 * Trả về một object có 4 method. Biến đếm phải là biến PRIVATE nằm trong closure:
 * bên ngoài không đọc/sửa trực tiếp được (counter.count, counter._count... đều không tồn tại).
 *
 *   increment() -> tăng thêm `step`, trả về giá trị mới
 *   decrement() -> giảm đi `step`, trả về giá trị mới
 *   reset()     -> quay về `start`, trả về giá trị mới
 *   value()     -> trả về giá trị hiện tại
 *
 *   const c = makeCounter(10, 5);
 *   c.increment(); // 15
 *   c.increment(); // 20
 *   c.decrement(); // 15
 *   c.reset();     // 10
 *
 * Yêu cầu:
 *   - Hai counter tạo ra từ makeCounter phải độc lập với nhau.
 *   - Object trả về chỉ có đúng 4 key trên (Object.keys).
 *   - Method vẫn chạy đúng khi bị tách khỏi object:
 *       const { increment } = c; increment();
 *     (Gợi ý: vậy có nên dùng `this` bên trong không?)
 *   - start/step không phải số hữu hạn (Number.isFinite) -> throw TypeError.
 */

export function makeCounter(start = 0, step = 1) {
  // TODO
}
