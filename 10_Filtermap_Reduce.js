const coding=["js" , "java", "python" ,"ruby" ,"cpp"]
const values=coding.forEach((item)=>{
    console.log(item);
})
console.log(values) // The forEach method does not return a new array, it returns undefined. Therefore, the values variable will be undefined.

const nums=[1,2,3,4,5,6,7,8,9,10]
const filteredNums=nums.filter((item)=> item>4)
console.log(filteredNums) // The filter method returns a new array containing all elements that pass the test implemented by the provided function. In this case, it will return [5, 6, 7, 8, 9, 10].
 
const newNums=nums.filter( (item)=> {
    return item>4  //when we use curly braces, we need to explicitly return the value. If we don't use curly braces, the return is implicit.
})


// Example
const books =[
    {title: 'Book One', genre: 'Science', publish: 2000, edition:2004},
    {title: 'Book Two', genre: 'Non-Fiction', publish: 2005, edition:2008},
    {title: 'Book Three', genre: 'Fiction', publish: 2010, edition:2015},
    {title: 'Book Four', genre: 'Non-Fiction', publish: 2018, edition:2020},
    {title: 'Book Five', genre: 'History', publish: 2021, edition:2022}
];

let userBooks=books.filter((item)=> item.genre==='Fiction')
console.log(userBooks) // The filter method will return a new array containing all elements that pass the test implemented by the provided function. In this case, it will return an array with the book object that has the genre 'Fiction'.
// [ {title: 'Book Three', genre: 'Fiction', publish: 2010, edition:2015}]

userBooks=books.filter((item)=> item.publish>2010)
console.log(userBooks) // The filter method will return a new array containing all elements that pass the test implemented by the provided function. In this case, it will return an array with the book objects that have a publish year greater than 2010.
// [ {title: 'Book Four', genre: 'Non-Fiction', publish: 2018, edition:2020}, {title: 'Book Five', genre: 'History', publish: 2021, edition:2022}]

userBooks=books.filter((item)=>{
    return item.publish>2010 && item.genre==='Non-Fiction'
}) //we are using sope{ }thus we use return keyword to return the value, otherwise empty array will be returned.
console.log(userBooks) // The filter method will return a new array containing all elements that pass the test implemented by the provided function. In this case, it will return an array with the book objects that have a publish year greater than 2010 and genre 'Non-Fiction'.
// [ {title: 'Book Four', genre: 'Non-Fiction', publish: 2018, edition:2020}]



// MAP

const myNum=[1,2,3,4,5,6,7,8,9,10]
const newNum=myNum.map((num)=>num+10);
console.log(newNum)//[11, 12, 13, 14, 15, 16, 17, 18, 19, 20] The map method returns a new array containing the results of calling a provided function on every element in the calling array. In this case, it will return a new array with each number increased by 10.

const newNum1=myNum.map((num)=>{
    return num+10 //when we use curly braces, we need to explicitly return the value. If we don't use curly braces, the return is implicit.
})
console.log(newNum1)//[11, 12, 13, 14, 15, 16, 17, 18, 19, 20] The map method returns a new array containing the results of calling a provided function on every element in the calling array. In this case, it will return a new array with each number increased by 10.


// Chaining filter and map methods

const Num2=myNum.map((num)=>num*10).map((num)=>num+10)
console.log(Num2) //[20, 30, 40, 50, 60, 70, 80, 90, 100, 110] The map method returns a new array containing the results of calling a provided function on every element in the calling array. In this case, it will return a new array with each number multiplied by 10 and then increased by 10.

const Num3=myNum.filter((num)=>num>5).map((num)=>num*10)
console.log(Num3) //[60, 70, 80, 90, 100] The filter method returns a new array containing all elements that pass the test implemented by the provided function. In this case, it will return an array with the numbers greater than 5. Then the map method will return a new array with each number multiplied by 10.

// Reduce
// The reduce method executes a reducer function (that you provide) on each element of the array, resulting in a single output value.

const myNum1=[1,2,3,4,5,6,7,8,9,10]
const sum=myNum1.reduce(function(accumulator,currentValue){
    return accumulator+currentValue
},0) // The reduce method takes two arguments: a callback function and an initial value. The callback function takes two arguments: the accumulator and the current value. The initial value is optional. If not provided, the first element of the array will be used as the initial value.
console.log(sum)//55 The reduce method will return a single value, which is the sum of all the elements in the array. In this case, it will return 55.


const myTotal=myNum1.reduce((acc,curr)=> acc+curr,0)
console.log(myTotal) //55 The reduce method will return a single value, which is the sum of all the elements in the array. In this case, it will return 55.

const shoppingCart=[
    {
        itemName:"python course",
        price: 5999
    },
    {
        itemName:"web development course",
        price: 1999
    },
    {
        itemName:"java course",
        price: 2999
    },
]
const TotalCart=shoppingCart.reduce((acc,item)=>acc+item.price,0) // The reduce method will return a single value, which is the sum of all the prices in the shopping cart. In this case, it will return 10997.
console.log(TotalCart) //10997