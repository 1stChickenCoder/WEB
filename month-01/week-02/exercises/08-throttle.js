/**
 * Bài 08: throttle(fn, wait)
 *
 * Trả về hàm `throttled`, đảm bảo fn chạy TỐI ĐA 1 lần trong mỗi khung `wait` ms.
 *
 * Hành vi (leading + trailing, giống mặc định của lodash):
 *   1. Lần gọi đầu tiên (khi không ở trong khung nào): chạy fn NGAY, mở một khung `wait` ms.
 *   2. Các lần gọi trong khung: KHÔNG chạy, chỉ nhớ tham số + `this` của lần gọi mới nhất.
 *   3. Khi khung kết thúc: nếu có lần gọi được nhớ -> chạy fn với tham số mới nhất (trailing)
 *      và MỞ KHUNG MỚI `wait` ms tính từ lúc đó. Nếu không có -> hết khung, quay về trạng thái 1.
 *
 *   const onScroll = throttle(updatePosition, 100);
 *   // t=0: gọi -> chạy ngay
 *   // t=10, 50, 90: gọi -> chỉ nhớ lần t=90
 *   // t=100: chạy với tham số của t=90, mở khung mới tới t=200
 *
 *   throttled.cancel() -> hủy lần trailing đang chờ và đóng khung hiện tại
 *                         (lần gọi tiếp theo sẽ chạy ngay như lần đầu).
 *
 * Yêu cầu:
 *   - throttled() trả về undefined.
 *   - fn không phải function -> TypeError. wait không phải số >= 0 -> RangeError.
 *
 * Câu hỏi suy nghĩ (NOTES.md): với nút "Thanh toán" chống bấm nhiều lần, nên dùng
 * debounce, throttle hay once? Vì sao?
 */

export function throttle(fn, wait) {
  // TODO
}
