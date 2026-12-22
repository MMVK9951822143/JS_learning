//Normal Function 

function add(a, b) {
    let c = a + b;
    return c;
}

console.log(add(10, 20));

//With Arrow Function
const add1 = (a, b) => {
    console.log("Arrow function Begins");
    let c = a + b;
    console.log("Arrow function Ends");
    return c;
}

console.log(add1(30, 20));