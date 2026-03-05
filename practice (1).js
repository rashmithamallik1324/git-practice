// a=20;
// b=10;

// sum=a+b;
// console.log(sum)
// diff=a-b ;
// console.log(diff)
// prod=a*b;
// console.log(prod)
// div=a/b ;
// console.log(div)
// mod=a%b;
// console.log(mod)
// expo=a**b;
// console.log(expo)

// exp1=(2+1)*3;
// console.log(exp1);//3

// exp2=3/1+2**2;
// console.log(exp2);//7

// exp3=4+1*6/2;
// console.log(exp3);//7

// let age = 23;
// age + 2;

// console.log(age);//23



// let hindi = 80;
// let eng = 90;
// let math = 100 ;
// let avg = (hindi + eng + math )/3;

// console.log(avg);//90

// let num=5;
// let newAge = num++;
// newAge = ++num;
// console.log(newAge);

// let name = "vinsai";
//  let rename = name.length;
//  console.log(rename);

// let name = "vinsai";
// let re_name = name.length;
//  console.log(re_name);



// let firstName = "Nerella";
//   let firstChar = firstName[0];
//   console.log(firstChar);

//   let firstNameLen = firstName.length;
//   console.log(firstNameLen);


//  let lastChar = firstName[ firstName.length-1 ];
//  console.log(lastChar);


//  let  n = "A";
//   let m = "a";

//   let r= n>m;
//   console.log(r);

// let age = 21 ;

// if ( age > 20){
//   console.log("accepted")
// }
// else{
//   console.log(" not accepted")
// }

//  let signal = "red" ;

// if (signal == "red" ){
//   console.log("Stop");
// };

// if (signal == "yellow" ){
//   console.log( " Slow Down ");
// };

// if (signal == "green"){
//    console.log( " go")
// };

// let size = "M";

// if ( size === "XL"){
//   console.log(" price is Rs.250/-");
// }
// else if ( size === "L"){
//   console.log( "price is Rs.200/-");
// }else if ( size === "M"){
//   console.log(" price is Rs.100/-");
// }else{
//   console.log(" price is Rs.50/-");
// }


// let str="good String";

// if ( str[0]==="a" && str.length > 5){
//   console.log("it is a good string ")
// }
// else{
//   console.log("it is not a good good string ")
// }


// let num =12;

// if((num%3===0)&&((num+1==15) || (num-1==11))){
//   console.log("safe")
// }else {
//   console.log("unsafe")
// }


// let color = "green";

// switch( color){
//   case "red":
//     console.log("stop");
//     break;
//   case "yellow":
//     console.log("Slow Down");
//     break;
//   case "green":
//     console.log("Go");
//     break;
//   default :
//     console.log("not working");
// }


// let day = 5;

// switch ( day){
//   case 1:
//     console.log(" it is monday");
//     break;
//   case 2:
//     console.log(" it is tuesday");
//     break;
//   case 3:
//     console.log(" it is wednesday");
//     break;
//   case 4:
//     console.log(" it is Thursday");
//     break;
//   case 5:
//     console.log(" it is friday");
//     break;
//   case 6:
//     console.log(" it is saturday");
//     break;
//   default :
//     console.log(" it is sunday");
// }

// alert( " hey vinsai");

//  let name = prompt( " enter your name:")

//  console .log(name);

// let firstName = prompt(" enter your first name : ");
// let lastName = prompt( " enter your last name : ");

// let fullName = firstName+lastName;
 

// alert(`hello${fullName}`);




//assignments questions S



// let num = 7;

// if ( 10%num == 0){
//     console.log( " it is good number ");
// }else{
//     console.log( " it is bad number")
// }



// let name = prompt(" enter your name:")
// let age = prompt( ' enter your age:');

// alert(`${name} is ${age} years old`);



// let months = "Quarter4" ;

// switch(months){
//     case "Quarter1":
//         console.log(" january , February , March");
//         break;
//     case "Quarter2":
//         console.log(" April , May , June ");
//         break;
//     case "Quarter3":
//         console.log("July , August , September");
//         break;
//     default:
//         console.log("October , November , December");
// }



// let str = "golden String";

