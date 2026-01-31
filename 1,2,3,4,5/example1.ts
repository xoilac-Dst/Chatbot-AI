//BT 1 Kieu DL va bien
let message: string = "BT kieu du lieu & bien";
const age: number = 23;
const any: any = "2576@358";
const unknown: unknown = 2244;

function getSum(a: number, b: number): number {
  let sum = a + b;
  return sum;
}
console.log("Tong cua ham bang: ", getSum(2, 8));

//BT2: Viet ham tinh giai thua.
function getFactorial(a: number) {
  let result = 1;
  for (let index = 2; index <= a; index++) {
    result = result * index;
  }
  return result;
}
console.log(getFactorial(5), "Giai thua cua 5 ");

function getSumOfArray(arr: number[]) {
  //   let result = 5;
  //   arr.forEach((item) => {
  //     result += item;
  //   });
  let result = arr.reduce((total, value) => total + value, 0);
  return result;
}
console.log("Tong cua arr:", getSumOfArray([1, 3, 5, 6]));

//BT3:
type Direction = "up" | "down" | "left" | "right";
function move(dir: Direction) {
  console.log("Direction is: ", dir);
}

move("up");

function getLength(value: string | string[]) {
  if (typeof value === "string") {
    return value.trim().split("").length;
  } else if (Array(value)) {
    const totalLength = value.reduce((sum, str) => {
      return sum + str.length;
    }, 0);
    return totalLength;
  }
}

console.log(getLength(["Yamaha", "Mazda"])); //out put: 11

console.log(getLength("Day la chuoi duoc lay length")); // out put: 28

//BT4
function getTuple([a, b, c]: [number, string, boolean]) {
  let arr = [a, b, c];
  arr.reduce((sum, str) => {
    console.log(str);
    return sum;
  }, "");
}
getTuple([1, "Trang", true]); //out put : 1 Trang true

enum Color {
  Red,
  Green,
  Blue,
}

function convertEnumToString() {
  const values = Object.values(Color);
  console.log(values);
  const strings = values.filter((results) => typeof results === "string");

  strings.forEach((item) => console.log(item));
}

convertEnumToString(); // out put : Red Green Blue

//BT 5: Interface và Type Alias
interface Person {
  name: string;
  age: number;
}

function greet(p: Person): string {
  return "Hello I am " + p.name + " and " + p.age + " years old!";
}

const Me = {
  name: "An",
  age: 22,
};
console.log("greet: ", greet(Me));






type Point = { x: number; y: number };
interface Point2 {
  x: number;
  y: number;
}

//Interface có thể merge còn Type thì không
//Example:
interface Point2 {
  z: number;
}
const LocationExample: Point2 = {
  x: 1,
  y: 3,
  z: 7,
};

//Type có thể sử dụng được với "Computed Properties" còn interface thì không
type keys = "x" | "y";
type Shape = {
  [key in keys]: number;
};
const Point3: Shape = {
  x: 4,
  y: 9,
};

//interface có thể kế thừa
interface Point3 extends Point2 {
  x_y: number;
}

const MyLocationExample: Point3 = {
  x: 3,
  y: 6,
  z: 9,
  x_y: 9,
};

//tuples type
type Tuple = [number, number];

interface ITuple {
  0: number;
  1: number;
}

// [1, 2, 3] as Tuple;  Conversion of type '[number, number, number]' to type '[number, number]' may be a mistake

[1, 2, 3] as ITuple; // Ok

//Type có Unions type còn interface thì không
type Point4 = 4 | 6