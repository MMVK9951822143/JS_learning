//Arrow functions

// const Var1 = function add(a, b) {
//     console.log(a + b);
// }

const Var1 = (a, b) => {
    console.log(a);
    console.log(b);
    console.log(a + b);
}

//Var1(20, 30);

const Var2 = (a, b) => { console.log(a + b); console.log(a); console.log(b); }

console.log(Var2(10, 20));

console.log(((a, b) => { console.log(a * b); console.log(a); console.log(b); })(10, 20));

//doubt why undefined is comng here...