// if ((str[0] == "a" || str[0]=="A") &&( str.length > 5) )
//     {
//     console.log(" its is a good string");
// }else {
//     console.log( " it is not a god string ");
// }


// let a=15;
// let b=16;
// let c=22;

// if (a>b){
//     if (a>c){
//         console.log(a," is greater");
//     }else{
//         console.log(c," is greater");
//     }
// }else{
//     if (b>c){
//         console.log(b," is greater");
//     }
//     else{
//          console.log(c ,"is greater");
//     }
// }

// let num1 = 42;
// let num2 = 47852;


//  if ( (num1%10)  ==  (num2%10)){
//     console.log(" number have the same last digit which has ", num1)
//  }else{
//     console.log( " number don't have the same last digit which has ", num1)
//  }

// let msg = "  hello   ";

// let newStr=msg.trim();

// console.log(newStr)

// let name = "VinsaI";

// let newNAme = name.toUpperCase();

// console.log(newNAme)

// let msg = "help!";

// let newMsg = msg.trim().toUpperCase();

// console.log(newMsg);


// let name = "ApnaCollege";

// let newname = name.slice(4,9);
// console.log(newname);

// let nameindex= name.indexOf("na");
// console.log(nameindex);

// let nameReplace = name.replace("Apna","our");
// console.log(nameReplace);



//--------Data structures in js --------


// --- Array ---




// let fruits = [ 'mango', 'apple', 'litchi']

// let fruit = fruits[0] = 'banana';
// console.log(fruits);



// let cars = [ " audi" , " bmw" , " maruti" , " xuv"];

// // --- PUSH ---adds at last 
// let carPUSH = cars.push("skoda");//[ ' audi', ' bmw', ' maruti', ' xuv', 'skoda' ]
// console.log(cars);

// // ---POP ---removes from last
// let carsPOP = cars.pop() //skoda
// console.log(carsPOP);

// // ---UNSHIFT---adds at first
// let carsUN = cars.unshift("toyota")//[ 'toyota', ' audi', ' bmw', ' maruti', ' xuv' ]
// console.log(cars);

// //----SHIFt----removes from first 
// let carsSf = cars.shift()
// console.log(carsSf);



// let months = [ "january", "july", "march", "august"];

// let start1=  months.shift();
// let start2=  months.shift();

// let final1= months.unshift("june");
// let final2= months.unshift("july");

// console.log(months);


// let cars = [ "audi" , "bmw" , "toyota" , "xuv"];

// //.indexOf()
// console.log(cars.indexOf("bmw"));//1

// //.includes()
// console.log(cars.includes("xuv"));//true


// // cancatinating an array
// let months = [ "january", "july", "march", "august"];
// let cars = [ "audi" , "bmw" , "toyota" , "xuv"];

// let conCat = months.concat(cars);
// console.log(conCat);



// //reversing an array
// let carsList = [ "audi" , "bmw" , "toyota" , "xuv"];
// let revArr = cars.reverse();

// console.log(revArr);//[ 'xuv', 'toyota', 'bmw', 'audi' ]




// slice -- slicing  a portion of an array -- copies of of an array

// let colors = ["red", "yellow", "blue", "orange","pink", "white"];

// let slice1 = colors.slice();
// console.log(slice1);//[ 'red', 'yellow', 'blue', 'orange', 'pink', 'white' ]

// let slice2 = colors.slice(2);
// console.log(slice2);//[ 'blue', 'orange', 'pink', 'white' ]

// let slice3 = colors.slice(2 ,3);
// console.log(slice3);//[ 'blue' ]

// let slice4 =colors.slice(-3);
// console.log(slice4);//[ 'orange', 'pink', 'white' ]


//---splice--- made changes in original array

// let colors = ["red", 'yellow','blue', 'orange', 'pink', 'white'];


// let splice1 = colors.splice(4)
// console.log(splice1);//[ 'pink', 'white' ]

// let splice2 = colors.splice(0,1);
// console.log(splice2);//[ 'red' ]

// let splice3 = colors.splice(0,1 , "black" , "grey");
// console.log(splice3);// [ 'yellow' ]
// console.log(colors);//[ 'black', 'grey', 'blue', 'orange' ]


