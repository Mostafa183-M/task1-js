// 5) Calculate specific root of any number. required number, nth root
let num=Number(prompt("Enter the number"));
let nthRoot=Number(prompt("Enter the root"));
function calc(number,root){
    for(let i=1;i<=number;i++){
        if(i**root==number){
            return i;
        }
    }
    return "No integer root";
}
alert(`The root is ${calc(num,nthRoot)}`);