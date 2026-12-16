//  	for…in Loop
//  Used to iterate over the keys (properties) of an object.

// Feature	            for...in	    forEach()
// Type	                Loop statement	Array method
// Primarily used for	Objects	        Arrays
// Iterates over	    Enumerable property keys	Array values
// Index type	        String	        Number
// break supported	    Yes	            No
// continue supported	Yes	            No
// Works directly on plain objects	Yes	No
// Returns	            Not applicable	undefined

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// Requirement	                    Recommended
// Iterate over object properties	for...in
// Iterate over array elements	    for...of or forEach()
// Need both array index and value	forEach() or arr.entries() with for...of
// Need break or continue	        for...of
// Need to use await sequentially	for...of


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


