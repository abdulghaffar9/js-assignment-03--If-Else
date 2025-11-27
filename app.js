

// JavaScript Beginner Practice: If-Else Statements 

// 2. Ask the user to enter a number. If it's positive, log: "Positive number"; else log:
// "Not positive".

//Solution

/*let number = +prompt("enter the number");

if(number === 0 ){
    console.log("Positive Number");
} else if (number >= 1){
    console.log("Positive Number");
} else{
    console.log("Negative Number");
}
*/


//3. Ask the user for a number. If it’s even, alert: "Even number"; else alert: "Odd number".

//Solution

/*let number = +prompt("enter the number");

if(number % 2 === 0){
    console.log("Even Number");
} else{
    console.log("Odd Number");
}
*/



//4. Ask for a username. If the username is "admin", display "Welcome, admin!"; else display "Access denied."

/*let userName = prompt("enter username");

if(userName === "admin"){
    console.log("Welcome, Admin.");
} else{
    console.log("Access denied");
}
*/


// 5. Ask for two numbers. If they are equal, log "Both numbers are the same";
// otherwise, log "The numbers are different".

/*let num1 = +prompt("enter num1");
let num2 = +prompt("enter num 2");

if(num1 === num2){
    console.log("Both numbers are equal");
} else{
    console.log("Different Numbers");
}
*/


//6. Ask the user to enter two numbers. Check which one is larger and alert: "First is 
//larger" or "Second is larger".

//Solution
/*let firsNum = +prompt("enter the first number");
let secondNum = +prompt("enter the second number");

if(firsNum > secondNum){
    alert("first number is greater");
} else{
    alert("second number is greater");
}
*/



// 7. Ask for a number. If it's greater than 100, alert "Too big!", else alert "Within 
// range". 


//Solution
/*let num = +prompt("enter the num");
if(num > 100){
    alert("Too high");
} else{
    alert("within range");
}
*/


//8. Ask for a score. If it’s 50 or higher, log "You passed!", else log "You failed." 

//Solution
/*let score = +prompt("enter your score");

if(score >= 50){
    alert("You Passed");

}else{
    alert("you failed");
}
*/


//9. Ask the user to enter a temperature. If it’s over 30, alert "It's hot!"; else alert "It's 
//not hot


//Solution

/*let temp = +prompt("enter your temperature");
if(temp >30){
    alert("weather is hot");
}else{
    alert("Its normal weather");
}*/

//10. Ask the user to enter a number. If it's 0, alert "Zero"; if it’s not zero, alert "Not zero". 

//Solution
/*let num = +prompt("enter the number");
if(num === 0){
    alert("its zeroooo");
}else{
    alert("its no a zerooo");
}
*/


//11. Ask the user for their age. If it's 60 or more, log "You are a senior citizen.", 
//else log "You are not a senior."

//Solution
/*let age = +prompt("enter your age");
if(age >= 60){
    alert("your are a serior citizen");
}else{
    alert("your are not a senior")
}
*/

//12. Ask the user for their name. If the name is "Alice", alert "Hi, Alice!"; else alert 
//"You're not Alice!"

//Solution
/*let name = prompt("enter your name");
if(name === "alice"){
    alert("hi, " + name);
}else{
    alert("you are not alice")
}
*/

//13. Ask the user for a password. If it matches "12345", log "Correct password"; else 
//log "Wrong password".

//Solution
/* let pasword = 12345;
 let userPass = +prompt("enter your password");
 if(userPass === pasword){
    alert("correct answer");
 }else{
    alert("wrong password")
 }
 */



// 14. Ask the user for the current hour (0–23). If it’s less than 12, alert "Good morning!"; 
//else alert "Good afternoon!" 

//Solution
/*let hour = +prompt("enter your time");

if(hour <= 12){
    alert("Goood morning");
}else{
    alert("Good afternoon");
}
*/


//15. Ask the user to enter a number. If it's divisible by 5, log "Divisible by 5"; else log 
//"Not divisible by 5".

//Solution
/*let number = +prompt("enter the number");

if(number % 5 === 0){
alert("divisible by 5")
}else{
    alert("not divisible by 5");
}
*/


//16. Ask the user if they want to play a game (yes/no). If they type "yes", alert "Let's 
//play!"; else alert "Maybe next time!"

//Solution
/*let playGame = prompt("want to play the game");
if(playGame === "yes"){
    alert("Lets play");
}else{
    alert("May be next");
}

*/


//17. Ask the user for a color. If the color is "blue", log "Cool choice!"; else log 
//"Interesting color!"

//Solution
/*let color = prompt("enner your color");
if(color === "blue"){
    alert("Cool choice")
}else{
    alert("Interesting color")
}
*/

