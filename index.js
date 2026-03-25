//Hoisting is JavaScript’s default behavior of moving declarations to the top of their scope before execution.

console.log(x); // undefined
var x = 5;
//What actually happens internally:
// var x;
// console.log(x); // undefined
// x = 5;
//function declaration 
greet(); // Works

function greet() {
  console.log("Hello");
}