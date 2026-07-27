// 6) simple calculator + - * / % required
let num1 = Number(prompt("Enter the first number:"));
let operator = prompt("Enter the operator (+, -, *, /, %):");
let num2 = Number(prompt("Enter the second number:"));

if (operator == "+") {
    alert(num1 + num2);
} else if (operator == "-") {
    alert(num1 - num2);
} else if (operator == "*") {
    alert(num1 * num2);
} else if (operator == "/") {
    if (num2 == 0)
        alert("Cannot divide by zero");
    else
        alert(num1 / num2);
} else if (operator == "%") {
    if (num2 == 0)
        alert("Cannot divide by zero");
    else
        alert(num1 % num2);
} else {
    alert("Invalid operator");
}