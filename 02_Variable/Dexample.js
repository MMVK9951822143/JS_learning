// function test(a, b = 10) {
//     return a + b;
// }

// console.log(test(5));


// var a = 10; 	// Global Scope
// console.log(a);

// var a = 20; 	// Global Scope
// console.log(a);

// var a = 30; 	// Global Scope
// console.log(a);

let b = 10; 	// Global Scope
console.log(b); //print 10

if (true) {
    let b = 30;     // if not declared here output is getting changed.
    // var b = 30;      // giving error message here
    console.log(b);
}
console.log(b);

b = b + b;
console.log(b);

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~


var d;
d = 200; 	// Global Scope
console.log(d); //print 10

if (true) {
    let d = 600;     // 
    console.log(d);
}

// var c = 20; 	// Global Scope
// console.log(c);

var d = d + d;
console.log(d); 