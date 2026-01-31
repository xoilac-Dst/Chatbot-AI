"use strict";
//BT6: Optional & Readonly Properties
const getDefaultTimeout = (value) => {
    if (!value.timeout) {
        value.timeout = 6;
    }
    return value;
};
const Link = {
    url: "https://example.com",
};
console.log("khong khoi tao timeout", getDefaultTimeout(Link)); //output: {url: 'https://example.com', timeout: 6}
//Định nghĩa mảng readonly string[] và thử thay đổi giá trị
const MotobikeArray = ["Honda", "Yamaha", "Vinfast"];
// MotobikeArray[0] = "Changed Value"; //Index signature in type 'readonly string[]' only permits reading.
//BT7: Generics cơ bản
function identity(arg) {
    return arg;
}
console.log(identity([1, 2, 3])); // output: [1, 2, 3]
class Stack {
    constructor() {
        this._things = [];
    }
    push(item) {
        this._things.push(item);
    }
    pop() {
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
console.log(' xóa item', myStack.pop());
console.log('Phần tử trên cùng', myStack.peek());
console.log('Ngăn xếp sau khi xóa: ', myStack);
//BT8:	Type Guards và Type Assertions
function isNumber(x) {
    if (typeof x === "number") {
        console.log('x is a number: ', x);
    }
    else {
        console.log('x is not a number: ', x);
    }
}
isNumber(9); // x is a number
const input = document.getElementById("username");
console.log(input.value);