// let cars = [ "audi" , "bmw" ,"ferrari" , "gwagon","toyota" , "xuv"];

// let car = cars.sort();//sorts an array in ascending order
// console.log(car);//[ 'audi', 'bmw', 'ferrari', 'gwagon', 'toyota', 'xuv' ]


// let months = ['january', 'july', 'march' , 'august'];

// let newArr = months.splice(0,2, 'july',"june")
// console.log(months)



// let langs = [ 'c', 'c++' , 'html' , 'javascript' , "python" , 'java' , 'c#' , 'sql'];

// let final=langs.reverse().indexOf("javascript");
// console.log(final)



// ----nested arrays-----

// let Num = [ [2,4], [3,6], [4,8]];

// let newArr= Num[1][1];
// console.log(newArr)


// let game = [ ["X","null","O"], ["null","X","Null"],["O","null","X"] ] ;

// let change = game[0][1]="O";
// console.log(game);



//assignment 


// let arr = [ 7 , 9 , 0 ,-2];
// let n=3;

// let Arr = arr.splice(0,n);
// console.log(Arr);


// let Arr = [ 7 ,9,0,-2];
// let n=3;

// let arr = Arr.slice(Arr.length-n);
// console.log(arr);



// let str = prompt("enter a string: ");

// if (str==[]){
//     console.log("it is a blank");
// }else{
//     console.log(" it is not a blank")
// }


// let str= "hEyViNsaI";

// let idx=4;

// if (str[idx]==(str[idx].toLowerCase())){
//     console.log("its is a lower case");
// }else{
//     console.log("its is a upper case")
// }


// let str = prompt("enter a string ")

// let strTrim = str.trim();
// console.log(strTrim);


// let str=prompt("please enter a string");
// console.log(`original string=${str}`);
// console.log(`string without spaces=${str.trim()}`);



// let arr =["hey" , "b" , 2 , 54 , 86 , 34 ];

// let item = 34 ;


// if (arr.indexOf(item)!== -1){
//     console.log( " the element is present in an array")
// }else{
//     console.log(" the element is  not in array ")
// }

// for (i=2; i<=10; i+=2){
//     console.log(i);
// }


// for (i=10; i>=2; i-=2){
//     console.log(i);
// }

// for (i=5; i<=50 ; i=i+5){
//     console.log(i)
// }

// let table = prompt("enter your number:");
// let n=parseInt(table);

// for (i=n ; i<=n*10 ; i=i+n){
//     console.log(i)
// }

// for ( let i=1 ; i<=3 ; i++){
//     console.log("outer loop");
//     for(let j=1 ; j<=3 ; j++){
//         console.log(j)
//     }
// }


// let i=1;

// while(i<=5){
//     console.log(i);
//     i++;
// }


// let j=5;

// while(j>=1){
//     console.log(j);
//     j--;
// }



// let fav= "kalki";

// let guess=prompt("guess the  movie name ");

// while ((guess!= fav) && (guess!="quit")){
//     guess=prompt("Guess again:                    Enter 'quit' to exit the Game")
// }

// if (guess ==fav){
//     console.log("Congrats you entered correct movie!")
// }else{
//     console.log("you Quit")
// }


// let fav= "kalki";

// let guess=prompt("guess the  movie name ");

// while (guess != fav ) {
//     if( guess == "quit"){
//         console.log("you quit");
//         break;
//     }
//     guess=prompt("Guess again:  please try again / enter quit to exit the game ")
// }

// if (guess == fav){
//     console.log("Congrats you entered correct movie!")
// }



// let fruits = [ "mango" , 'apple', "banana" ,"litchi" , "orange"];

// fruits.push("pineapple");
// fruits.unshift("starfruit");

// for(i=0; i<fruits.length;i++){
//     console.log(i, fruits[i]);
// }

// console.log("----reverse----")

// for(i=fruits.length-1; i>=0;i--){
//     console.log(i, fruits[i]);
// }


// let heroes = [["ironman", "spiderman","thor"],["superman", "wonder women" , "flashman"]];