//18. Ask for the day of the week. If it’s "Sunday", alert "Weekend!"; else alert "Weekday".

//Solution
/*let sunday = prompt("enter the day of the week");
if(sunday === "sunday"){
    alert("sunday")
}else{
    alert("weekday");
}
*/


//19. Ask the user to enter a fruit. If it's "banana" or "apple", alert "We have that!"; 
//else alert "Sorry, out of stock." 

//Solution
/*let fruit = prompt("enter the fruit");
if(fruit === "banana" || fruit === "apple"){
    alert("we have that");
}else{
    alert("Sorry, out of stock");
}
*/

//20. Ask the user to type "start" to begin. If they do, alert "Game started!"; else alert 
//"Waiting for input..."

//Solution
/*let game = prompt("want to start");
if (game === "start") {
    alert("start")
} else {
    alert("waiting for input")
}
*/










//Advanced JavaScript Conditional Logic Practice


/*1. Age-Based Grade Check 
Check a student's marks and display: 
● "Distinction" if marks ≥ 80 
● "Pass" if marks ≥ 50 and < 80 
● "Fail" if marks < 50 
● "Invalid Marks" if marks are not between 0 and 100
*/

//Solution

/*let marks = +prompt("enter your marks");
if (marks >= 80) {
    alert("Distinction")
} else if (marks >=50 && marks <80){
    alert("Pass")
} else if(marks < 50){
    alert("Fail")
}else{
    alert("invalid marks")
}
*/


/*2. Discount Eligibility Based on Age and Membership 
Given a person's age and membership status, show: 
● "Senior Premium Discount" if age ≥ 60 and is a premium member 
● "Senior Discount" if age ≥ 60 
● "Premium Discount" if a premium member 
● "No Discount" otherwise
*/

//Solution
/*let age = +prompt("enter your age");

let premium = true;
if (age >= 60 && true) {
    alert("Senior Premium Discount");
} else if(age >= 60){
    alert("Senior Discount");
}else if(true){
    alert("Premium discount");
}else{
    alert("No Discount");
}
*/


/*3. Login and Email Verification 
● If user is logged in and email is verified → "Access granted" 
● If user is logged in but not verified → "Please verify your email" 
● If not logged in → "Please log in"

*/

//Solution
/*let loggedIn = prompt("enter email");
let verified = prompt("verified");

if(loggedIn = true && verified = true){
    alert("Access Granted")
}else if(loggedIn = true && verified = false){
    alert("Please verify your email");
}else{
    alert("please log in");
}
*/


/*4. Contest Eligibility 
Check if a person is eligible to enter a contest: 
● Must be between ages 18–35 
● Must be from Pakistan or India 
● Must not be banned 
Display appropriate messages for age, region, or ban issues.
*/

//Solution
/*let age = +prompt("enter your age");
let counry = prompt("enter your country");
let banned = false;

if (age >= 18 && age <35 && counry === "pakistan") {
    alert("welcome")
} else {
    alert("sorry, you are not eligible")
}
*/


/*5. Subscription Access Check 
Given the subscription plan and login status: 
● "Welcome Premium User" if plan is "premium" and logged in 
● "Welcome Free User" if plan is "free" and logged in 
● "Please log in to continue" if not logged in 
● "Invalid subscription" otherwise
*/

//Solution
/*let plan = "free"
let loggedIn = true;

if(plan === "premium" && true){
    alert("Welcome Premium user");
}else if(plan === "free" && true){
    alert("Welcome free user");
}else{
    alert("Invalid Subscription");
}
*/


/*6. Product Purchase Validation 
Check product conditions: 
● "Buy now with discount" if price > 1000, in stock, and user is a member 
● "Buy now" if in stock 
● "Out of stock" if stock === 0 
● "Invalid product" otherwise
*/


//Solution
/*let price = 1001;
let inStock = true;
let member = true;
if(price >1000 && true && true){
    console.log("buy now with discount");
}else if(inStock = true){
    console.log("buy now");
}else if(inStock === 0){
    console.log("out of stock")
}else{
    console.log("invalid product");
}
*/



/*7. Work Hours Check 
Check based on hoursWorked and isWeekend: 
● "Overtime" if hours > 40 and not a weekend 
● "Weekend work" if hours > 0 and is weekend 
● "Regular hours" if ≤ 40 
● "No work" if hours === 0
*/

//Solution
/*let isWeekend = true;
let hour = 30;
if(hour > 40 && isWeekend != true){
    console.log("Overtime");
}else if(hour > 0 && isWeekend == true){
    console.log("Weekend work");
}else if(hour <= 40){
    console.log("Regular work");
}else{
    console.log("no worlk");
}
*/


