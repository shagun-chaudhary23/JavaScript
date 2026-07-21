const name ="Shagun"
const repoCount=20
//old not so good method 
console.log(name+repoCount);
//new and good way
console.log("Hello my name is ${name} and my repo count is ${repoCount}");
//one more way 
const gameName= new String('Shagun-mini') //using as object 
//how gameName is a key value pai such as 0th index is S
console.log(gameName[0]); //S
// we can also access the prototype
console.log(gameName.__proto__); //{}  this looks as empty but it is not , we can check is properly by the console log

//we can directly access the objects methods 
console.log(gameName.length); //6
console.log(gameName.toUpperCase()); // SHAGUN , but teh original string does not change cause String is Primitive so stored in stack
console.log(gameName.charAt(3)); //g
console.log(gameName.indexOf('n')); //5

const newString= gameName.substring(0,4) // so the substring will be from index 0 to 3 , end point is number -1 , here 4-1 =3
console.log(newString); //Shag as s=0 ; g=3

const anotherString=gameName.slice(0,4); 
console.log(anotherString);//shag
   
//but in slice we can pass negative numbers , for example in Shagun-minifluff , f is at index 15 or -1  , S is a 0 or -15

console.log (gameName.slice(-4,10));//min
console.log(gameName.substring(-4,0));// empty string , because substring does not accept negative numbers

// trim method
const newString1="  Shagun  " //we do not want this extra space so to remove this we use trim 
console.log(newString1.trim()); //Shagun

const url="https://hitesh.comm/hitesh%20choudhary"
// now we want to rplace the %20 with the space so we use replace method
console.log(url.rplace('%20',"")); //https://hitesh.comm/hitesh%20choudhary

// now if we want to know that a particular string is present in the main string or not we can use includes method
console.log(url.includes('hitesh')); //true

// now we wwant to split the string into an array of strings based on a particular character or word we can use split method
const Sring2="Shagun is in 3rd year of college"
console.log(String2.split(" ")); //['Shagun', 'is', 'in', '3rd', 'year', 'of', 'college']
