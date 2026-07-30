console.log("S");
console.log("H");
console.log("A");
console.log("G");
console.log("U");
console.log("N");
// now using function
function sayName() {
    console.log("S");
    console.log("H");
    console.log("A");
    console.log("G");
    console.log("U");
    console.log("N");
}
sayName(); // calling the function , it will print the name "SHAGUN" in the console

// add two numbers

function addTwoNumbers(num1, num2) { //these num1 , num2 are called parameters of the function, they are used to pass values to the function when it is called.
    return num1 + num2;
}
// in js you don't need to specify the return type of the function, it will automatically return the value of the last statement in the function.
console.log(addTwoNumbers(5, 10)); // 15
// while calling the the value or variables passed to the function are called arguments, here 5 and 10 are the arguments passed to the function addTwoNumbers.
console.log(addTwoNumbers("3", "4")); // 34, because + operator is overloaded in js, it will concatenate the strings if both operands are strings
console.log(addTwoNumbers(5, "10")); // 510, because + operator is overloaded in js, it will concatenate the strings if one of the operands is a string
console.log(addTwoNumbers(5,null)); // 5, because null is converted to 0 in arithmetic operations

// we can also store the value of a fucntion in a variable and then call the function using that variable
let sum = addTwoNumbers(5, 10);
console.log(sum); // 15


function loginUserMessage(username){
    return `${username} has logged in successfully`;
}
console.log(loginUserMessage("Shagun")); // Shagun has logged in successfully

console.log(loginUserMessage()); // undefined has logged in successfully


function loginUserMessage1(username ){
    if(!username){ // if(!username)is same as if(username === undefined || username === null || username === "")
        return "Please provide a username";
    }
    return `${username} has logged in successfully`;
}

// we can also set default values for the parameters of a function, if the value is not passed to the function then the default value will be used.
function loginUserMessage2(username = "Guest"){
    return `${username} has logged in successfully`;
}

// when we don't know how many parameters i need to pass to a function, we can use rest parameters, it will store all the parameters passed to the function in an array.
function calculateCartPrice(num1){
    return num1;
}
console.log(calculateCartPrice(100, 200, 300)); // 100, because only the first parameter is used in the function

// so we use rest operator to store all the parameters in an array, so that we can use them in the function.
function calculateCartPrice1(...num1){
    console.log(num1); // [100, 200, 300];
}
calculateCartPrice1(100, 200, 300);//[100, 200, 300]

function valueOfCart(num1, num2 ,...num3){
    return num3;
}
console.log(valueOfCart(100, 200, 300, 400, 500)); // [300, 400, 500], because the first two parameters are used in the function and the rest are stored in an array using rest operator.

const user={
    username:"JS Master",
    price: 100,
}
// passing object to the fucntion 
function handleObject(obj){
    console.log(`Username is ${obj.username} and price is ${obj.price}`);
}
handleObject(user); //Username is JS Master and price is 100
// but if we write prices instead of price in the function then it will give undefined because the property name is price not prices.
// then the output will :- be Username is JS Master and price is undefined
// So we need to check type safety using typeof operator in the function to check if the property exists in the object or not.
function handleObject1(obj){
    if(typeof obj.username === "undefined" || typeof obj.price === "undefined"){
        return "Please provide valid object with username and price";
    }
    return `${obj.username} has price ${obj.price}`;
}

// we can also pass the object difrectly to the function without storing it in a variable, but we need to make sure that the object is valid and has the required properties.
console.log(handleObject1({username:"JS Master", price: 100})); // JS Master has price 100


// Passing array to the function
const arr=[1,2,3,4,5];
function handleArray(arr){
    console.log(`The array is ${arr}`);
    console.log(`The first element of the array is ${arr[0]}`);
}
handleArray(arr); // The array is 1,2,3,4,5
// we can also pass the array difrectly to the function without storing it in a variable, but we need to make sure that the array is valid and has the required elements.
handleArray([1,2,3,4,5]); // The array is 1,2,3,4,5  1
