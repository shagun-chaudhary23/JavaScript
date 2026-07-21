/***********Operations************** */
let value=3
let negValue= -value
console.log(negValue);

console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2**3);
console.log(2/3);
console.log(2%3);

let str1="Shagun"
let str2=" Chaudhary"

let str3=str1+str2
console.log(str3) //Shagun Chaudhary

// Complex problem
console.log("1"+2); //12
console.log(1+"2"); //12
console.log("1"+2+2); //122
console.log(1+2+"2"); //32

// tricky conversion but one should not use them 
console.log(+true); //1
console.log(+""); //0

// Assignment operator  (but should not write in such a way)
let num1, num2, num3
num1=num2=num3=2+2

// pre and post fix operator 
let gameCounter=100
gameCounter++;
console.log(gameCounter); //101


/*************************************Conparison******************************************* */
console.log(2>1); //true
console.log(2>=1); //true
console.log(2<1); //false
console.log(2==1); // false
console.log(2!=1); //true

// Problem occurs when we compare two different datatypes
console.log("2">1); //true
console.log("02">1); //true
// here although the answer is correct this time but it does not give correct predictable result 
// hence we should not compare two different datatypes

console.log(null>0); //false
console.log(null==0); //false
console.log(null>=0); //true

// so we can see confusion occurs , same type of confusion willl occur with undefined 
// it will give false for all comparison
console.log(undefined>0); //false
console.log(undefined==0); //false
console.log(undefined>=0); //false 
console.log(undefined<0);//false
 
//=== is  Strict check , that it does not only check the value but also the datatype 
console.log("2"==2);//true
console.log("2"===2);// false


