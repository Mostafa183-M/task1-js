// 4) Get 1 number from user and check if the number even or odd.required
let num=prompt("Enter the number");
function evenodd(number){
    while (isNaN(num)||num.trim()=="") {
    alert("Enter a valid number");
    num =prompt("Enter the number:");
  }
  num=Number(num);
    if(num%2==0){
        alert(`${num} is even`);
    }
    else{
        alert(`${number} is odd`);
    }
}
evenodd(num);