/*8. Age and Gender Classification 
Given a user's age and gender: 
● "Teen Male" if age 13–19 and gender is "male" 
● "Teen Female" if age 13–19 and gender is "female" 
● "Adult" if age ≥ 20 
● "Child" if age < 13
*/

//Soluion
/*let gender = prompt("enter your gender");
let age = +prompt("enter your age");

if(age >= 13 && age <19 && gender === "male"){
    alert("Teen male")
}else if(age >= 13 && age <19 && gender === "female"){
    alert("teen female");
}else if(age >= 20){
    alert("Adul")
}else{
    alert("child");
}
*/


/*9. Weather Warning System 
Based on temperature and humidity: 
● "Heatwave Alert" if temp ≥ 40 and humidity ≥ 60 
● "Hot and Dry" if temp ≥ 40 and humidity < 60 
● "Cool Weather" if temp ≤ 20 
● "Moderate" otherwise
*/

//Solution
/*let temp = 40 ;
let humidityy = 60;
if(temp >= 40 && humidityy >= 60){
    alert("Heatwave alert");
}else if(temp >= 40 && humidityy <60){
    alert("Hot and dry");
}else if(temp <= 20){
    alert("cool weather");
}else{
    alert("moderate");
}
*/


/*10. Score Grading System 
Given a score between 0–100: 
● "Excellent" for 90–100 
● "Good" for 70–89 
● "Average" for 50–69 
● "Poor" for 30–49 
● "Fail" below 30 
● "Invalid Score" if out of range
*/

//Solution
/*let score = +prompt("enter your score");
if(score >= 70 && score <= 89){
    alert("excellent");
}else if(score >= 90 && score <= 100){
alert("good")
}else if(score >= 50 && score <= 69){
alert("Average")
}else if(score >= 30 && score <= 49){
alert("poor")
}else if(score < 30 ){
alert("Fail")
}else{
    alert("invalid score");
}
*/


/*11. Course Access Control 
To access a course: 
● Must be logged in 
● Must be enrolled 
● Must not be banned 
Show: "Access granted", "Enroll in course first", "User is banned", or "Please log in"
*/

//Solution
/*let loggedIn = true;
let enrolled = true;
let banned = true;

if(true && true && true){
    alert("access granted");

}else if(true && !true && !true){
alert("Enroll in course first");
}else if(true && true && !true){
    alert("user is banned");
}else{
    alert("please log in")
}
*/




/*12. Driving Conditions 
Given a user's speed and license status: 
● "License suspended" if speed > 120 
● "Warning" if speed between 100–120 
● "Normal driving" if speed ≤ 100 and has license 
● "Driving without license" otherwise
*/

//Solution
/*let hasLicense = true;
let speed = 120;

if(speed >120){
    alert("License suspended");
}else if(speed >= 100 && speed <= 120){
    alert("warning");
} else if(speed <= 100 && true){
    alert("normal driving");
}else{
    alert("driving without license");
}
*/

/*
13. Order Processing Status 
For an online order: 
● "Order on the way" if payment is complete and shipped 
● "Preparing your order" if payment is complete and not shipped 
● "Awaiting payment" if payment is pending 
● "Payment failed" if transaction failed
*/

//Solution
/*let payment = true;
let shipped = true;

if(true && true){
    alert("order on way");
}else if(true && !true){
    alert("preparing your order");
}else if(!true && !true){
    alert("awaiting payment");
}else{
    alert("payment failed")
}
*/


/*14. Battery Status Checker 
Given battery level and charging state: 
● "Fully Charged" if level === 100 
● "Charging..." if level < 100 and charging 
● "Low Battery" if level < 20 and not charging 
● "Battery OK" otherwise 
*/

//Solution
/*let level = 100;
let charging = true;
if(level === 100){
    alert("fully charged");
}else if(level < 100 && true){
    alert("charging")
}else if(level <20 && !true){
    alert("low battery")
}else{
    alert("battery ok")
}
*/


/*15. Browser and Device Compatibility Check 
Based on user's browser and device: 
● "Full features enabled" if browser is Chrome and device is Desktop 
● "Limited mobile features" if browser is Chrome and device is Mobile 
● "Please switch to Chrome" for all other browsers
*/

//Solution
/*let chrome = true;
let device = "desktop";
 if(true && device === "desktop"){
alert("full featured enabled")
 }else if(true && device === "mobile"){
    alert("limited mobile features");
 }else{
    alert("please switch to chrome");
 }
*/



//Completed on 27/11/2025 
//by Abdul Ghaffar from Batch -4











//write a program that takes temperatue as input and shows 

