// ---------------Array Method-----------


// ----------------forEach----------------              return all values/iteration


//-------Using Array
// let arr=[1,2,3,4,5,6,7,8];
// arr.forEach((el)=>{
//     console.log(el);
// });
// ------Using Object
// let arr=[
//     {
//         name:"kaushal",
//         age:12
//     },
//     {
//         name:"Zee",
//         age:23
//     }
// ];
// arr.forEach((el)=>{
//     console.log(el);
// });




// ------------------Map------------------          return new modify array of every elements

//------------By array
// let arr=[1,2,3,4];
// let squre=arr.map((el)=>{
//     return el*el;
// });
// console.log(arr);
// console.log(squre);

//-----------By object
// let arr=[
//     {
//         name:"kaushal",
//         age:12,
//         marks:70
//     },
//     {
//         name:"Zee",
//         age:23,
//         marks:93
//     }
// ];
// let gpa=arr.map((el)=>{
//     return el.marks/10;
// });

// console.log(gpa);



//------------------Filter--------------  //return new array of some elements(Modify)

//--------byarray
// let arr=[1,2,3,4,5,6,8];
// let num=arr.filter((el)=>{
//     return el%2==0;
// });
// console.log("Even number is",num);





//--------------Every-----------------              //return true if all sondition are true
// let arr=[2,4,6,8];
// let iseven=arr.every((el)=>{
//     return el%2==0;
// });
// console.log(iseven);



//-------------some-----------------            //return true id some condition are true
// let arr=[1,3,5,7,5,7,9,2,4];
// let isodd=arr.some((el)=>{
//     return el%2!=0;
// });
// console.log(isodd);

// console.log([1,2,3,4].some((el)=>{
//     return el%2!=0;
// }));





//----------Reduce-----------
// let arr=[1,2,3,4];

// let tsum=arr.reduce((res,el)=>{
//     return res+=el;
// });
// console.log(tsum);

//find maximum

// let arr=[1,5,3,-3,10,5,13];
// let max=arr.reduce((max,el)=>{
//     if(max>el) return max;
//     else return el;
// });
// console.log(max);

