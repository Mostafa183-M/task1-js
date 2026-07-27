// 3) Get 1 number from user and check if the number negative or positive. required
let num =prompt("Enter the number:");
function ispositive(number) {
  while (isNaN(num)||num.trim()=="") {
    alert("Enter a valid number");
    num = prompt("Enter the number:");
  }
  num=Number(num);
  if (number >= 0) {
    alert(number + " is positive");
  } else {
    alert(number + " is Negative");
  }
}
ispositive(num);
