// -------------------------Part-7----------------


// --------this keyword-----------------
// const student={
//     name:"kaushal",
//     age:19,
//     phy:78,
//     math:72,
//     chem:87,
//     avg:10,
//     getAvg(){
//         let avg=(this.phy+this.math+this.chem)/3;
//         console.log("Average is :",avg);                //avg-->inside the function
//         console.log("Average is :",this.avg);            //avg-->outside of the function (Objects this)
//         console.log(this);                          //this-->object
//     }
    
// };
// console.log(student.getAvg());





//------------------------Try & Catch-----------------------

// try{
//     console.log(a);
// }
// catch(e){
//     console.log(e.console);
//     console.log("A is not defined");
// }




//-------------------------Arrow Function-------------------
// ---------Arrow func with parameter and not return
// const sum=(a,b)=>{
//     console.log("Sum is ",a+b);
// }
// sum(3,4);



//-----------Arrow func with parameter and return value
// const cube=(n)=>{
//     return n*n*n;
// }
// console.log(cube(4));

// const power=(a,b)=>{
    // return Math.pow(a,b);
    // return a**b;
// }
// console.log(power(2,4));



// --------------If single arguments and return value/ not
// const cube=n=>{                  //without Brackets
//     return n*n*n;
// }
// console.log(cube(3));



// -------------If arguments are not then () are compalsory
// const hello=()=>{
//     console.log("hello ji");
// }
// hello();




//-----------Implicit return function--------
// const mul=(a,b)=>(a*b);
// console.log(mul(2,3));



//---------------------------SetTimeout---------------------

// console.log("Oy");
// setTimeout(()=>{
//     console.log("Hi,Maate");
// },4000);    

// console.log("I am so sorry, this is my mistake");
// setTimeout(()=>{
//     console.log("This message was deleted");
// },5000);



//------------------------------SetInterval---------------
// console.log("Hi This was my mistake ");
// const id=setInterval(()=>{
//     console.log("Sorryyyyyyyyy");
// },2000);                              //To clear time interval write in console:clearInterval(id);



//--------------------------this with arrow function & Normal function---------------------
// const student={
//     name:"kaushal",
//     no:211,
//     prop:this,               //window object--Global Scope
//     getNo(){
//         console.log(this);              //students
//         console.log(this.no);           //211
//     },
//     getName:()=>{
//         console.log(this);              //Perents (this)-->student's this=>window
//         console.log(this.name);         //windows.name-->undefined
//     }
// };
// console.log(student.getNo());
// console.log(student.getName());



// ------------Practice question---------------
// Q>Write an function that return the squre of n
// const squre=(n)=>{
//     return n*n;
// }
// console.log(squre(4));
// const squre2=(n)=>(n*n);
// console.log(squre2(4));

//Q>Write a function that prints "Hello world"5 times at intervals of 2s each
// const id=setInterval(()=>{
//     console.log("Hello world");
// },2000);

// setTimeout(() => {
//     clearInterval(id);
//     console.log("Ran time is finish");
// }, 10000);
