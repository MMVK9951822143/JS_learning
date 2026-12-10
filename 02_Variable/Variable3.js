
// var example and Re declaration 
var name = "Vamsi";
var name = "Krishna"; // Redeclaration allowed

console.log("var name:", name + " " + name); // Output: Krishna Krishna

// let example
let age = 30;
// let age = 35; // Error: Cannot redeclare a let variable

age = 31; // Reassignment allowed

console.log("let age:", age);

// Scope example
if (true) {
    var city = "Hyderabad";
    let country = "India";

    console.log("\nInside block:");
    console.log(city);      // Accessible
    console.log(country);   // Accessible
    console.log("Inside block end:\n");
}

console.log("\nOutside block:");
console.log(city);          // Accessible because var is function-scoped
console.log(country);    // Error because let is block-scoped
