/* if 
if(condition){
 code to be executed if condition is true
}

if(2=="2")// will return true because the value is the same
but the type is different
so use === to check for both value and type
*/

// if else
const age = 20;
if(age >= 18){
    console.log("You are an adult");
}else{
    console.log("You are a minor");
}

//else if
const score = 85;
if(score >= 90){
    console.log("You got an A");
}else if (score >= 70){
    console.log("You got a B");
}else if (score >= 50){
    console.log("You got a C");
}else{
    console.log("You failed");
}

// && is and operator
// || is or operator
// ! is not operator


/*************************************Switch Statement*************************************/
switch(key){
    case value1:
        // code to be executed if key === value1
        break;
    case value2:
        // code to be executed if key === value2
        break;
    default:
        // code to be executed if key doesn't match any case
}

// example
const fruit = "apple";
switch(fruit){
    case "apple":
        console.log("You chose apple");
        break;
    case "banana":
        console.log("You chose banana");
        break;
    default:
        console.log("You didn't choose a fruit");
}

// example 2
const day = 1;
switch(day){
    case 1:
        console.log("It's Monday");
        break;
    case 2:
        console.log("It's Tuesday");
        break;
    case 3:
        console.log("It's Wednesday");
        break;
    default:
        console.log("It's not a weekday");
}


// truthy and falsy values
// falsy values are values that are considered false when evaluated in a boolean context
// falsy values are: false, 0, "", null, undefined, NaN , -0 , BigInt(0n)
// truthy values are values that are considered true when evaluated in a boolean context
// truthy values include: true, 1, "hello", {}, [], function(){}

// Nullish Coalescing Operator (??) is used to provide a default value when the left-hand side is null or undefined
const name = null;
const defaultName = "Guest";
const displayName = name ?? defaultName;
console.log(displayName); // Output: "Guest"


// Ternary Operator (?:) is a shorthand for if-else statements
// Syntax: condition ? valueIfTrue : valueIfFalse
const isLoggedIn = true;
const message = isLoggedIn ? "Welcome back!" : "Please log in.";
console.log(message); // Output: "Welcome back!"