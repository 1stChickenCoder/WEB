/**
 * Bài 03: memoize(fn, resolver?)
 *
 * Trả về hàm mới có cache kết quả. Gọi lại với cùng "key" thì trả kết quả trong cache,
 * không gọi lại fn.
 *
 *   - Key mặc định: tham số ĐẦU TIÊN (giống lodash). So sánh key như Map (SameValueZero),
 *     nên object được so theo tham chiếu.
 *   - resolver(...args) nếu được truyền: giá trị nó trả về là key.
 *   - Hàm trả về có thêm:
 *       memoized.cache -> chính là Map đang dùng làm cache (để test & debug)
 *       memoized.clear() -> xóa toàn bộ cache
 *   - Giữ đúng `this` và toàn bộ tham số khi gọi fn.
 *   - Kết quả là undefined cũng phải được cache (gợi ý: has vs get).
 *   - fn (hoặc resolver nếu có truyền) không phải function -> throw TypeError.
 *
 *   const slowSquare = (n) => n * n; // giả sử rất chậm
 *   const fast = memoize(slowSquare);
 *   fast(9); // tính
 *   fast(9); // lấy từ cache
 *
 *   const area = memoize((w, h) => w * h, (w, h) => `${w}x${h}`);
 *
 * Câu hỏi suy nghĩ (NOTES.md): cache này có thể gây memory leak không? Khi nào nên dùng
 * WeakMap thay cho Map?
 */

export function memoize(fn, resolver) {
  // TODO
}
