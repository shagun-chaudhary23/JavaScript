/*************************** Numbers ***************************/

const score=500; //this way the js automatically decides that the type of this variable is number and stores it in stack memory
console.log(score); //500

const score1= new Number(100); //this way we are creating a number object and it is stored in heap memory
// and we are explicitly telling js that this is a number 
console.log(score1); //[Number: 100]

console.log(score1.toString()); //100 but now the typeOf of sccore 1 is string
console.log(score1.toFixed(2)); //100.00 this for the precision value 
console.log(score1.toString().length()); //3
 
const score2= 179.823456789;
console.log(score2.toPrecision(4)); //179.8 this is for the precision value and it will round off the number to 4 digits
console.log(score2.toPrecision(3)); //180
console.log(score2.toPrecision(2)); //1.8e+2 this is scientific notation

const score3=1000000;
console.log(score3.toLocaleString()); //1,000,000 US locale formatting
console.log(score3.toLocaleString('en-IN'));//10,00,000 Indian locale formatting


/******************************Maths*********************************/

console.log(Math); 

console.log(Math.abs(-5)); //5

console.log(Math.round(4.7)); //5

console.log(Math.floor(4.7)); //4

console.log(Math.ceil(4.7)); //5

console.log(Math.min(4,5,6,7,8)); //4

console.log(Math.max(4,5,6,7,8)); //8

console.log(Math.random()); //this will give a random number between 0 and 1 but not including 1

console.log(Math.random()*10); //this will give a random number between 0 and 10 but not including 10

console.log(Math.floor(Math.random()*10)); //this will give a random number between 0 and 9 but not including 10

console.log(Math.pow(2,3)); //8 this is 2 raised to the power 3

console.log(Math.sqrt(16)); //4 this is the square root of 16

const min=10
const max=20
// console.log(Math.random()*(max-min+1))
console.log(Math.floor(Math.random()*(max-min+1))+min); //this will give a random number between 10 and 20 but not including 20
