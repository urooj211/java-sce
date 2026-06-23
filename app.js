 //Q1  Positive Integer


var num = +prompt("Enter a positive integer:");

document.write("Number: " + num + "<br>");
document.write("Round Off Value: " + Math.round(num) + "<br>");
document.write("Floor Value: " + Math.floor(num) + "<br>");
document.write("Ceil Value: " + Math.ceil(num));


//Q2. Negative Floating Point Number


var num = +prompt("Enter a negative floating point number:");

document.write("Number: " + num + "<br>");
document.write("Round Off Value: " + Math.round(num) + "<br>");
document.write("Floor Value: " + Math.floor(num) + "<br>");
document.write("Ceil Value: " + Math.ceil(num));


 //Q3. Absolute Value


var num = +prompt("Enter a number:");

document.write("Absolute Value: " + Math.abs(num));



 //Q4. Dice Simulation


var dice = Math.floor(Math.random() * 6) + 1;

document.write("Random Dice Value: " + dice);



//Q5. Coin Toss


var toss = Math.floor(Math.random() * 2) + 1;

if (toss === 1) {
    document.write("Heads");
} else {
    document.write("Tails");
}


 //Q6. Random Number (1 to 100)


var randomNum = Math.floor(Math.random() * 100) + 1;

document.write("Random Number: " + randomNum);



 //Q7. User Weight


var weight = prompt("Enter your weight:");
var result = parseFloat(weight);

document.write("The weight of user is " + result + " kilograms");


//Q8. Secret Number Game


var secretNumber = Math.floor(Math.random() * 10) + 1;

var userNumber = +prompt("Guess a number between 1 and 10:");

if (userNumber === secretNumber) {
    alert("Congratulations! You guessed the secret number.");
} else {
    alert("Try Again! Secret Number was " + secretNumber);
}
























