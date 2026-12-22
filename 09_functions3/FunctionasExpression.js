// Normal function declaration

function getEmployeeName(employee) {
    console.log(employee.name);
    console.log(employee.age);
    console.log(employee.Gender);
    return employee;
}

let obj1 = {
    name: "Vamsi",
    age: 47,
    Gender: "Male"
};

console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log(getEmployeeName(obj1));
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Function as an expression (stored in a const)

const getEmployeeName1 = function (employee) {
    console.log(employee.name);
    console.log(employee.age);
    return employee;
};

obj1 = { name: "Trinadh", age: 47, Gender: "Male" };
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log(getEmployeeName1(obj1));
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");

// Arrow Function as an expression (stored in a const)

const getEmployeeName3 = (employee) => {
    console.log("Arrow Function Starts");
    console.log(employee.name);
    console.log(employee.age);
    console.log("Arrow Function Ends");
    return employee;
}
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log(getEmployeeName3(obj1));
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");