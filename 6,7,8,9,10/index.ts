//BT6: Optional & Readonly Properties

//viết hàm khởi tạo giá trị mặc định khi timeout không được truyền.
interface Config {
  url: string;
  timeout?: number;
}

const getDefaultTimeout = (value: Config) => {
  if (!value.timeout) {
    value.timeout = 6;
  }
  return value;
};

const Link: Config = {
  url: "https://example.com",
};
console.log("khong khoi tao timeout", getDefaultTimeout(Link)); //output: {url: 'https://example.com', timeout: 6}

//Định nghĩa mảng readonly string[] và thử thay đổi giá trị
const MotobikeArray: readonly string[] = ["Honda", "Yamaha", "Vinfast"];
// MotobikeArray[0] = "Changed Value"; //Index signature in type 'readonly string[]' only permits reading.

//BT7: Generics cơ bản
function identity<T>(arg: T): T {
  return arg;
}
console.log(identity([1, 2, 3])); // output: [1, 2, 3]

class Stack<T> {
  private _things: T[];
  constructor() {
    this._things = [];
  }

  push(item: T): void {
    this._things.push(item);
  }

  pop(): void {
    this._things.pop();
  }

  peek() {
    return this._things[this._things.length - 1]; // Phần tử trên cùng
  }
}

const myStack = new Stack();

myStack.push(9);
myStack.push("Chuoi");
myStack.push(7);

console.log(" xóa item", myStack.pop());
console.log("Phần tử trên cùng", myStack.peek());

console.log("Ngăn xếp sau khi xóa: ", myStack);

//BT8:	Type Guards và Type Assertions
function isNumber(x: any) {
  if (typeof x === "number") {
    console.log("x is a number: ", x);
  } else {
    console.log("x is not a number: ", x);
  }
}
isNumber(9); // x is a number

const input = document.getElementById("username") as HTMLInputElement;
console.log(input!.value);

//BT9: Mapped Types & Utility Types
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

//partial
type TodoPartial = Partial<Todo>; // sao chép all field

//readonly
type TodoReadonly = Readonly<Todo>; // set readonly cho file mới

//pick
type TodoPreview = Pick<Todo, "id" | "title">; // lấy field id và title

//omit
type TodoOmit = Omit<Todo, "id">; // loại bỏ field id

//BT10.	Conditional Types
//giúp xác định kiểu dựa trên điều kiện giữa các type. Nó giống như if...else nhưng cho kiểu

type TypeName<T> = T extends string
  ? "string"
  : T extends number
  ? "number"
  : T extends boolean
  ? "boolean"
  : T extends undefined
  ? "undefined"
  : T extends Function
  ? "function"
  : T extends null
  ? "null"
  : T extends any[]
  ? "array"
  : T extends object
  ? "object"
  : "unknown";

type A = TypeName<string>; // "string"
type B = TypeName<42>; // "number"
type C = TypeName<true>; // "boolean"
type D = TypeName<undefined>; // "undefined"
type E = TypeName<() => void>; // "function"
type F = TypeName<null>; // "null"
type G = TypeName<number[]>; // "array"
type H = TypeName<{ x: number }>; // "object"
type I = TypeName<symbol>; // "unknown"



type Flatten<T> =
  T extends [infer First, ...infer Rest] // nếu T là mảng không rỗng
    ? [...Flatten<First>, ...Flatten<Rest>]
    : T extends []                        // nếu là mảng rỗng
      ? []
      : T extends any[]                  // nếu là mảng (1 cấp)
        ? Flatten<T[number]>[]
        : [T];                           // nếu không phải mảng, wrap lại


type AfterFlatten = Flatten<[[[1]], [[2, 3]]]>; // output: [1, 2, 3]
