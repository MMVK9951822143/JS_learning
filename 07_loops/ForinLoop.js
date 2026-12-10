let person = {
    name: "Harish",
    age: 30,
    city: "Bangalore"
};

for (const key in person) {
    console.log(key);
    // + ": " + person[key]);
}

for (const key in person) {
    console.log(key + ": " + person[key]);
}


