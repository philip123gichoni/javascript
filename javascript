//=======PART A- CONDITIONS=======

let score=70;
let isLoggedIn=true;
let age=18;

//task 1:if there is only one outcome
//prediction when the score is 70 and which is greater than 50 so this programm will print pas

if(score>=50)
{
console.log("Task 1:","pass");
}

//Task 2: use of if/else to predict two outcomes
//My prediction when score 70>=50, "pass"
if score(Score>=50)
{
console.log("task 2:","pass");
}
else
{
    consle.log ("Task 2:","fail");
}
 //task 3 :use of if/else if/else. if/else if is used when many outcomes are needed
 //example prediction of score. like the range of 70-100 we consinder it as  grade:'A'

 let grade;
 if(score>=80){
    grade="A";
 }
 else if(score>=70){
    grade="B";
 }
 else if(score>=60)
 {
    grade="C";
 }
 else if(score>=50)
 {
    grade="C";
 }
 else
 {
    grade="E";
 }
 console.log("Task 3:",grade);
 // this can be tested by changing grade and re-running the programm.
 
 //task 4.use of  nested if in a programm
 
 if("isLoggedIn===true)
 {
    if(age>=18){
        console.log("Task4:","welcome");
    }
else
 {
    console.log("Task 4:","sorry you must be at the age of 18 and above");
 }
 else{
    console.log("Task 4:","please log in");
 }

 //prediction:it will display"sorry you must be at the age of 20 and above",if  the age prompt by the user is below 18

 //=======PART B LOOPS=========
 //Task 5 :for -5 times table
 //prediction: the program will print the mulltible of 5 up to 10

 for (let i=1;i<=10;i++){
    console.log("Task 5:","5*"+i+"="+(5*i));
 }
 Real outputs
 // 5*1=5
// 5*2=10
// 5*3=15
 // 5*4=20
 // 5*5=25
 // 5*6=30
 // 5*7=35
 //5*8=40
 //5*9=45
 //5*10=50

//Task 6:while-countdown
//prediction: will print 5,4,3,2,1 then Go

let countdown=5;
while(countdown>=1){
    console.log("Task 6:",countdown);
    countdown--;//without this it woud go infinite
}
console.log(Task 6:","Go!");

//Task 7.1: do...while
//prediction:will print 2 lines:tries left:10 and left:9

let tries=10;
do{
    console.log("Task 7.1:","Triesleft:"+tries);
}while(tries>8);

//Task 7.2:do..while starting at 0
//prediction:it will still print onces evn though the statement 0>8 is false
 
 let tries2=0;
 do{
    console.log("Task 7.2:","Triesleft:"+tries2);
    tries2--;
 } while(tries2>8);

 //Task 7.3:The same loop starting from zero
 //Prediction:it will print zero times because while checks before running 
 
 let tries3=0;
 while(tries3>8){
    console.log("Task 7.3:","Tries left:"+tries3);
    tries--;
 }
 // real results: prints nothing.That is the difference


 //==================PARTC-QUESTIONS AS COMMENT==========
 C1. ANSWER:Use else if when the outcomes are connected and only one should happen,like grades.
 //NSWER :if you write separate ifs like if(score>=80)A,if(score>=70)B then 85 is true for all of them.so it would print them as A and B ALL TOGETHER.WITH ELSE IF .Once one is true the rest are skipped

 //C2 I thought it would stop after printing 3,2,1.
 //Results:it never stops.it print three forever.this is because it is an infinite loop
  // what is wrng?: n never changes inside the loop.so n>0 is always true
  //how to fix: you add n-- inside the loop
  while(n>0){console.log(n);n--;}
  // then print 3,2,1 and stop

  //C3 ANSWER:WHILE is best when you dont know how many times,e.g keep asking for password untill it is correct

  //C4 ANSWER DO...WHILE because it runs the codes first,then checks the condition at the end
  
//C5
ANSWER:BREAK stops the whole loop immediately and jumps out
continue== skips this aroud only and jumps to the next roud

//C6 answer:prints 1,3,5,7 only no 9.
// i=1 is odd,not greater than 7 so print 1.
//i=2-contnue
//i=3- print 3
//i=4- continue
//i=5 -print 5
// i=6 -continue
//i=7- print 7
// it skip 8 before breaking coz is even it break at 9


//=============BONUS========
//EVEN NUMBERS
for (leti=1;i<=20;i++){
    if(i%2===0){

console.log("Bonus Even:",i);
 }
}
// print bonus 2,4,6,8,10,12,14,16,18,20
 // BONUS 2:FIZZBUZZ 1 TO 30

 for(let i=1;i<=30;i++){
    if(i%3===0&&i%5===0){
        console.log("Bonus FizzBuzz:","FizzBuzz");

    }
    else if(i%3===0){
        console.log("Bonus FizzBuzz:","Fizz");
    }else if("i%5===0){
        console.log("Bonus FizzBuzz:","Buzz");
    }else{
        console.log("Bonus FizzBuzz:",i);
    }
 }