/****************************Scope levels*******************************/ 


// nested scopes
function one(){
    const username="Shagun";
    function two(){
        const rollnumber=1019;
        console.log(username);//Shagun
        console.log(rollnumber);//1019
    }
    //console.log(rollnumber); // error
    console.log(username);//Shagun
    // two(); // calling function two inside function one //Shagun 1019
}
one();// ReferenceError: rollnumber is not defined
// fucntion two will not run cause it is not called inside function one.
//two();//error: two is not defined
//if we want to call function two then we have to call it inside function one.

// same happens inside if else 
if(true){
    const name="Shagun";
    if(name==="Shagun"){
        const rollnumber=1019;
        console.log(name);//Shagun
        console.log(rollnumber);//1019
    }
    console.log(name);//Shagun
    console.log(rollnumber);//error: rollnumber is not defined
}
console.log(name);//error: name is not defined
console.log(rollnumber);//error: rollnumber is not defined


/****************************Minihosting*******************************/
// minihosting is a process in which the variables and function declarations are moved to the top of their scope before code execution.
