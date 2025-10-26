// Important Javascript Fundamentals
// 1. Variables
// 2. Functions
// 3. Object Arrays
// 4. Conditionals
// 5. Loops
// 6. Callbacks/Promises
// 7. Modules
// 8. HTTP Basics

//Basic Javascript Syntax
// 1. Variable Declaration
const name = "David"
let age = "20"

console.log(name)
console.log(age)
console.log(`he is ${name} and ${age} years old`)

//Use functions
function greet(){
    console.log("Hello TechCrush")
}

//A function does not work unless you call it out
greet()

const user = {name: "John", age: 20}; //objects uses curly brackets
//assessing objects
console.log(user.name)

const colors = ["red", "blue", "green"]; //arrays use block brackets
console.log(colors[1])

console.log(user)
console.log(colors)

//Control flow
//if... else statements.
//console.log means to print
var myAge = 10

if (myAge > 18){
    console.log("Adult")
}else{
    console.log("Minor")
}

//Loops (for, while)
for (let i=0; i < 5; i++){
    console.log(i)
}

//Functions and Arrow Functions
//Normal function
function add(a, b){
    return a + b
}

console.log(add(20, 50))

//Arrow function (es6)
const multiply = (a, b) => a * b
console.log(multiply(10, 10))

//Callbacks, Promises and Async/Awaits
//callback example
setTimeout(() => {
    console.log("Hello after 2 seconds")
}, 2000)
setTimeout(() => {
    console.log("Hello after 1 seconds")
}, 1000)

//Promise example
const promise = new Promise((resolve)=>
resolve("Done"))
promise.then((result) =>
console.log(result))

//Async/Await example
async function greetMe(){
    const message = await Promise.resolve("Hello Async");
    console.log(message)
}

greetMe()