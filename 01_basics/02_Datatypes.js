"use strict" ;// it will now treat all JS code as newer version 

// alert(3+3) //we are using node.js , not browser

// always make sure that the code readability should be high 

let name="shagun" //string
let age=20 //age
let isLoggedIn= false //boolean

//number=>22 to power53 (range od number datatype)
//bigint for number greaater than the number datatype range 
//string is used in '' or ""
//boolean => false/true
//null is a datatype but also a stand alone value 
//undefined=> value has not be assigned or defined
// null represend that it is empty , we can define something as null to represent that it is defined but empty 
// symbol => to find uniqueness mostly will see in react 

// object will cover later in the series / notes

console.log(typeof"shagun");  // will print string 
//typeof prints the datatype 
console.log(typeof undefined); // will print undifined cause it is a type in itself
console.log(typeof null ) ; // this will print object , cause type of null is object or can say null is object 



/*******************************  DataType Conversion **********************************************************/
// JS is dynamically Typed language 
/*converting to Number  */

let score="33"

//console.log(typeof score); //number

let valueInNumber = Number(score)
//console.log(typeof valueInNumber);

// "33"=>33
// "33abc"=>NaN  but type of NaN  is number type
// true => 1;
// false => 0;

/*converting to Boolean */

let isLoggedIn = 1
let booleanIsLoggedIn= Boolean(isLoggedIn)
//console.log(booleanLoggedIn); 

// 1=> true
// 0=> false
// ""=> false
// "shagun"=>false


/*converting to String */

let number=33
let stringNumber=String(number)
console.log(stringNumber);  

// 33=>"33"
// null=>"null"
//abc3=>error
//undefined=>"undefined"
//true, false=>"true ", "false"


//datatype summary
/*It is mainly divided into two types:- Primitive and Non Primitive 
difference is done based on how the data is being stored in memory and how they can be accessed 

1. Primitive Datatypes:-
They are in 7 types:
1. String
2. Number 
3. Boolean 
4. Null 
5. Undefined 
6. BigInt (so very big vaalues or scientific values )
7. Symbol (it is used to make any value unique)



2.Non Primitive Or Refenence Datatypes:
those whose reference can be allocate din the memory directly 
1. Array 
2. Objects 
3. Functions 

const heros =["abc", "shagun", "gnz"] this is array type

// anything under { } is object 
{
    name : "shagun"
    age: 20
}
OR
let myObj={
    name : "shagun"
    age: 20
}

// function , here using variable way 
 const myFunction = function(){
     console.log("Hello World")
 }
*/

