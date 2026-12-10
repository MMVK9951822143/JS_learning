console.clear();

var name = "Vamsi";
var age = 30;
var Sal = 10.20;

// Display variables in the console
console.log("Name:", name);
console.log("Age:", age);
console.log("Salary:", Sal);
console.log("******************************************************************");

var name = "Krishna";
var age = 45;
var Sal = 15.50;

console.log("2nd type of variable declaration - redeclared with var keyword");
console.log("Name:", name);
console.log("Age:", age);
console.log("Salary:", Sal);
console.log("******************************************************************");

/* If we declare the same variable with let keyword then it will throw an error because let is block scoped and we cannot redeclare the same variable in the same scope.

Here it will through an error saying Name has already been declared. 

let name = "Krishna";
let age = 45;
let Sal = 15.50;
*/


let name1 = "Krishna";
let age1 = 45;
let Sal1 = 15.50;

console.log("3rd type of variable declaration - by changing the variable declaration from var to let keyword with new variable names");
console.log("Name:", name1);
console.log("Age:", age1);
console.log("Salary:", Sal1);
console.log("******************************************************************");

