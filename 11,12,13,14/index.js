"use strict";
//11.	Advanced Generics
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
// Sử dụng
const person = {
    name: "Alice",
    age: 30,
    address: {
        street: "123 Main St",
        city: "New York",
        coordinates: {
            lat: 40.7128,
            lng: 74.0060,
        },
    },
    sayHello: () => console.log("Hello!"),
};
// Tất cả các thuộc tính đều readonly, kể cả lồng nhau
person.sayHello(); // Vẫn hoạt động vì function không bị áp dụng readonly
//BT12:
//Tạo class decorator để log khi khởi tạo một class
function logClassCreation(constructor) {
    console.log(`Class ${constructor.name} được khởi tạo`);
    // Ghi lại thời điểm khởi tạo
    const timestamp = new Date().toISOString();
    console.log(`Thời gian khởi tạo: ${timestamp}`);
}
let ExampleClass = class ExampleClass {
    constructor() {
        console.log('Constructor của ExampleClass được gọi');
    }
};
ExampleClass = __decorate([
    logClassCreation,
    __metadata("design:paramtypes", [])
], ExampleClass);
// Khi tạo instance
const instance = new ExampleClass();
//	Viết method decorator để đo thời gian thực thi của phương thức
function timingDecorator(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value; // Lưu trữ phương thức gốc
    if (originalMethod) { // Đảm bảo phương thức gốc tồn tại
        descriptor.value = function (...args) {
            const start = performance.now(); // Sử dụng performance.now() cho độ chính xác cao
            const result = originalMethod.apply(this, args); // Gọi phương thức gốc
            const end = performance.now();
            const executionTime = end - start; // Thời gian thực thi tính bằng mili giây
            console.log(`Phương thức '${propertyKey}' thực thi trong ${executionTime.toFixed(4)} ms`);
            return result;
        }; // Ép kiểu lại để đảm bảo kiểu trả về khớp với T
    }
    return descriptor;
}
// Ví dụ sử dụng:
class MyClass {
    longRunningMethod(delayMs) {
        // Giả lập một tác vụ tốn thời gian
        const start = performance.now();
        while (performance.now() - start < delayMs) {
            // Chờ đợi
        }
        console.log(`Hoàn thành longRunningMethod với độ trễ ${delayMs} ms`);
        return `Dữ liệu xử lý sau ${delayMs} ms`;
    }
    anotherMethod(a, b) {
        console.log(`Thực hiện anotherMethod với a=${a}, b=${b}`);
        return a + b;
    }
}
__decorate([
    timingDecorator,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", String)
], MyClass.prototype, "longRunningMethod", null);
__decorate([
    timingDecorator,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Number)
], MyClass.prototype, "anotherMethod", null);
// Tạo đối tượng và gọi các phương thức
const obj = new MyClass();
console.log("--- Gọi longRunningMethod ---");
const data = obj.longRunningMethod(200); // Trì hoãn 200 ms
console.log(`Kết quả từ longRunningMethod: ${data}\n`);
console.log("--- Gọi anotherMethod ---");
const result = obj.anotherMethod(10, 20);
console.log(`Kết quả từ anotherMethod: ${result}`);
//BT13:	Type Inference & Inference from Context
let color = 'blue'; // khai báo color là 1 chuỗi vậy ts sẽ mặc định gán color có kiểu DL string đơn
const numbers = [1, 2, 3, 4, 5];
// Kiểu trả về của callback cũng được suy luận là number.
const doubledNumbers = numbers.map(number => number * 2);
// doubledNumbers: number[]
// TypeScript biết 'number' là một số.
// Kiểu trả về của callback cũng được suy luận là boolean.
const evenNumbers = numbers.filter(number => number % 2 === 0);
// evenNumbers: number[] (filter vẫn giữ nguyên kiểu mảng gốc)
// TypeScript biết 'value' là một số
numbers.forEach(value => {
    console.log(value);
});