// for (let i=0 ;i<heroes.length;i++){
//     console.log(i, heroes[i], heroes[i].length);
//     for(let j=0; j<heroes[i].length; j++ ){
//         console.log(`j=${j}, ${heroes[i][j]}`);
//     }
// }


// let fruits = [ "mango" , 'apple', "banana" ,"litchi" , "orange"];

// for (fruit of fruits){
//     console.log(fruit);
// }

// let heroes = [["ironman", "spiderman","thor"],["superman", "wonder women" , "flashman"]];
// for (list of heroes){
//     for(hero of list){
//         console.log(hero);
//     }
// }






//---------- TODO -----------



// let todo=[];

// let req = prompt("Please enter your Request:");

// while(true){
//     if (req =="quit"){
//         console.log("Quiting The App");
//         break;
//     }

//     if(req =="list"){
//         console.log("--------------------");
//         for(i=0;i<todo.length;i++){
//             console.log( i, todo[i]);
//         }
//         console.log("--------------------");
//     }else if(req=="add"){
//        let task = prompt("please enter the task you want to add:");
//        todo.push(task);
//        console.log("Task Added!")
//     }else if(req=="delete"){
//         let idx =prompt("please enter the task index:");
//         todo.splice(idx,1);
//         console.log("task deleted")
//     }else{
//         console.log("wrong request!")
//     }

//     req = prompt("Please enter your Request:");

// }


//------------------------------------------------------------------------------------------------------------------

//-------------------------- assignment Questions -----------------------------

//  --- 1.Qs1.Write a JS program to delete all occurrences of element ‘num’ in a given array .Example:if arr=[1,2,3,4,5,6,2,3] & num=2


// let arr = [ 1,2,3,4,5,6,2,3];
// let num=2;

//-----code---------

// for (i=0; i<arr.length; i++){
//     if( arr[i]==num){
//        let newArr= arr.splice(i,1);
        
//     }
// }
// console.log(arr);



//------.2.Qs2.Write a JS program to find the no.of digits in a number . 
// Example:if number=287152, count=6..

//-----code---------

// let num = 287152;
// let count =0;
// let copy =num;

// while (copy>0){
//     count++;
//     copy = Math.floor(copy/10)
// }

// console.log(count);




//---3.Qs3.Write a JS program to find the sum of digits in a number. 
// Example: if number = 287152, sum=25.

//-----code---------

// let num=2871152;

// let sum=0;
// let copy =num;
//  while (copy>0){
//     digit=copy%10
//     sum=sum+digit;
//     copy=Math.floor(copy/10);
// }

// console.log(sum);



//-----4.Qs4.Print the factorial of a number n .[Factorial of a number n is the product of all positive integers less than or equal to a given positive integer and denoted by that integer.]
//Example:
// 7!(factorial of 7)=1x2x3x4x5x6x7=5040
// 5!(factorial of5 )=1x2x3x4x5=120 
// 3!(factorial of3)=1x2x3=6
// 0!Is always 1

//-----code---------

// let n=9;
// let fact=1;

// for (i=1; i<=n;i++){
//     fact*=i;
// }
// console.log(`factorial of ${n} is ${fact} `);




//---Q.5.:Find the largest number in an array with only positive numbers.?

//-----code-----

// let arr=[2,5,10,4,2,7,1,9];

// let large=0;

// for (i=0 ; i<=arr.length;i++){
//     if(large<arr[i]){
//         large=arr[i];
//     }
// }
// console.log(large);


//--------------------------------------------------------------------------------------------------------------------





// ------ object literals -----------


// ----- syntax for object ------

// let student = {
//     name : "vinsai",
//     age : 21,
//     grade :"B.tech",
//     marks : [76,69,56,71,80],
// };

// student.clg="aurora";//to add a key & its value 
// delete student.age;// to remove key & its value from object
// delete student.marks[0];//deletes 0 index element from the objects marks array

// console.log(student);




// const post={
//     username:"@vinsai",
//     content: "this my first post  in this account...",
//     likes: 99,
//     reposts:6,
//     tags:["@apnacollage","@sigma6.0", "@shradhakhapra"]
// };

// console.log(post["content"]);


// let student = {
//     name : "vinsai",
//     age : 21,
//     grade :"B.tech",
//     marks : [76,69,56,71,80],
//     city : "hyd",
// };

