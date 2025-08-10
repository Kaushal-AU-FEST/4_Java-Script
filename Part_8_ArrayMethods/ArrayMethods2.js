//-----------Default parameter ----------------
// ..its giving a default value to the parameter


// function sum(a,b=10){
//     return a+b;

// }
// function sum(a=10,b){
//     return a+b;

// }               //NaN in case of sum(3)

// console.log(sum(1,3));
// console.log(sum(3));





// ---------------Spread----------
//......Its expand iterable into multiple values.       Single value-->multiple value
// let num="12344";
// let num2="Kaushal";
// console.log(...num);
// console.log(...num2);
// console.log(...num,...num2);
// let str=["kaushal"];
// console.log(...str);
// console.log(..."kaushal");


//------Spread with object literals---
// let num={
//     email:"Kaushalvadher@gmail.com",
//     pass:93472
// };
// let datacopy={...num,id:123};

// let arr=[1,2,3,4,5];
// let obj1={...arr};
// console.log(obj1);
// let str="Hello";
// let obj2={...str};
// console.log(obj2);




//----------------------------Rest----------
//Allow to function to take an numbers of arguments and bundle it in array          Multiple->single
// function sum(...args){
//     for(let i=0;i<args.length;i++){
//         console.log("You gave us : ",args[i]);
//     }
// }
// // sum(4,5,4,2,6,4,2);
// function min(...args){
//     console.log(...args);
//     console.log(args.length);
//     console.log(args.push(3));
//     console.log(args.length);
//     console.log(args);
// }
// min('a','b','c','d');


// function sum(...args){
//     return args.reduce((res,el)=>{
//         return res+=el;
//     });
// }
// console.log(sum(14,5,8,45,3));


//finding the minimum of the arguments

// function min(...args){
//     return args.reduce((min,el)=>{
//         if(min<el)  return min;
//         else return el;
//     });
// }
// console.log(min(12,5,7,8,4,8,0,3));




//minmium with message:


// function min(msg,...args){
//     console.log(msg);
//     return args.reduce((min,el)=>{
//         if(min<el)  return min;
//         else return el;
//     });
// }
// console.log(min("Minimum number is :",12,5,7,8,4,8,0,3));



//------------------Destructuring------------
// let names=["tony","bruce","peter","odine"];
// // let winner=names[0];
// // let runnerup=names[2];
// let [winner,runnerup,...other]=names;
// console.log(names);
// console.log(winner);
// console.log(runnerup);
// console.log(other);



//---using in objects
const students={
    name:"kaushal",
    age:12,
    class:10,
    username:"kaushalvadher",
    password:456789
};
let [username,password]=students;

console.log(username);
console.log(password);