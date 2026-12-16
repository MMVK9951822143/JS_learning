let name = "Vamsi";
let age = 30;
let isActive = true;
let person = { name: "Vamsi" };
let numbers = [10, 20, 30];

console.log(typeof name);     // "string"
console.log(typeof age);      // "number"
console.log(typeof isActive); // "boolean"
console.log(typeof person);   // "object"
console.log(typeof numbers);  // "object"
console.log(typeof null);     // "object"
console.log(typeof undefined);// "undefined"


numbers = [10, 20, 30];
let today = new Date();
person = { name: "Vamsi" };

console.log(numbers instanceof Array);  // true
console.log(numbers instanceof Object); // true

console.log(today instanceof Date);     // true
console.log(today instanceof Object);   // true

console.log(person instanceof Object);  // true
console.log(person instanceof Array);   // false