// student.city = "mumbai"; //updating city to "hyd " to "mumbai"
// student.gender= "male";// adding gender to the student object 
// student.marks =[46,82,65,73,96];//updating the marks 
// delete student.grade;//deleting the grade from object using the delete function 

// console.log(student);

//---------------------------------------------------

//--- Nested objects --------

// let classInfo = {
//     vinsai:{
//         grade:"O",
//         CITY:"wgl"
//     },
//     rakesh:{
//         grade:"A",
//         city:"jmgta"
//     },
//     dev:{
//         grade:"A+",
//         city:"lbnagar"
//     },
//     ankush:{
//         grade:"A",
//         city:"nkd"
//     },
// };

// // console.log(classInfo);

// classInfo.vinsai.CITY="hyd";
// console.log(classInfo);
// console.log(classInfo.vinsai.grade);//O ----either----// console.log(classInfo.vinsai["grade"]);
// console.log(classInfo.vinsai);




// let classInfo = [
//     {
//         name:"vinsai",
//         grade:"O",
//         CITY:"wgl"
//     },
//     {
//         name:"rakesh",
//         grade:"A",
//         city:"jmgta"
//     },
//     {
//         name:"dev",
//         grade:"A+",
//         city:"lbnagar"
//     },
//     {
//         name:"Ankush",
//         grade:"A",
//         city:"nkd"
//     },

// ];

// let gender=classInfo[0].gender="male";

// console.log(classInfo);//[
//                     //     { name: 'vinsai', grade: 'O', CITY: 'wgl' },
//                     //     { name: 'rakesh', grade: 'A', city: 'jmgta' },
//                     //     { name: 'dev', grade: 'A+', city: 'lbnagar' },
//                     //     { name: 'Ankush', grade: 'A', city: 'nkd' }
//                     //   ]


// console.log(classInfo[0]);//{ name: 'vinsai', grade: 'O', CITY: 'wgl' }

// console.log(classInfo[0].CITY);//wgl



//-----------math.random from 1 to 10-------------


// // const math = Math.random() * 10;


// let mathInt=Math.floor(Math.random() * 10)+1;

// console.log(mathInt);


// let mathInt=Math.floor(Math.random() * 100)+1;

// console.log(mathInt);



// let mathInt=Math.floor(Math.random() * 5)+1;

// console.log(mathInt);




// let mathInt=Math.floor(Math.random() * 5)+20;

// console.log(mathInt);



//-------number guessing game ---------


// const max = prompt (" enter the max number:");

// const random = Math.floor( Math.random() * max) + 1;

// let guess = prompt ("guess the number: ");

// while(true){
//     if (guess == "quit"){
//         console.log("user Quit!");
//         break;
//     }

//     if (guess == random){
//         console.log("Congrats! You Guessed Right .. The random Number was ", random);
//         break;
//     }else if(guess < random){
//        guess = prompt("Hint!! : your Guess Was Too small ... please try again" );
//     }else{
//         guess = prompt("Hint!! : your Guess Was Too Large ... please try again");
//     }

// }


//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------



//----------assignment practice Questions ------------


//-----Qs1 . Create a program that generates a random number representing a dice roll.
// [The number should be between 1 and 6 ].


// const Dice = Math.floor(Math.random()*6)+1;
// console.log(Dice);



//---Qs2.Create an object representing a car that stores the following properties for the 
// car:name,model,color.
// Print the car’s name.

// const car={
//     name:"Maruti Suzuki", 
//     model:"Maruti Suzuki Dzire ",
//     color:"white",
// };

// console.log(car["name"]);



//Qs3.Create an object Person with their name , age and city .
// Edit their city’s original value to change it to “NewYork” .
// Add a new property country and set it to the UnitedStates


// const person={
//     name:"vinsai",
//     age:21,
//     city:"warangal",
// };

// person.city="NewYork";
// let country = person.country="United States";

// console.log(person);


//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------

//                            -----Functions-----

//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------

//----- function Syntax -------

// function name(){
//     // do something logic 
// }

// function calling (using the function)
// name();

//-----------------------------


// ----- strings in functions ------

