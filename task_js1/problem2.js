// 2) Get 3 numbers from user and calculate max and minimum.required
let counter=Number(prompt("How many Number do you have?"));
let Numbers=[];
for(let i=0;i<counter;i++){
    Numbers.push(Number(prompt(`Enter Number ${i+1}:`)));
}
function maxmin(...num){
    let max=num[0];
    let min=num[0];
    for(let i=0;i<counter;i++){
        if(max<=num[i]){
            max=num[i];
        }
        if(min>=num[i]){
            min=num[i];
        }
    }
    alert(`Max is ${max}, Min is ${min}`);
}
maxmin(...Numbers);