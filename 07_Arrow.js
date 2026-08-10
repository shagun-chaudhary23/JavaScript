const user={
    name="Shagun",
    id=1019,
    price:1000,
    welcomeMessage: function(){
        console.log(`Welcome ${this.name} your ID is ${this.id} and your price is ${this.price}`);
        console/log(this);//{name: 'Shagun', id: 1019, price: 1000, welcomeMessage: ƒ}
    }
}
// So when we have to use the current context of the object we have to use this keyword. 
// This is because the value of this is determined by how a function is called. In this case, the function is called as a method of the user object, so this refers to the user object itself.
user.welcomeMessage();//Welcome Shagun your ID is 1019 and your price is 1000
user.name="Shagun Chaudhary";
user.id=1020;
user.welcomeMessage();//Welcome Shagun Chaudhary your ID is 1020 and your price is 1000 
console.log(this);//{} empty or {window: Window, self: Window, document: document, name: '', location: Location, …} in browser


function one(){
    console.log(this); // when we print this inside a function taht is insid ea node environment then it will give so many values 
    // so in simple words this conatins something that we can access 

    // now lets define a username variable and than try to access it using this 
    const username="abc";
    console.log(this.username);//undefined
    // so we get to know this is not able to access the username variable because it is not a property of the object that this refers to.
    // so this keyword works for objects but not functions
}


/****************************Arrow functions*******************************/
// Arrow functions are a new way to write functions in JavaScript. They are more concise and have a different behavior when it comes to the this keyword. 
// In an arrow function, the value of this is determined by the surrounding context, rather than how the function is called. 
// This means that if you use an arrow function as a method of an object, this will refer to the object itself, just like in a regular function. 
// However, if you use an arrow function as a standalone function, this will refer to the global object (window in browsers, global in Node.js).

const arrowFunction = ()=>{
    let name="Shagun";
    console.log(this);//{}
    console.log(this.name);//undefined
    // so we get to know this is not able to access the name variable because it is not a property of the object that this refers to.
}

// arrow function
const addNum=(num1, num2)=>{
    return num1+num2;
}
console.log(addNum(24,10));//34

// if we wants to make it implicit return then we can do it like this
const addNums=(nums1,nums2)=> (nums1+nums2); //implicit return cause we have only one line of code in the function body
console.log(addNums(24,10));//34

// what if we wants to return an object from an arrow function then we have to wrap the object in parentheses like this
const example={
    name:"Shagun",
    age:21
}
const returnObject=()=>({name:example.name, age:example.age});
console.log(returnObject());//{name: 'Shagun', age: 21}

// **************************Immediately Invoked Function Expression (IIFE)****************************
// An IIFE is a function that is defined and immediately invoked. It is a way to create a new scope and avoid polluting the global scope. 
// The syntax for an IIFE is to wrap the function in parentheses and then invoke it with another set of parentheses.
function chai(){
    console.log("function executed");
};
chai();//function executed

// the function is running immediately because we are calling it right after defining it.
// but to prevent it from being polluted by the global scope we use IIFE
(function abc(){
    console.log("function executed");
})();//function executed
