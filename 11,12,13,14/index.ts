import { BikeProps, UserProps } from "./type";


//11.	Advanced Generics

// Viết PromiseType<T> để lấy ra kiểu bên trong Promise<…>.
type PromiseType<T> = T extends Promise<infer U> ? U : T;
//Kiểm tra xem Promise có chứa type U hay không, nếu ko thì lấy kiểu DL T

type NumberPromise = Promise<number>;
type ExtractedNumber = PromiseType<NumberPromise>; // ExtractedNumber sẽ là number

//Tạo DeepReadonly<T> để set tất cả thuộc tính lồng nhau thành readonly
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object
    ? T[P] extends Function
      ? T[P]
      : DeepReadonly<T[P]>
    : T[P];
};

interface Person {
  name: string;
  age: number;
  address: {
    street: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  sayHello: () => void;
}

type ReadonlyPerson = DeepReadonly<Person>;

// Sử dụng
const person: ReadonlyPerson = {
  name: "Alice",
  age: 30,
  address: {
    street: "123 Main St",
    city: "New York",
    coordinates: {
      lat: 40.7128,
      lng: 74.006,
    },
  },
  sayHello: () => console.log("Hello!"),
};

// Tất cả các thuộc tính đều readonly, kể cả lồng nhau
person.sayHello(); // Vẫn hoạt động vì function không bị áp dụng readonly

//BT12:
//Tạo class decorator để log khi khởi tạo một class
function logClassCreation(constructor: Function) {
  console.log(`Class ${constructor.name} được khởi tạo`);

  // Ghi lại thời điểm khởi tạo
  const timestamp = new Date().toISOString();
  console.log(`Thời gian khởi tạo: ${timestamp}`);
}

@logClassCreation
class ExampleClass {
  constructor() {
    console.log("Constructor của ExampleClass được gọi");
  }
}

// Khi tạo instance
const instance = new ExampleClass();

//	Viết method decorator để đo thời gian thực thi của phương thức
function timingDecorator<T extends (...args: any[]) => any>(
  target: Object,
  propertyKey: string,
  descriptor: TypedPropertyDescriptor<T>
) {
  const originalMethod = descriptor.value; // Lưu trữ phương thức gốc

  if (originalMethod) {
    // Đảm bảo phương thức gốc tồn tại
    descriptor.value = function (
      this: any,
      ...args: Parameters<T>
    ): ReturnType<T> {
      const start = performance.now(); // Sử dụng performance.now() cho độ chính xác cao
      const result = originalMethod.apply(this, args); // Gọi phương thức gốc
      const end = performance.now();
      const executionTime = end - start; // Thời gian thực thi tính bằng mili giây

      console.log(
        `Phương thức '${propertyKey}' thực thi trong ${executionTime.toFixed(
          4
        )} ms`
      );

      return result;
    } as T; // Ép kiểu lại để đảm bảo kiểu trả về khớp với T
  }

  return descriptor;
}

// Ví dụ sử dụng:
class MyClass {
  @timingDecorator
  public longRunningMethod(delayMs: number): string {
    // Giả lập một tác vụ tốn thời gian
    const start = performance.now();
    while (performance.now() - start < delayMs) {
      // Chờ đợi
    }
    console.log(`Hoàn thành longRunningMethod với độ trễ ${delayMs} ms`);
    return `Dữ liệu xử lý sau ${delayMs} ms`;
  }

  @timingDecorator
  public anotherMethod(a: number, b: number): number {
    console.log(`Thực hiện anotherMethod với a=${a}, b=${b}`);
    return a + b;
  }
}

// Tạo đối tượng và gọi các phương thức
const obj = new MyClass();

console.log("--- Gọi longRunningMethod ---");
const data = obj.longRunningMethod(200); // Trì hoãn 200 ms
console.log(`Kết quả từ longRunningMethod: ${data}\n`);

console.log("--- Gọi anotherMethod ---");
const result = obj.anotherMethod(10, 20);
console.log(`Kết quả từ anotherMethod: ${result}`);

//BT13:	Type Inference & Inference from Context
let color = "blue"; // khai báo color là 1 chuỗi vậy ts sẽ mặc định gán color có kiểu DL string đơn

const numbers = [1, 2, 3, 4, 5];

// Kiểu trả về của callback cũng được suy luận là number.
const doubledNumbers = numbers.map((number) => number * 2);
// doubledNumbers: number[]

// TypeScript biết 'number' là một số.
// Kiểu trả về của callback cũng được suy luận là boolean.
const evenNumbers = numbers.filter((number) => number % 2 === 0);
// evenNumbers: number[] (filter vẫn giữ nguyên kiểu mảng gốc)

// TypeScript biết 'value' là một số
numbers.forEach((value) => {
  console.log(value);
});

function makePair<T, U>(a: T, b: U): [T, U] {
  const newArr = [a, b] as [T, U];
  return newArr;
}
console.log(makePair("car", 2)); //makePair<string, number>(a: string, b: number): [string, number]








//BT:14
namespace CarsNamespace {
  export type Cars = {
    name: string;
    brand: string;
    price: number;
    made_year: number;
  };

  export const myBike: BikeProps = {
    name: "my bike",
    brand: "Merida",
    made_in: "America",
    price: 2500,
  };
}


namespace CarsExtendNamespace {
  export type Cars = {
    name: string;
    brand: string;
    price: number;
    made_year: number;
  };

  export const myInformation: UserProps = {
    name: "John Terry",
    age:22,
    address: "America",
    gender: "female",
  };
}
