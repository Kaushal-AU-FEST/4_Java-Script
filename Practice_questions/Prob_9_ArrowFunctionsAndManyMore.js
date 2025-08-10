// Q>Write a arrow function named arrayaverage that accepts an array of numbers and return the average of those number

// const arrayAverage=((arr)=>{
//     let total=0;
//     for(let number of arr){
//         total+=number;
//     }
//     return total/arr.length;
// });
// let arr=[1,2,3,4,5,6];
// console.log(arrayAverage(arr));



//Q>Write an arrow function named isEven() that takes a single number as argument and returns if it is even or not.
// const isEven=((num)=>{
//     if(num%2==0){
//         return true;
//     }
//     else{
//         return false;
//     }
// });
// let num=10;
// const isEven=(num)=> num % 2 == 0;
// console.log(isEven(num));




// //Q>What is output:
// const object1={
//     message:'Hello world!',
//     logMessage(){
//         console.log(this.message);          //this->refers global object (window)
//     }
// };
// setTimeout(object1.logMessage,1000);




// //Q>What is output:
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