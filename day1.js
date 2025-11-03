// Assignment 1: Grade Checker

let studentName = "Fatima";
let score = 82;
let grade = "";

if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else if (score >= 60) {
    grade = "D";
} else {
    grade = "F";
}

console.log("Student name is: " + studentName);
console.log("Grade is: " + grade);


// Assignment 2: Multiplication Table

let number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}

// Assignment 3: Age Checker Function

function checkDrivingAge() {
    let age = 21;

    if (age >= 18) {
        console.log("You can drive.");
    } else {
        console.log("You are too young to drive.");
    }
}

checkDrivingAge();