// function MyName(){
//     console.log(" Hey Vinsai")
// }

// MyName();

// ----- for loops in function -----

// function forLoop(){
//     for( i=0; i<=5; i++){
//         console.log(i);
//     }
// }

// forLoop();

// ---- if else in functions  ------

// function isAdult(){
//     let age = 19;
//     if (age>= 18){
//         console.log(" you are an adult...");
//     }else{
//         console.log(" you are not an adult...");
//     }
// }

// isAdult();


// --- create a Function to roll a dice && always display the value of the dice (1 to 6)

// function rollDice(){
//     let random = Math.floor(Math.random()*6)+1
//     console.log(random);
// }

// rollDice();


//--------------------c------------------------------------------------------------------------


// ----- functions with arguments ------ 

// syntax 
// function name(arg1 , arg2...){
// // do something 
//}

//----------------------------------------------------------------
// -- crete a function that gives us the average if 3 numbers....

// function average( a, b,c){
//     avg=(a+b+c)/3
//     console.log(avg);
// }

// average(1,5,9);


//-------------------------------------------------------------------
// crete a function that prints the multiplication table of a number

// function table(a){
    
//     for(i=a; i<=a*10; i=i+a){
//         console.log(i);
//     }
// }

// table(5);

//-------------------------------------------------------------------

//Q. create a function that returns the sum of numbers from 1 to n 

// function Sum(n){
//     let sum=0;
//     for (i=1;i<=n;i++){
//         sum=sum+i;
//     }
//     return sum;
// }

// SUM=Sum(6);

// console.log(SUM)


//-------------------------------------------------------------------

//Q.crete a function thar returns the concatenation of all strings in an array.?

// let str = ['hey', "hello" , "vinsai"];

// function concati( str){
//      let result = '';
//      for ( i=0 ; i<=str.length; i++){
//         result = result +str[i];
//     }

//     return result;
// }

// con=concati(str);

// console.log(con);

//-----------------------------------------------------------------------------------------------------------------

// let greet = "Hello!";//global scope 

// function changeGreet(){
//     let greet = "namaste";// functional scope 
//     console.log(greet);
//     function innerGreet(){
//         console.log(greet);// lexical scope
//     }
//     innerGreet();
// }

// console.log(greet); 
// changeGreet();

// --- output ---

// Hello!
// namaste
// namaste

//-------------------------------------------------------------------------------------------------------------


// function multiGreet(func , count){
//     for( i=1 ; i<=count; i++){
//         func();
//     }
// }

// let greet = function(){
//     console.log("HEllO!");
// }

// multiGreet( greet , 5);


// function oddEvenTest(request){
//     if(request == "odd"){
//         return function(n){
//             console.log(!(n%2==0));
//         }
//     }else if(request=="even"){
//         return function(n){
//             console.log(n%2==0);
//         }
//     }else{
//         console.log("Wrong Request")
//     }
    
// }

// let num = prompt("enter a number:");
// let test=num;
// let request = "odd"; // or " even "

// let func = oddEvenTest(request);

// console.log(func(test));


// const calculator={
//     add:function(a,b){
//         return a+b;
//     },
//     sub:function(a,b){
//         return a-b;
//     },
//     mul:function(a,b){
//         return a*b;
//     }
// }



//--------------------------------------------------------------------------------------------------------------------------------------------\

             //----------------------Assignment questions --------------------------------

//---------------------------------------------------------------------------------------------------------------------------------------------/



// arr = [ 1,5,3,8,64,7,,9,44,5,88,22,66,634,28,8];

// let n=8;

// function largestNumber(arr,n){
//     large=[];
//     for(i=0; i<=arr.length;i++){
//         if(arr[i]>n){
//             console.log(arr[i])
//         }
//     }

// }

// largestNumber(arr ,n);



// let str= "abcdabcdefgggh";

//  function getString(str){
//     let ans='';

//     for (i=0;i<str.length;i++){
//         let currchar=str[i];
//         if (ans.indexOf(currchar)==-1){
//             ans=ans+currchar;
//         }
//     }
//     return ans;
// }

// getString(str);



// let start =100;
// let end = 200;

