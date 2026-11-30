# Quiz: đoán output TRƯỚC khi chạy

Với mỗi câu: (1) ghi đáp án dự đoán, (2) giải thích ngắn **vì sao**, (3) sau đó mới chạy thử
(`node` hoặc DevTools) và ghi kết quả thật. Nếu sai, giải thích vì sao mình sai.

> Chạy thử bằng file `.mjs` (ES module, strict mode), ví dụ `node quiz-1.mjs`.

### Câu 1: hoisting
```js
console.log(a);
var a = 1;
console.log(b);
let b = 2;
```
- Dự đoán:
- Giải thích:
- Kết quả thật:

### Câu 2: function declaration vs expression
```js
console.log(sum(1, 2));
console.log(typeof mul);
function sum(x, y) { return x + y; }
var mul = function (x, y) { return x * y; };
console.log(mul(2, 3));
```
- Dự đoán:
- Giải thích:
- Kết quả thật:

### Câu 3: closure trong vòng lặp
```js
const fns = [];
for (var i = 0; i < 3; i++) fns.push(() => i);
const gns = [];
for (let j = 0; j < 3; j++) gns.push(() => j);
console.log(fns.map((f) => f()), gns.map((g) => g()));
```
- Dự đoán:
- Giải thích:
- Sửa vòng `var` để ra `[0, 1, 2]` mà KHÔNG đổi sang `let` (gợi ý: IIFE):
- Kết quả thật:

### Câu 4: closure giữ tham chiếu, không phải bản sao
```js
function makeAdders() {
  let base = 10;
  const add = (x) => base + x;
  base = 100;
  return add;
}
console.log(makeAdders()(1));
```
- Dự đoán:
- Giải thích:
- Kết quả thật:

### Câu 5: this với method, hàm tách rời và arrow
```js
const user = {
  name: 'An',
  regular() { return this?.name; },
  arrow: () => this?.name,
};
const detached = user.regular;
console.log(user.regular(), user.arrow(), detached());
```
- Dự đoán:
- Giải thích:
- Kết quả thật:

### Câu 6: this trong callback
```js
const timer = {
  seconds: 0,
  startRegular() { setTimeout(function () { console.log('regular', this?.seconds); }, 0); },
  startArrow() { setTimeout(() => console.log('arrow', this.seconds), 0); },
};
timer.startRegular();
timer.startArrow();
```
- Dự đoán:
- Giải thích:
- Kết quả thật:

### Câu 7: call/apply/bind với arrow function
```js
const name = 'module';
const arrow = () => typeof this;
function regular() { return this?.label; }
const obj = { label: 'obj' };
console.log(arrow.call(obj), regular.call(obj), regular.bind(obj).call({ label: 'khác' }));
```
- Dự đoán:
- Giải thích:
- Kết quả thật:

### Câu 8: stale closure trong React (không cần chạy, suy luận)
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };
  return <button onClick={handleClick}>{count}</button>;
}
```
- Bấm nút 1 lần, `count` hiển thị bao nhiêu?
- Giải thích bằng khái niệm closure:
- Sửa thế nào để mỗi lần bấm tăng 3?
