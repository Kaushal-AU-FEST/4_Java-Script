// // console.log("Hello ");

// function hello(){
//     console.log("Hello");
// }

// hello();
// hello();
// hello();
// hello();


// function print(){
//     for(let i=0;i<=5;i++){
//         console.log(i);
//     }
// }
// print();


// function printpoem(){
//     console.log("hahahahahahahahaha");
// }
// printpoem();


// function dice(){
//     console.log(Math.floor(Math.random()*6)+1);
// }

// console.log("First turn :",dice());
// console.log("Second turn :",dice());
// console.log("Third turn :",dice());
// console.log("Fourth turn :",dice());


// -------------------Function with arguments----------
// function printname(name,age){
//     console.log(name,age);
// }

// printname("Kauhsal",19);


// function sum(a,b){
//     console.log(a+b);
// }
// sum(1,4);


// function avg(a,b,c){
//     console.log(`Average is ${(a+b+c)/3}`);
// }

// avg(1,2,3);

// console.log(avg);
// console.log(Math.random);

// function multiplicationtable(n){
//     for(let i=1;i<=10;i++){
//         console.log(`${n} * ${i} = ${n*i}`);
//     }
// }
// multiplicationtable(3);


// function sum(a,b){
//     return a+b;
// }
// console.log(sum(2,3));
// console.log(sum(sum(2,3),4));

// -----------sum of n number-------------
// function sumon(n){
//     let sum=0;
//     for(let i=1;i<=n;i++){
//         sum+=i;
//     }
//     return sum;
// }
// console.log(sumon(5));


// ----------------Return concatination in array----------
let str=["hi","hello","by","!"];

// function concat(str){
//     let result="";
//     for(msg of str){
//         result=result+msg;
//     }
//     return result;
// }


// function concat(str){
//     let result="";
//     for(let i=0;i<str.length;i++){
//         result+=str[i];
//     }
//     return result;
// }
// console.log(concat(str));




// {
//     let a=23;
// }
// console.log(a);
// 


// function outer(){
//     let x=2;
//     let y=34;
//     function inner(){
//         console.log(x);
//     }
//     inner();
// }
// outer();


// const sum=function(a,b){
//     return a+b;
// }
// console.log(sum(2,3));


// const print=function(){
//     console.log("Hello");
// }
// console.log(print);

// ----------------------Higher Order function-----------------------

// function multiplegreet(func,n){
//     for(let i=1;i<=n;i++){
//         func();
//     }
// }
// let greet=function(){
    //     console.log("Hello");
    // }
    
    // multiplegreet(greet,2);

    // multiplegreet(function(){console.log("Hello");},3);


    
// function oddOrEvenFactory(request){
//     if(request=="odd"){
//         let odd=function(n){
//             console.log(!(n%2==0));
//         }
//         return odd;
//     }
//     else if{
//         let even=function(n){
//             console.log((n%2==0));
//         }
//         return even;
//     }
//     else{
//         console.log("Wrong request");
//     }
// }
// let request="odd"

// const calc={
//     num:55,
//     add:function(a,b){
//         return a+b;
//     },
//     sub:function(a,b){
//         return a-b;
//     },
//     mul:function(a,b){
//         return a*b;
//     }
// };
// console.log(calc);
// console.log(calc.sub(2,3));


