let arr = [10, 20, 30, 40, 50];
//            0   1   2   3   4

let i = 0
console.log(i + "   " + arr[i]); // 10

i = i + 1 //1
console.log(i + "   " + arr[i]); // 20

i = i + 1 // 2
console.log(i + "   " + arr[i]); // 30

i = i + 1 //3
console.log(i + "   " + arr[i]); // 40

i = i + 1 //4
console.log(i + "   " + arr[i]); // 50

//Post increment 
i = 0;
console.log(i + "   " + arr[i++] + "   " + i); //10

//Pre increment 
i = 0;
console.log(i + "   " + arr[++i] + "   " + i); //10



