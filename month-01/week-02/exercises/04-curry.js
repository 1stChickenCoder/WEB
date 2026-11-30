/**
 * Bài 04: curry(fn)
 *
 * Trả về phiên bản curry của fn, dựa vào fn.length (số tham số khai báo).
 * Có thể truyền tham số theo nhóm bất kỳ; khi gom đủ (>= fn.length) thì gọi fn.
 *
 *   const add3 = (a, b, c) => a + b + c;
 *   const c = curry(add3);
 *   c(1)(2)(3);    // 6
 *   c(1, 2)(3);    // 6
 *   c(1)(2, 3);    // 6
 *   c(1, 2, 3);    // 6
 *
 *   const add1 = c(1);
 *   add1(2)(3);    // 6
 *   add1(10)(20);  // 31  -> các nhánh dùng chung add1 KHÔNG được ảnh hưởng nhau
 *
 * Yêu cầu:
 *   - Mỗi lần gọi trả về hàm MỚI (không sửa mảng tham số dùng chung).
 *   - Nếu truyền nhiều hơn fn.length tham số, các tham số thừa vẫn được chuyển cho fn.
 *   - Gọi không có tham số `c()` khi chưa đủ -> trả về một hàm vẫn chờ tham số (không crash).
 *   - fn.length === 0 -> gọi fn ngay lần đầu.
 */

export function curry(fn) {
  // TODO
}
