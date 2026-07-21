//Dates

let date = new Date();
console.log(date);  //Tue Jul 21 2026 12:40:30 GMT+0530 (India Standard Time)
// will print current date and time

console.log(date.toString()); //Tue Jul 21 2026 12:40:30 GMT+0530 (India Standard Time)
// will print current date and time in string format

console.log(date.toDateString()); //Tue Jul 21 2026
// will print current date in string format

console.log(date.toTimeString()); //12:40:30 GMT+0530 (India Standard Time)
// will print current time in string format

console.log(date.toLocaleString()); //  7/21/2026, 12:40:30 PM
// will print current date and time in string format in local format

console.log(typeof date); //object

//Different ways to create date object

let myDate= new Date(2023,0,23)
console.log(myDate.toDateString()); //Mon Jan 23 2023

let myDate2= new Date(2023,0,23,5,30,0);
console.log(myDate2.toLocaleString());//1/23/2023, 5:30:00 AM

let myDate3= new Date("2023-01-23")
console.log(myDate3.toLocaleString());//1/23/2023, 12:00:00 AM

let myTimeStamp= Date.now();
console.log(myTimeStamp); // 1784618597616

console.log(myDate3.getTime()); //1674432000000

console.log(Math.floor(Date.now()/1000));// 1784618597

let date4=new Date();
console.log(date4.getMonth()); //6  //month is 0 based index so july is 6
console.log(date4.getFullYear()); //2026
console.log(date4.getDate()); //21
console.log(date4.getDay()); //2  //day is 0 based index so tuesday is 2    

console.log(date4.toLocaleString("default", {weekday:"short" , month:"short", day:"numeric", year:"numeric"})); //Tue, Jul 21, 2026