/*let temperature = +prompt("enter temp");
if(temperature >= 40){
    console.log("it is too hot outside");
} else if(temperature >= 30 ){
    console.log("the weather today is normal");
} else if( temperature >=20 ){
    console.log("todays weather is cool");
} else if(temperature = 10){
    console.log("omd, todays weather is coool")
} else{
    console.log("barabar hai")
}*/




// write a program to create a calculator for +,-,*,/ using if statements. take the following inputs;
/*var firstNum = +prompt("enter first number");
var secondNum = +prompt("enter second num");
var operator = prompt("enter operator");

if(operator === "+"){
 console.log(firstNum + secondNum);
}else if( operator === "-"){
    console.log(firstNum - secondNum);
} 
else if(operator === "*"){
    console.log(firstNum * secondNum);
} else if (operator === "/"){
    console.log(firstNum / secondNum);
}
else if (operator === "%"){
    console.log(firstNum % secondNum);
} else{
    console.log("enter the corect operator")
}*/



//write a program to check odd or even number

// var num = +prompt("enter your number");
// if(num % 2 === 0){
//     console.log("even number");
// }else{
//     console.log("odd number");
// };






// 1. Speed Limit Warning
// Given a speed, print:

// "Too slow" if below 30
// "Safe speed" if between 30 and 60
// "Speeding" if between 61 and 100
// "Dangerously fast" if over 100

//Solution

// let speed = 65;
// if(speed <= 30){
//     console.log("Too Slow");
// } else if(speed >= 30 && speed <= 60){
//     console.log("Safe Speed");
// } else if(speed >= 61 && speed <= 100 ){
//     console.log("Speeding");
// } else{
//     console.log("Dangerously Fast");
// }




// 2. Library Book Return Fine
// Given number of late days, calculate the fine:

// 0 days: $0
// 1–5 days: $1 per day
// 6–10 days: $2 per day
// 11+ days: $5 per day

//Solution

// let lateDays = 3;
// if(lateDays === 0){
//     console.log("no lateDay charges");
// }else if(lateDays >= 1 && lateDays <= 5){
//     console.log("1 dollar charges per day ");
// } else if(lateDays >= 6 && lateDays <= 10){
//     console.log("2 dollar charges per day");
// } else{
//     console.log("5 dollar charges per day")
// }

// 6. Clothing Recommendation
// Based on temperature (°C), suggest clothing:

// Below 10: "Heavy jacket"
// 10–20: "Sweater"
// 21–30: "T-shirt"
// Above 30: "Light clothes"

//solution:

/*let temp = 35;
if(temp <= 10){
    console.log("heavy jacket");
} else if(temp = 10 && temp <=20){
    console.log("Sweater");
} else if(temp = 21 && temp <=30){
    console.log("T-shirt")
} else if(temp >30){
    console.log("Light chothes");
}
*/




// 7. Water Intake Reminder
// Based on activity level, suggest water intake:

// Sedentary: 2L
// Moderate: 2.5L
// Active: 3L+

//Solution

// let activityLevel = "Active";
// if(activityLevel === "Sedetary"){
// console.log("please take 2L of water");
// } else if(activityLevel === "Moderate"){
//     console.log("please take 2.5L of water");
// } else if(activityLevel === "Active"){
//     console.log("take 3L of water");
// } else{
//     console.log("please mention activity level")
// }



// 8. Given three subject marks, print:

// "Pass" if all marks are 40 or above
// "Fail" if any mark is below 40

//Solution

/*let maths = +prompt("enter your maths marks");
let english = +prompt("enter your english marks");
let science = +prompt("enter your science marks");

result = maths + english + science;
if(result >= 40){
    console.log("you are PASS");
} else{
    console.log("you are FAILED")
}
*/


// 9. App Theme Selection
// Based on time of day (0–23), select theme:

// 6–17: Light Mode
// Otherwise: Dark Mode


//Solution

// let time = 16;
// if(time >6 && time <= 17){
// console.log("Light Mode");
// } else{
//     console.log("Dark Mode");
// }




// 10. Meal Type Identifier
// Based on time of day (0–23), identify meal:

// 6–10: Breakfast
// 12–14: Lunch
// 18–21: Dinner
// Any other time: Snack


//Solution

// let time = 19;
// if(time >= 6 && time <= 10){
// console.log("Breakfast");
// } else if(time >= 12 && time <= 14){
//     console.log("Lunch");
// } else if(time >= 18 && time <= 21){
//     console.log("Dinner");
// } else{
//     console.log("Snack");
// }










// 1. Ask the user for their age. If the age is 18 or more, show an alert: "You are an
// adult.", else show: "You are a minor."

//Solution

/*let age = +prompt("enter your age");

if(age >= 18){
    console.log("You are an Adult");
} else{
    console.log("You are minor");
}
*/

