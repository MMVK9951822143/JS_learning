function example() {
    // var → Function Scope
    //The ENTIRE function is one scope for var

    let y = 200;
    const C = 3000;

    if (true) {
        var x = 10;   // Same scope as function
        let y = 20;   // Only inside this if block
        console.log(y);

        const C = 3;
        console.log(C);
    }


    console.log(x);   // 10 (var is function scoped, still accessible)
    console.log(y);    // Error! (let is block scoped, not accessible here)


    console.log(C);
}

example();
