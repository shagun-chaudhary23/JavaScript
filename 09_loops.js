// for loop
for(let i=0;i<10;i++){
    console.log(i);
}


for(let i=0;i<10;i++){
    if(i%2 === 0){
        console.log(i + " is even");
    }else{
        console.log(i + " is odd");
    }
}


// nested for loop
for(let i=0;i<3;i++){
    for(let j=0;j<3;j++){
        console.log(i);
    }
}

let myArray = [1,2,3,4,5];
for(let i=0;i<myArray.length;i++){
    console.log(myArray[i]);
}
//output: 1,2,3,4,5

// break and continue 
// example of break
for(let i=0;i<10;i++){
    if(i === 5){
        break;
    }
    console.log(i);
}// output: 0,1,2,3,4

// example of continue
for(let i=0;i<10;i++){
    if(i === 5){
        continue;
    }
    console.log(i);
}// output: 0,1,2,3,4,6,7,8,9\

// so in short break will stop the loop and continue will skip the current iteration and move to the next one.

// while loop
while(condition){
    // code to be executed
}
// example
while(true){
    console.log("This will run forever");
}

// example 2
let i = 0;
while(i<10){
    console.log(i);
    i++;
}

// do while loop
do{
    // code to be executed
}while(condition);

// example
let j = 0;  
do{
    console.log(j);
    j++;
}while(j<10);

// for of loop
const arr=[1,2,3,4,5];
for(const val of arr){
    console.log(val);
}// output: 1,2,3,4,5
const str = "Hello";
for(const char of str){
    console.log(char);
}// output: H,e,l,l,o

// Maps
const myMap = new Map();
myMap.set("key1", "value1");
myMap.set("key2", "value2");
myMap.set("key3", "value3");
console.log(myMap); // output: Map(3) { 'key1' => 'value1', 'key2' => 'value2', 'key3' => 'value3' }
for(const [key, value] of myMap){
    console.log(key + " = " + value);
}// output: key1 = value1, key2 = value2, key3 = value3

for(const key of myMap.keys()){
    console.log(key);
}// output: key1, key2, key3
for(const value of myMap.values()){
    console.log(value);
}// output: value1, value2, value3

for(const value of myMap){
    console.log(value);
}// output: [ 'key1', 'value1' ], [ 'key2', 'value2' ], [ 'key3', 'value3' ]



// for in loop
const myArray2 = [1,2,3,4,5];
for(const index in myArray2){
    console.log(index + " = " + myArray2[index]);
}// output: 0 = 1, 1 = 2, 2 = 3, 3 = 4, 4 = 5

// Object 
const myObj = {
    name: "John",
    age: 30,
    city: "New York"
}
for(const key in myObj){
    console.log(key + " = " + myObj[key]);
}


// for each loop
const coding=["JavaScript", "Python", "Java", "C++"];
coding.forEach( function(item){
    console.log(item); // output: JavaScript, Python, Java, C++
})

coding.forEach( (item, index) => {
    console.log(index + " = " + item); // output: 0 = JavaScript, 1 = Python, 2 = Java, 3 = C++
})

coding.forEach( (item, index, arr) => {
    console.log(index + " = " + item + " = " + arr); // output: 0 = JavaScript = JavaScript,Python,Java,C++, 1 = Python = JavaScript,Python,Java,C++, 2 = Java = JavaScript,Python,Java,C++, 3 = C++ = JavaScript,Python,Java,C++
})

function printMe(item){
    console.log(item);
}
coding.forEach(printMe); // output: JavaScript, Python, Java, C++

// many objects in arrays

const arrOfObj = [
    {
        name: "John",
        age: 30
    },
    {
        name: "Jane",
        age: 25
    },
    {
        name: "Jack",
        age: 35
    }
]

// iteration over this 
arrOfObj.forEach( (item) => {
    console.log(item); // output: { name: 'John', age: 30 }, { name: 'Jane', age: 25 }, { name: 'Jack', age: 35 }
    console.log(item.name); // output: John, Jane, Jack
    console.log(item.age); // output: 30, 25, 35
    item.name = item.name.toUpperCase();
    item.age = item.age + 5;
    console.log(item); // output: { name: 'JOHN', age: 35 }, { name: 'JANE', age: 30 }, { name: 'JACK', age: 40 }
})
