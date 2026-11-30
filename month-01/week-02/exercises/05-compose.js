/**
 * Bài 05: compose(...fns) và pipe(...fns)
 *
 * pipe: chạy các hàm từ TRÁI sang PHẢI.   pipe(f, g, h)(x)    === h(g(f(x)))
 * compose: chạy từ PHẢI sang TRÁI.        compose(f, g, h)(x) === f(g(h(x)))
 *
 *   const slugify = pipe(
 *     (s) => s.trim(),
 *     (s) => s.toLowerCase(),
 *     (s) => s.replace(/\s+/g, '-'),
 *   );
 *   slugify('  Hello World  '); // 'hello-world'
 *
 * Yêu cầu:
 *   - Hàm ĐẦU TIÊN được chạy (pipe: fns[0], compose: fns[cuối]) nhận được TẤT CẢ tham số;
 *     các hàm sau chỉ nhận 1 giá trị (kết quả của hàm trước).
 *   - Không truyền hàm nào -> trả về hàm identity (x => x).
 *   - Có phần tử không phải function -> throw TypeError NGAY khi gọi pipe/compose
 *     (không đợi tới lúc chạy).
 *   - Viết compose bằng cách tái sử dụng pipe (1–2 dòng).
 */

export function pipe(...fns) {
  // TODO
}

export function compose(...fns) {
  // TODO
}