// function Random(start , end ){
//     let diff= end - start;
//    let random = Math.floor(Math.random()*diff)+start;
//    return random;
// }

// let randa = Random(start,end);

// console.log(randa);




// let str = prompt(" enter the string:")

// function vowel(str){
//     count="";
//     for(i=0; i<=str.length; i++){
//         if( str[i]=="a"||
//             str[i]=="A"||
//             str[i]=="e"||
//             str[i]=="E"||
//             str[i]=="i"||
//             str[i]=="I"||
//             str[i]=="o"||
//             str[i]=="O"||
//             str[i]=="w"||
//             str[i]=="W"
//         ){
//             count++;
//         }
       
//     }
//     return count;
// }


// let ans=vowel(str);

// console.log(`Vowels in given string ${ans}`);


//--------------------------------------------------------------------------------------------------------------------------------------------\
//--------------------------------------------------------------------------------------------------------------------------------------------\


// console.log("hi there!");

// setTimeout( ()=>{
//     console.log("apna collage");
// },1000); //  executes after  ----  1sec   ----

// console.log("welcome to");


// setInterval(()=>{
//     console.log("apna collage:");
// },2000); //---- executes continuously in interval of times 


//  const square = (n) =>n**2;

//  let sq=square(4);
//  console.log(sq)


// const id=setInterval(()=>{
//     console.log("Hello World!");
// },2000); 

// setTimeout(()=>{
//     clearInterval(id);
//     console.log("interval cleared")
// },12000);

//--------------------------------------------------------------------------------------------------------------------------------------------\
 
//-------------------- assignment questions --------------------

//--------------------------------------------------------------------------------------------------------------------------------------------\

// const object={
//     message:'Hello,World!',
//     logMessage(){
//         console.log(this.message);
//     }
// };
    
// setTimeout(object.logMessage,1000);// undefined


// let length=4;
// function callback(){
//     console.log(this.length);
// }    

// const object={
//     length:5,
//     method(callback){
//         callback();
//     },
// };

// object.method(callback,1,2);

// let arr =[1,2,3,4,5,6];

// const arrayAverage=(arr)=>{
//     let total =0;
//     for(let num of arr){
//         total= total+num;
//     }
//     return total / arr.length;
// }

// console.log(arrayAverage(arr));



// let  num = 4;
// const isEven=(num)=> num%2==0;

// console.log(isEven(num));

//--------------------------------------------------------------------------------------------------------------------------------------------\

// map() ===== crete a new array with new elements

//--------------------------------------------------------------------------------------------------------------------------------------------\

// let num = [1,2,3,4];

// let double = num.map(function(el){
//     return el*2;
// });

// console.log(double)

//--------------------------------------------------------------------------------------------------------------------------------------------\

 // filter() ===== crete a new array with new elements which returns true

//--------------------------------------------------------------------------------------------------------------------------------------------\

// let num= [2,4,1,5,6,2,7,8,9,3];

// let even=num.filter((num)=> (num%2==0));
  
// console.log(`array with filter items ${even}`);

//--------------------------------------------------------------------------------------------------------------------------------------------\

 // every() ==== returns true if every element of array gives true for some functions else returns false...

//--------------------------------------------------------------------------------------------------------------------------------------------\


//  let arr = [ 2 ,4,6,8,];

//  let even = arr.every((arr)=>(arr%2==0));

//  console.log(even);// true == every element in the array was even 

//  let arr1 = [ 2 ,4,6,8,7 ,5];
//  let odd = arr.every((arr)=>(arr%2!=0));

//  console.log(odd);// false == every element in the array was not an odd number 

//--------------------------------------------------------------------------------------------------------------------------------------------\

 // --- some()  ===  returns true if some elements of array gives true for some function else false when every element is false ...

//--------------------------------------------------------------------------------------------------------------------------------------------\

// let arr =[1,2,3,4,5,6,7,8];

// let  even = arr.some( (arr)=>(arr%2==0))

// console.log(even); // true == because every element is array is not an odd

//--------------------------------------------------------------------------------------------------------------------------------------------\

 // reduce()  === reduces the array to a single value and returns that single value 

//--------------------------------------------------------------------------------------------------------------------------------------------\

