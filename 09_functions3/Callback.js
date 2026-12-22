// 	Example 1: var Hoisting

// console.log(a);

// var a = 10;

// console.log(a);

//~~~~~~~~~~~~~~~~~~~~~~~~~

// var a;
// console.log(a);

// a = 10;
// console.log(a);

//~~~~~~~~~~~~~~~~~~~~~~~~~

// 	Example 2: let Hoisting

// let age;

// console.log(age);

// age = 25;

// console.log(age);

// // 	Example 3: const Hoisting

// const PI = 3.14;
// console.log(PI);

let a = 100;

{
    let a = 200;
    console.log(a);
    // let a = 200;
}
console.log(a);


