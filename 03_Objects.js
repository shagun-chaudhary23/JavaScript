/*Object can be declared in two ways :- as a Literal or  constructor 
Singleton concept:- when we make the object through constructor then the object that is formed is singleton (one object of a kind)
when we make objects as literals then they are not singleton(have many instances)
*/
// Object Literals

// defining an object using object literal

// Declaring a Symbol
const Sym=Symbol("key 1")//this is a unique key that can be used to access the values of the object

const user={//this is our object  //object.crate=>constructor
    name:"shagun",
    // we use key and values pair , and we can define our keys 
    "college name":"MIT",//if we want to use space in key then we have to use quotes
    //Sym:"myKey1", in this case the key is a string and not a symbol
    [Sym]:"myKey1",//this is a symbol key and we can access the value of this key using the symbol
    age: 20,
    email:"shagun@gmail.com",
    isLoggedIn:false,
    lastLoginDays:["Monday","Friday"]
} 

// to access the values of the object we can use dot notation or bracket notation
console.log(user.name)//shagun
console.log(user["age"])//20
console.log(user["college name"])//MIT   //we cannot acces the key with space in it using dot notation
console.log(user[Sym])//myKey1  //we can access the value of the symbol key using the symbol

// /changing the values of the object entities
user.name="Shagun chaudhary"

// freezing the object 
Object.freeze(user)
// now we cannot change the values of this object 

user.greetings=function(){
    console.log("Hello user");
    
}

console.log(user.greetings);//undefined 
console.log(user.greetings()); //Hello user
console.log(user.greetings); // [function(snonymous)]

user.greetingTwo=function(){
    console.log(`hello user , ${this.name}`);
}
console.log(user.greetingTwo());//hello user , Shagun chaudhary


// Object Constructor / Singleton
const userTwo=new Object() //this is a constructor function that creates an object
console.log(userTwo)//{}  //this is an empty object

// another way to create an object using constructor function
const user3={}
user3.id="abc"
user3.name="Sam"
user3.isLoggedIn=true
console.log(user3)//{id: 'abc', name: 'Sam', isLoggedIn: true}
const regularUser={
    email: "abc@gmai.com",
    fullName: {
        userFullName:{
            firstName:"shagun",
            lastName:"chaudhary"
        }
    }
}
console.log(regularUser.fullName.userFullName.firstName)//shagun
console.log(regularUser.fullName.userFullName); // {firstName: 'shagun', lastName: 'chaudhary'}

// combining two objects using assign operator
const obj1={1: "a", 2:"b"}
const obj2={3:"c", 4:"d"}
const obj3={obj1,obj2}
console.log(obj3)//{obj1: {…}, obj2: {…}}  //this is a nested object
const obj4=Object.assign({},obj1,obj2)//this is a way to combine two objects into one
console.log(obj4)//{1: 'a', 2: 'b', 3: 'c', 4: 'd'}  //this is a single object with all the properties of obj1 and obj2

// most uesed way to combine two objects into one is using spread operator
const obj5={...obj1,...obj2}//this is another way to combine two objects into one using spread operator
console.log(obj5)//{1: 'a', 2: 'b', 3: 'c', 4: 'd'}  //this is a single object with all the properties of obj1 and obj2

// When values comes from the database then we can use the spread operator to combine two objects into one
const userNew=[
    {
        id:1,
        email:"abc@gmail.com",
    },
    {
        id:1,
        email:"abc@gmail.com",
    },
    {
        id:1,
        email:"abc@gmail.com",
    },
    {
        id:1,
        email:"abc@gmail.com",
    },
]//now this array have many objects

userNew[1].id //1

console.log(user3)//{id: 'abc', name: 'Sam', isLoggedIn: true}

console.log(Object.keys(user3))//['id', 'name', 'isLoggedIn']  //this will give us the keys of the object as an array
console.log(Object.values(user3))//['abc', 'Sam', true]  //this will give us the values of the object as an array

console.log(Object.entries(user3))//[['id', 'abc'], ['name', 'Sam'], ['isLoggedIn', true]]  //this will give us the key value pairs of the object as an array of arrays 

console.log(user3.hasOwnProperty("name"))//true  //this will check if the object has the property or not
console.log(user3.hasOwnProperty("age"))//false  //this will check if the object has the property or not


// Object Destructuring
// meaning of destructuring is to break the object into smaller parts and assign them to variables
const course={
    courseName:"JavaScript",
    price: 999,
    trainer: "Shagun"
}

course.courseName //JavaScript

// another helpful way to access the values of the object is using destructuring
const{trainer,price,courseName}=course //this is called destructuring of object
console.log(trainer)//Shagun
console.log(price)//999
console.log(courseName)//JavaScript

// we can even change the variable names while destructuring
const{courseName:course}=course
console.log(course)//JavaScript  //this is the value of courseName but we have changed the variable name to course