// let arr=[1,2,3,4];

// const reduc = arr.reduce((res,el)=>
//    (res + el));

// console.log(reduc);


// let arr = [ 1,2,8,6,4,9,3,7,9,5];
// let max= arr.reduce((max, el)=>{
//     if (max<el){
//         return el
//     }else{
//         return max;
//     }
// });
// console.log(max);

//--------------------------------------------------------------------------------------------------------------------------------------------\


// let Nums = [ 10,20,30,40,50,-1];

// let res=Nums.every((el)=> el%10==0);

// console.log(res);


// function getMin(Nums){
//     let min = Nums.reduce((min, el)=>{
//         if (min>el){
//             return el;
//         }else{
//             return min;
//         }
//     });
//     return min;
// }

// console.log(getMin(Nums));

//--------------------------------------------------------------------------------------------------------------------------------------------\
 
 // default parameters == giving a Default value to the arguments

//--------------------------------------------------------------------------------------------------------------------------------------------\


    // function sum( a , b=2){
    //     return a+b;
    // }
     
    // console.log(`the sum=${sum(2)} b already declared defaultly as 2 ... `);// sum=4;  because b already declared as 2 defaultly

//--------------------------------------------------------------------------------------------------------------------------------------------\

 // === spread() ==== ...variable
 
//--------------------------------------------------------------------------------------------------------------------------------------------

 // rest() == allows a function to take an indefinite number of arguments and bundle them in an array 

//--------------------------------------------------------------------------------------------------------------------------------------------
//   function sum(...args) {
//     for (i=0; i<args.length;i++){
//         console.log("you gave us:",args[i]);
//     }
//   }

//   sum(2,5,3,6,8,9);

//--------------------------------------------------------------------------------------------------------------------------------------------
  // Destructuring()  === 
//--------------------------------------------------------------------------------------------------------------------------------------------
//   let names = [ " tony", "bruce", "peter", "steeve", "abc", "xyz", "pyq"];

//   let [ winners, runners , ...others ]=names;

//   console.log (`winner=${winners}, runner=${runners}, others=${others}`);
//--------------------------------------------------------------------------------------------------------------------------------------------
  // Destructuring()  for objects ...
//--------------------------------------------------------------------------------------------------------------------------------------------
  
// const student ={
//     name:"vinsai",
//     age:21,
//     class:"3rd year",
//     subjects:["ai","ml","flat","Dppm","iot"],
//     userName:"@_vinsai_",
//     password:"Vinsai@2003",
// };

// let {userName , password}= student;

// console.log({userName , password});
//--------------------------------------------------------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------------------------------------------------------


// let num = [1,2,3,4];

// let double = num.map(function(el){
//     return el+5;
// });

// console.log(double)

// let numbers=[2,4,6,8,-2,-4];
// console.log(numbers.map((number)=>number+5));




// let strings=["adam","bob","catlyn","donald","eve"];
// let upper = strings.map((strings) => strings.toUpperCase());

// console.log(upper);




// let nums=[1,2,3,4,5];

// let square = nums.map((nums)=>nums**2);
// console.log(square);

// let sum= nums.reduce((acc,sum)=>acc+sum);
// console.log(`sum of all the numbers in an array ${sum}`);

// let average= sum/nums.length;
// console.log(`average of an array= ${average}`);




// let doubleOfArray = (...args)=>[
    
//     ...args.map((v)=>v*2),
// ];

// let ans=doubleOfArray(2,5,6,8[5]);//4,10,12,NaN
// console.log(ans);



// const doubleAndReturnArgs=(arr,...args)=>[
//     ...arr,
//     ...args.map((v)=>v*2),
// ];

// let anv=doubleAndReturnArgs([1,2,3],4,4);

// console.log(anv);

// let mergeObjects =(obj1, obj2)=>({...obj1,...obj2});

// let ans=mergeObjects({a:1,b:2},{c:3,d:4});
// console.log(ans);



// let arr = ["HEllO ",];
// let newStr= prompt("enter the string:  ");
// arr.push(newStr);

// let c=arr.reduce((a,b)=>{
//     return a+b;
// })
// console.log(c);

console.log("hello")