let a=10;
const b=20;
var c=30;
// {} is a block scope, so the variables declared inside the block scope are not accessible outside the block scope.
if(true){
    let d=40;
    const e=50;
    var f=60;
}
// d, e, f are not accessible outside the block scope, so the following lines will throw an error
console.log(d); // ReferenceError: d is not defined
console.log(e); // ReferenceError: e is not defined
console.log(f); // 60, because var is function scoped, so it is accessible outside the block scope

// we avoid using var because it is function scoped and can lead to unexpected behavior, instead we use let and const which are block scoped and provide better scoping rules.

if(true){
    var c=70; // this will override the value of c declared outside the block scope, because var is function scoped and not block scoped.
    let a=100; // this will not override the value of a declared outside the block scope, because let is block scoped.
    const b=200; // this will not override the value of b declared outside the block scope, because const is block scoped.
}
console.log(c); // 70, because var is function scoped and not block scoped, so it overrides the value of c declared outside the block scope.
console.log(a); // 10, because let is block scoped and does not override the value of a declared outside the block scope.
console.log(b); // 20, because const is block scoped and does not override the value of b declared outside the block scope.



// nested scopes
function one(){
    const username="Shagun";
    function two(){
        const surname="Chaudhary";
        console.log(username);// Shagun, because username is declared in the outer scope and is accessible in the inner scope.
    }
    console.log(surname); // ReferenceError: surname is not defined, because surname is declared inside the function two and is not accessible outside the function two.
    two(); //shagun 
}
one(); //error on line 35 


/**************interesting *************************/
function addone(num1){
    return num1+1;
}

// functions as expressions, we can store the function in a variable and then call the function using that variable.
const addTwo=function(num1){
    return num1+2;
}
console.log(addTwo(5));//7

console.log(addone(5));//6



// *********************************** APIs *************************************
// Concept of APIs (Application Programming Interfaces) in JavaScript
// APIs are a set of functions and procedures that allow the creation of applications which access the features or data of an operating system, application, or other service.
// In simple words, APIs are a way for different software applications to communicate with each other. They define the methods and data formats that applications can use to request and exchange information.

// values comes in json format and we can use APIs to fetch data from the server and display it on the client side.

/*
{
    name:"Shagun",
    age: 20,
}
// this is how json data looks like 
*/

// sometimes we get APIs in Array format
[
    {},
    {},
    {}
]

// we have atool json formatter which can format the json data in a readable format and we can use it to understand the data better. 
// we can use this tool to format the json data and then we can use it in our code.