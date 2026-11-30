import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../exercises/09-create-store.js';

const counter = (state, action) => {
  switch (action.type) {
    case 'inc': return { ...state, count: state.count + (action.payload ?? 1) };
    case 'noop': return state;
    default: return state;
  }
};

test('getState trả về initialState, không gọi reducer khi tạo', () => {
  let calls = 0;
  const init = { count: 0 };
  const store = createStore((s) => { calls++; return s; }, init);
  assert.equal(store.getState(), init);
  assert.equal(calls, 0);
});
test('dispatch cập nhật state và trả về action', () => {
  const store = createStore(counter, { count: 0 });
  const action = { type: 'inc', payload: 5 };
  assert.equal(store.dispatch(action), action);
  assert.deepEqual(store.getState(), { count: 5 });
  store.dispatch({ type: 'inc' });
  assert.deepEqual(store.getState(), { count: 6 });
});
test('reducer nhận state hiện tại và action', () => {
  const seen = [];
  const store = createStore((s, a) => { seen.push([s, a.type]); return s + 1; }, 10);
  store.dispatch({ type: 'x' });
  store.dispatch({ type: 'y' });
  assert.deepEqual(seen, [[10, 'x'], [11, 'y']]);
});
test('listener được gọi theo thứ tự đăng ký khi state đổi', () => {
  const store = createStore(counter, { count: 0 });
  const log = [];
  store.subscribe(() => log.push(['a', store.getState().count]));
  store.subscribe(() => log.push(['b', store.getState().count]));
  store.dispatch({ type: 'inc' });
  assert.deepEqual(log, [['a', 1], ['b', 1]]);
});
test('listener không được gọi khi state không đổi (Object.is)', () => {
  const store = createStore(counter, { count: 0 });
  let calls = 0;
  store.subscribe(() => calls++);
  store.dispatch({ type: 'noop' });
  assert.equal(calls, 0);
  const nanStore = createStore(() => NaN, NaN);
  nanStore.subscribe(() => calls++);
  nanStore.dispatch({ type: 'x' });
  assert.equal(calls, 0);
});
test('unsubscribe gỡ listener, gọi nhiều lần không lỗi', () => {
  const store = createStore(counter, { count: 0 });
  let calls = 0;
  const unsub = store.subscribe(() => calls++);
  store.dispatch({ type: 'inc' });
  unsub();
  unsub();
  store.dispatch({ type: 'inc' });
  assert.equal(calls, 1);
});
test('cùng một hàm subscribe 2 lần: gọi 2 lần, unsubscribe gỡ từng đăng ký', () => {
  const store = createStore(counter, { count: 0 });
  let calls = 0;
  const listener = () => calls++;
  const unsub1 = store.subscribe(listener);
  store.subscribe(listener);
  store.dispatch({ type: 'inc' });
  assert.equal(calls, 2);
  unsub1();
  store.dispatch({ type: 'inc' });
  assert.equal(calls, 3);
});
test('subscribe/unsubscribe trong lúc thông báo chỉ có hiệu lực ở lần dispatch sau', () => {
  const store = createStore(counter, { count: 0 });
  const log = [];
  let unsubB;
  store.subscribe(() => {
    log.push('a');
    unsubB();
    store.subscribe(() => log.push('c'));
  });
  unsubB = store.subscribe(() => log.push('b'));
  store.dispatch({ type: 'inc' });
  assert.deepEqual(log, ['a', 'b']);
});
test('action không hợp lệ -> TypeError', () => {
  const store = createStore(counter, { count: 0 });
  for (const bad of [null, undefined, 'inc', 1, [], () => {}, {}, { type: 1 }]) {
    assert.throws(() => store.dispatch(bad), TypeError, `action = ${String(bad)}`);
  }
});
test('dispatch bên trong reducer -> Error, và store vẫn dùng tiếp được', () => {
  let store;
  const evil = (s, a) => {
    if (a.type === 'evil') store.dispatch({ type: 'inc' });
    return counter(s, a);
  };
  store = createStore(evil, { count: 0 });
  assert.throws(() => store.dispatch({ type: 'evil' }), Error);
  store.dispatch({ type: 'inc' });
  assert.deepEqual(store.getState(), { count: 1 });
});
test('listener không phải function -> TypeError', () => {
  const store = createStore(counter, { count: 0 });
  assert.throws(() => store.subscribe('x'), TypeError);
});
test('state và listener là private', () => {
  const store = createStore(counter, { count: 0 });
  assert.deepEqual(Object.keys(store).sort(), ['dispatch', 'getState', 'subscribe']);
});
test('ứng dụng: todo list', () => {
  const todos = (state, action) => {
    switch (action.type) {
      case 'todo/add': return [...state, { text: action.payload, done: false }];
      case 'todo/toggle': return state.map((t, i) => (i === action.payload ? { ...t, done: !t.done } : t));
      default: return state;
    }
  };
  const store = createStore(todos, []);
  const prev = store.getState();
  store.dispatch({ type: 'todo/add', payload: 'Học closure' });
  store.dispatch({ type: 'todo/add', payload: 'Làm bài 09' });
  store.dispatch({ type: 'todo/toggle', payload: 0 });
  assert.deepEqual(store.getState(), [{ text: 'Học closure', done: true }, { text: 'Làm bài 09', done: false }]);
  assert.deepEqual(prev, []); // state cũ không bị sửa
});
