"use strict";
//BT 1 Kieu DL va bien
let message = "BT kieu du lieu & bien";
const age = 23;
const any = "2576@358";
const unknown = 2244;
function getSum(a, b) {
    let sum = a + b;
    return sum;
}
console.log("Tong cua ham bang: ", getSum(2, 8));
//BT2: Viet ham tinh giai thua.
function getFactorial(a) {
    let result = 1;
    for (let index = 2; index <= a; index++) {
        result = result * index;
    }
    return result;
}
console.log(getFactorial(5), "Giai thua cua 5 ");
function getSumOfArray(arr) {
    //   let result = 5;
    //   arr.forEach((item) => {
    //     result += item;
    //   });
    let result = arr.reduce((total, value) => total + value, 0);
    return result;
}
console.log("Tong cua arr:", getSumOfArray([1, 3, 5, 6]));
function move(dir) {
    console.log("Direction is: ", dir);
}
move("up");
function getLength(value) {
    if (typeof value === "string") {
        return value.trim().split("").length;
    }
    else if (Array(value)) {
        const totalLength = value.reduce((sum, str) => {
            return sum + str.length;
        }, 0);
        return totalLength;
    }
}
console.log(getLength(["Yamaha", "Mazda"])); //out put: 11
console.log(getLength("Day la chuoi duoc lay length")); // out put: 28
//BT4
function getTuple([a, b, c]) {
    let arr = [a, b, c];
    arr.reduce((sum, str) => {
        console.log(str);
        return sum;
    }, "");
}
getTuple([1, "Trang", true]); //out put : 1 Trang true
var Color;
(function (Color) {
    Color[Color["Red"] = 0] = "Red";
    Color[Color["Green"] = 1] = "Green";
    Color[Color["Blue"] = 2] = "Blue";
})(Color || (Color = {}));
function convertEnumToString() {
    const values = Object.values(Color);
    console.log(values);
    const strings = values.filter((results) => typeof results === "string");
    strings.forEach((item) => console.log(item));
}
convertEnumToString(); // out put : Red Green Blue
function greet(p) {
    return "Hello I am " + p.name + " and " + p.age + "years old!";
}
const Me = {
    name: "An",
    age: 22
};
console.log("greet: ", greet(Me));
