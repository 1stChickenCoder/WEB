/**
 * Bài 02: once(fn)
 *
 * Trả về hàm mới chỉ gọi `fn` ĐÚNG MỘT LẦN. Các lần gọi sau trả về kết quả của lần đầu,
 * không gọi lại fn.
 *
 *   const init = once(() => { console.log('khởi tạo'); return 42; });
 *   init(); // log 'khởi tạo', trả 42
 *   init(); // không log gì, trả 42
 *
 * Yêu cầu:
 *   - Truyền đúng tham số và `this` cho lần gọi đầu.
 *   - Nếu fn trả về undefined thì lần sau vẫn KHÔNG gọi lại (đừng dùng `if (!result)`).
 *   - Nếu lần gọi đầu fn throw lỗi: lỗi được ném ra ngoài, và lần gọi sau ĐƯỢC THỬ LẠI
 *     (vì fn chưa chạy thành công lần nào).
 *   - fn không phải function -> throw TypeError.
 *
 * Ứng dụng: khởi tạo kết nối DB/SDK một lần, chống double-submit.
 */

export function once(fn) {
  // TODO
}
