/**
 * Bài 09 (Mini project): createStore(reducer, initialState): một "mini Redux"
 *
 * Em đã dùng Redux/Zustand/Context. Giờ tự viết lõi của nó (~40 dòng) bằng closure.
 *
 * reducer(state, action) -> newState   (hàm thuần, không sửa state cũ)
 * action: object thường có `type` là string, ví dụ { type: 'todo/add', payload: 'Học closure' }
 *
 * Store trả về có 3 method:
 *
 *   getState()
 *     -> state hiện tại.
 *
 *   dispatch(action)
 *     - action không phải object thường (null, mảng, function, primitive) hoặc
 *       action.type không phải string -> throw TypeError.
 *     - Gọi reducer(stateHiệnTại, action) để lấy state mới.
 *     - Nếu Object.is(stateMới, stateCũ) -> KHÔNG thông báo listener (state không đổi).
 *     - Ngược lại: cập nhật state, rồi gọi TỪNG listener (không tham số) theo thứ tự đăng ký.
 *     - Gọi dispatch TỪ BÊN TRONG reducer -> throw Error (reducer phải thuần).
 *     - Trả về chính action.
 *
 *   subscribe(listener)
 *     - listener không phải function -> TypeError.
 *     - Trả về hàm unsubscribe(). Gọi unsubscribe nhiều lần không gây lỗi.
 *     - Nếu một listener subscribe/unsubscribe trong lúc đang được thông báo, thay đổi đó chỉ
 *       có hiệu lực từ lần dispatch SAU (gợi ý: chụp lại danh sách listener trước khi gọi).
 *     - Cùng một hàm subscribe 2 lần -> được gọi 2 lần (mỗi lần subscribe là một "đăng ký" riêng,
 *       unsubscribe của lần nào chỉ gỡ đăng ký đó).
 *
 * Khi tạo store: state ban đầu = initialState (KHÔNG gọi reducer, khác Redux thật một chút).
 * Biến state và danh sách listener phải PRIVATE (chỉ truy cập qua 3 method trên).
 *
 * Liên hệ React (NOTES.md): `useSyncExternalStore(store.subscribe, store.getState)` là cách
 * React kết nối với store như thế này. Vì sao React cần cả `subscribe` lẫn `getState`?
 */

export function createStore(reducer, initialState) {
  // TODO
}
