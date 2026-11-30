/**
 * Bài 07: debounce(fn, wait)
 *
 * Trả về hàm `debounced`. Mỗi lần gọi debounced sẽ HẸN GIỜ LẠI từ đầu; fn chỉ chạy khi
 * đã có `wait` ms không có lần gọi nào. fn chạy với tham số và `this` của LẦN GỌI CUỐI.
 *
 *   const save = debounce((text) => api.save(text), 300);
 *   save('a'); save('ab'); save('abc');
 *   // 300ms sau lần gọi cuối: api.save('abc') được gọi đúng 1 lần
 *
 * Thêm 2 method:
 *   debounced.cancel() -> hủy lần chạy đang chờ (nếu có).
 *   debounced.flush()  -> nếu đang có lần chạy chờ: chạy fn NGAY với tham số cuối, hủy hẹn giờ,
 *                         và trả về kết quả của fn. Không có gì đang chờ -> trả undefined,
 *                         không gọi fn.
 *
 * Yêu cầu:
 *   - debounced() trả về undefined (vì fn chạy sau).
 *   - Sau khi fn đã chạy, các lần gọi mới bắt đầu một chu kỳ mới bình thường.
 *   - fn không phải function -> TypeError. wait không phải số >= 0 -> RangeError.
 *
 * Ứng dụng: ô tìm kiếm, auto-save, resize.
 */

export function debounce(fn, wait) {
  // TODO
}
