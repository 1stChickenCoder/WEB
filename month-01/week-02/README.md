# Tuần 2: Scope, Closure, `this` & Higher-Order Function

> Mục tiêu tuần: hiểu **biến sống ở đâu và sống bao lâu** (scope, closure), **`this` trỏ vào đâu** trong mọi tình huống, và tự viết lại các hàm tiện ích mà em dùng hằng ngày (`debounce`, `throttle`, `memoize`, `bind`...). Đây là nền móng để hiểu React Hooks: mỗi hook đều là một closure.

## Kế hoạch 7 ngày

| Ngày | Lý thuyết (30–45') | Thực hành (60–90') |
|---|---|---|
| 1 | Phần 1 & 2: scope, hoisting, TDZ | `quiz.md` câu 1–4, Bài 01 `makeCounter` |
| 2 | Phần 3: closure | Bài 02 `once`, Bài 03 `memoize` |
| 3 | Phần 4: higher-order function, currying, composition | Bài 04 `curry`, Bài 05 `compose/pipe` |
| 4 | Phần 5: `this`, `call/apply/bind` | `quiz.md` câu 5–8, Bài 06 `bind` |
| 5 | Phần 6: timer & closure | Bài 07 `debounce`, Bài 08 `throttle` |
| 6 | Phần 7: closure trong React | Bài 09 (mini project) `createStore` |
| 7 | Ôn tập | Refactor, viết `NOTES.md`, mở PR |

**Quy tắc tuần này:** không AI viết code. Không dùng `Function.prototype.bind` ở Bài 06, không dùng thư viện (lodash...) ở mọi bài. **`quiz.md` phải làm trước khi chạy code**: đoán kết quả, ghi lý do, *sau đó* mới chạy để kiểm tra. Đoán sai không sao, nhưng phải ghi lại vì sao mình sai.

---

## Phần 1: Scope: biến "nhìn thấy" được ở đâu

JS có 3 loại scope: **global**, **function**, **block** (`{ ... }`, chỉ áp dụng cho `let`/`const`).

```js
const a = 1;            // global scope
function outer() {
  const b = 2;          // function scope của outer
  if (true) {
    const c = 3;        // block scope
    var d = 4;          // var KHÔNG có block scope -> thuộc function scope của outer
  }
  console.log(d);       // 4
  console.log(c);       // ReferenceError
}
```

**Lexical scope (scope theo vị trí viết code):** một hàm nhìn thấy biến của nơi nó được **viết ra**, không phải nơi nó được **gọi**. Khi tìm một biến, JS đi từ scope hiện tại ra ngoài từng lớp (*scope chain*) cho tới global.

```js
const name = 'global';
function printName() { console.log(name); }
function run() {
  const name = 'run';
  printName();          // 'global': printName được viết ở global, không thấy biến trong run
}
```

## Phần 2: Hoisting & Temporal Dead Zone (TDZ)

Trước khi chạy, JS "quét" khai báo trong mỗi scope:

| Khai báo | Hoisting | Trước dòng khai báo |
|---|---|---|
| `var x` | có, gán `undefined` | đọc được, ra `undefined` |
| `let/const x` | có, nhưng **không khởi tạo** | `ReferenceError` (đây là TDZ) |
| `function f() {}` | có, cả thân hàm | gọi được |
| `const f = () => {}` | như `const` | `ReferenceError` |

```js
console.log(v); // undefined
var v = 1;

console.log(l); // ReferenceError: Cannot access 'l' before initialization
let l = 1;
```

Bài học thực tế: **luôn dùng `const`, khi cần gán lại thì dùng `let`, không dùng `var`**. Hiểu `var` để đọc code cũ và trả lời phỏng vấn.

## Phần 3: Closure

> **Closure = một hàm + môi trường biến (lexical environment) nơi nó được tạo ra.** Hàm bên trong vẫn giữ tham chiếu tới biến của hàm bên ngoài, kể cả khi hàm bên ngoài đã chạy xong.

```js
function makeGreeter(greeting) {
  return function (name) {
    return `${greeting}, ${name}!`;   // "nhớ" biến greeting
  };
}
const hi = makeGreeter('Xin chào');
hi('An');   // 'Xin chào, An!'  (makeGreeter đã return từ lâu, nhưng greeting vẫn sống)
```

Closure giữ **tham chiếu tới biến**, không phải bản sao giá trị:

```js
function makeCounter() {
  let count = 0;
  return { inc: () => ++count, get: () => count };
}
const c = makeCounter();
c.inc(); c.inc();
c.get();     // 2
c.count;     // undefined: count là "biến private", bên ngoài không chạm được
```

Ứng dụng của closure: biến private (module pattern), hàm "nhớ" cấu hình (factory), cache (memoize), giữ trạng thái giữa các lần gọi (debounce, once), và **toàn bộ React Hooks**.

