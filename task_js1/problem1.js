// 1) Write a js program to input marks of five subjects Physics/20, Chemistry, Biology, Mathematics and Computer. Calculate and show to the user (the percentage and the grade) according to following: 
// 	Percentage >= 90%: Grade A
// 	Percentage >= 80%: Grade B
// 	Percentage >= 70%: Grade C
// 	Percentage >= 60%: Grade D
// 	Percentage >= 40%: Grade E
// 	Percentage <   40%: Grade F
// 	NOTE:-
// 	* The full mark of each subject is 20 and max grade: 100

let Physics=Number(prompt("Enter the grade of Physics: "));
let Chemistry=Number(prompt("Enter the grade of Chemistry: "));
let Biology=Number(prompt("Enter the grade of Biology: "));
let Mathematics=Number(prompt("Enter the grade of Mathematics: "));
let Computer=Number(prompt("Enter the grade of Computer: "));
while (Physics > 20 ||Chemistry > 20 ||Biology > 20 || Mathematics > 20 ||Computer > 20){
        alert("Enter a grade under or equal 20");
        if(Physics>20){Physics=Number(prompt("Enter the grade of Physics: "));}
        if(Chemistry>20){Chemistry=Number(prompt("Enter the grade of Chemistry: "));}
        if(Biology>20){Biology=Number(prompt("Enter the grade of Biology: "));}
        if(Mathematics>20){Mathematics=Number(prompt("Enter the grade of Mathematics: "));}
        if(Computer>20){Computer=Number(prompt("Enter the grade of Computer: "));}
}
let sum =Physics+Chemistry+Biology+Mathematics+Computer;
let percentage=sum;
function getgrade(percentage){
if(percentage>=90){
        alert("grade A");
}
else if(percentage>=80){
        alert("grade B");
}
else if(percentage>=70){
        alert("grade C");
}
else if(percentage>=60){
        alert("grade D");
}
else if(percentage>=40){
        alert("grade E");
}
else {
        alert("grade F");
}
}
getgrade(percentage);