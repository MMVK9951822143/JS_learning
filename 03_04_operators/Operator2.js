//Operator - typeof  and instanceof 

let name = "trinadh";
let age = 30;
let isActive = true;


console.log("Name: " + name + ", Type: " + typeof name);

console.log("Age: " + age + ", Type: " + typeof age);

console.log("Is Active: " + isActive + ", Type: " + typeof isActive);

// console.log(typeof name);      // "string"
// console.log(typeof age);       // "number"
// console.log(typeof isActive);  // "boolean"
// console.log(typeof {});        // "object"
// console.log(typeof []);        // "object"
// console.log(typeof function(){}); // "function"


let arr = [1, 2, 3];
let date = new Date();

console.log(arr);
console.log("Is Array: " + (arr instanceof Array));   // true


console.log(arr + "\tIs Array: " + (arr instanceof Array));   // true

console.log(date);
console.log(date + "\tIs Date: " + (date instanceof Date));  // true