**Bẫy kinh điển: `var` trong vòng lặp**

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));      // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j));      // 0 1 2
```

`var i` chỉ có **một** biến cho cả vòng lặp, cả 3 callback cùng nhìn vào nó (lúc chạy thì nó đã là 3). `let j` tạo **một biến mới cho mỗi vòng lặp**.

**Closure và bộ nhớ:** biến được closure giữ sẽ không bị garbage collect cho tới khi chính closure đó không còn ai tham chiếu. Quên `removeEventListener` hay `clearInterval` thì callback (và mọi thứ nó giữ) sẽ sống mãi: đó là **memory leak**.

## Phần 4: Higher-order function, currying, composition

**Higher-order function (HOF):** hàm nhận hàm làm tham số và/hoặc trả về hàm. `map`, `filter`, `addEventListener`, `useCallback`, `React.memo`, middleware Express... đều là HOF.

**Decorator / wrapper:** HOF bọc hàm gốc để thêm hành vi mà không sửa hàm gốc. Mẫu chung:

```js
function withLogging(fn) {
  return function (...args) {
    console.log('gọi với', args);
    const result = fn.apply(this, args);  // giữ nguyên this và args
    console.log('kết quả', result);
    return result;
  };
}
```

> Chú ý dòng `fn.apply(this, args)`: wrapper tốt phải **trong suốt**, tức là giữ đúng `this`, đúng tham số và trả về đúng kết quả của hàm gốc. Các bài 02, 03, 07, 08 đều kiểm tra điều này.

**Currying:** biến `f(a, b, c)` thành `f(a)(b)(c)`. `fn.length` cho biết hàm khai báo bao nhiêu tham số (không tính tham số có giá trị mặc định và rest param).

```js
const add = (a, b, c) => a + b + c;
add.length;  // 3
const curriedAdd = curry(add);
curriedAdd(1)(2)(3); // 6
const add10 = curriedAdd(10); // "cấu hình sẵn" một phần tham số
```

**Composition:** ghép các hàm nhỏ thành pipeline: `pipe(trim, toLowerCase, slugify)(title)`. Code dễ đọc như dây chuyền sản xuất và mỗi khâu test riêng được.

## Phần 5: `this` & `call` / `apply` / `bind`

`this` **không** phụ thuộc nơi hàm được viết, mà phụ thuộc **cách hàm được gọi**. Có 4 quy tắc, xét theo thứ tự ưu tiên giảm dần:

| # | Cách gọi | `this` là |
|---|---|---|
| 1 | `new Foo()` | object mới được tạo |
| 2 | `fn.call(obj)`, `fn.apply(obj)`, `fn.bind(obj)()` | `obj` (explicit binding) |
| 3 | `obj.fn()` | `obj` (implicit binding: object đứng trước dấu chấm) |
| 4 | `fn()` | `undefined` (strict mode / ES module), hoặc `globalThis` (non-strict) |

**Arrow function không có `this` của riêng nó**: nó lấy `this` của scope bao quanh (lexical `this`), và `call/apply/bind` **không đổi được** `this` của arrow function.

```js
const user = {
  name: 'An',
  regular() { return this.name; },
  arrow: () => this?.name,                 // this của module (undefined), không phải user
  delayed() { setTimeout(() => console.log(this.name)); }, // arrow lấy this của delayed => 'An'
};
user.regular();          // 'An'
const f = user.regular;
f();                     // TypeError: mất this khi tách method ra khỏi object
```

Bẫy "mất `this`" hay gặp: truyền method làm callback, `setTimeout(obj.method)`, `button.addEventListener('click', obj.method)`, destructure `const { method } = obj`. Đó là lý do class component React ngày xưa phải `this.handleClick = this.handleClick.bind(this)`.

```js
function greet(greeting, mark) { return `${greeting}, ${this.name}${mark}`; }
const an = { name: 'An' };
greet.call(an, 'Chào', '!');        // tham số truyền rời
greet.apply(an, ['Chào', '!']);     // tham số truyền dạng mảng
const g = greet.bind(an, 'Chào');   // trả về HÀM MỚI, this cố định + một phần tham số (partial)
g('?');                             // 'Chào, An?'
```

## Phần 6: Timer & closure: debounce và throttle

- **Debounce:** "chờ người dùng **ngừng** làm X trong `wait` ms rồi mới chạy". Ví dụ: ô tìm kiếm gọi API sau khi ngừng gõ 300ms, auto-save, tính lại layout sau khi resize xong.
- **Throttle:** "chạy **tối đa 1 lần** mỗi `wait` ms dù sự kiện bắn liên tục". Ví dụ: xử lý scroll, kéo thả, gửi vị trí chuột, nút bấm chống spam.

```
Sự kiện:   x x x x x x x . . . . . x x . . .
Debounce:                      ✓               ✓   (chạy khi đã im lặng đủ lâu)
Throttle:  ✓       ✓       ✓       ✓     ✓          (đều đặn, tối đa 1 lần/khung)
```

Cả hai đều dựa vào closure: biến `timerId` và `lastArgs` phải **sống giữa các lần gọi**, nên chúng nằm trong scope của hàm `debounce`/`throttle`, không phải trong hàm được trả về.

## Phần 7: Closure trong React

Mỗi lần component render là một lần **gọi hàm** mới, nên mỗi render có props/state/handler **của riêng nó** (mỗi cái là một closure). Đây là gốc của bug **stale closure**:

```jsx
function Timer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1);   // ❌ count luôn là 0: closure của render đầu tiên
    }, 1000);
    return () => clearInterval(id);
  }, []);                     // deps rỗng => effect chỉ tạo 1 lần, giữ closure cũ mãi mãi
  return <p>{count}</p>;      // hiển thị 1 rồi đứng yên
}
```

Cách sửa: `setCount(c => c + 1)` (updater function không cần đọc `count` từ closure), hoặc dùng `useRef` để giữ giá trị mới nhất. Quy tắc `exhaustive-deps` của ESLint tồn tại chính là để bắt lỗi này.

`useCallback(fn, deps)` thực chất là **memoize theo deps**: giữ lại cùng một closure cho tới khi deps thay đổi. Bài 03 và 09 tuần này là phiên bản thu nhỏ của cách React và Redux/Zustand hoạt động bên trong.

---

## Bài tập

| # | Bài | Kỹ năng | Độ khó |
|---|---|---|---|
| + | `quiz.md` | Đoán output: hoisting, TDZ, closure, `this` | ⭐⭐ |
| 01 | `makeCounter` | Biến private bằng closure | ⭐ |
| 02 | `once` | Giữ trạng thái giữa các lần gọi, giữ `this` | ⭐ |
| 03 | `memoize` | Cache bằng `Map`, custom resolver | ⭐⭐ |
| 04 | `curry` | `fn.length`, đệ quy trả về hàm | ⭐⭐ |
| 05 | `compose` / `pipe` | Composition, `reduce` | ⭐⭐ |
| 06 | `bind` | `this`, partial application, `new` | ⭐⭐⭐ |
| 07 | `debounce` (+ `cancel`, `flush`) | Timer + closure | ⭐⭐ |
| 08 | `throttle` (+ `cancel`) | Timer + closure, xử lý trailing call | ⭐⭐⭐ |
| 09 | `createStore` (mini project) | Mini Redux: state, reducer, subscribe | ⭐⭐⭐ |

Chạy test:
```bash
cd month-01/week-02
node --test                              # tất cả
node --test tests/07-debounce.test.js    # một bài
```

Test của bài 07, 08 dùng **mock timers** của `node:test`: thời gian được "tua nhanh" giả lập nên test chạy ngay lập tức. Hãy dùng `setTimeout`/`clearTimeout` và `Date.now()` bình thường, test sẽ điều khiển chúng.

### Thử thách thêm (không bắt buộc)
- Bài 03: thêm tùy chọn `maxSize` cho `memoize` (khi cache đầy thì xóa key cũ nhất; `Map` giữ thứ tự chèn nên làm được với O(1)). Đây là bước đệm cho bài `LRUCache` ở Tuần 3.
- Bài 07: thêm option `{ leading: true }` (chạy ngay lần gọi đầu, rồi mới debounce các lần sau).
- Bài 09: viết `applyMiddleware` cho store (ví dụ middleware log mọi action).

## Tiêu chí chấm

Như Tuần 1 (đúng, rõ ràng, Big-O, thuần), cộng thêm:
- **Wrapper trong suốt:** giữ `this`, tham số và giá trị trả về của hàm gốc.
- **Không rò rỉ:** dọn timer khi `cancel`, `unsubscribe` gỡ đúng listener.

## Tài liệu tuần này

- javascript.info: [Variable scope, closure](https://javascript.info/closure), [The old "var"](https://javascript.info/var), [Object methods, "this"](https://javascript.info/object-methods), [Decorators and forwarding, call/apply](https://javascript.info/call-apply-decorators), [Function binding](https://javascript.info/bind), [Currying](https://javascript.info/currying-partials), [Arrow functions revisited](https://javascript.info/arrow-functions)
- *You Don't Know JS Yet: Scope & Closures* (Kyle Simpson), chương 1–7: [GitHub](https://github.com/getify/You-Dont-Know-JS/tree/2nd-ed/scope-closures)
- MDN: [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures), [this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
- Dan Abramov: [A Complete Guide to useEffect](https://overreacted.io/a-complete-guide-to-useeffect/) (đọc phần "Each Render Has Its Own Everything")
- CSS-Tricks: [Debouncing and Throttling Explained Through Examples](https://css-tricks.com/debouncing-throttling-explained-examples/)
- Node.js: [Mocking timers trong node:test](https://nodejs.org/api/test.html#class-mocktimers)
