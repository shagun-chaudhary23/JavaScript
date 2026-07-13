// let , const and var
const accountId= 12345
let accountEmail= "shagun6568@gmail.com"
var accountPassword="6565"
accountCity="Jaipur"

// try changing accountId (const)
/*
accountId=2
console.log(accountId);  //console.log() is used to print 
This will give error because we declared accountId with const keyword that means it cannot be changed  */


// try changing accountEmail (let) , accountPassword(var), accountCity(nothing)
accountEmail="abc@gmail.com"
accountPassword="12121212"
accountCity="Ghaziabad"

//this time we are using another way to use console.log that is tabular way in which we write all the statements we want to print all together in square brackets
console.log([accountEmail, accountPassword, accountCity])
// this will print all updated details 
/*So we learn that all others can change only details declared with const cannot chnage 
in modern or today's time we do not use var because of issue in block scope and functional scope
so use only let and const 
let solves the block and functional scope issues */


// imagine i need to take accountState as well but I don't know the value yet
let accountState;
console.log(AccountState) // it will print undefined cause the value is not defined yet 