// const student={
//     name:"kaushal",
//     no:211,
//     eng:4,
//     math:5,
//     phy:3,
//     getAvg(){
//         let avg=(this.eng+this.math+this.phy)/3;
//         console.log("Average is :",avg);
//         console.log(`${this.name} you got average :${avg}`);
//     }
// };
// console.log(student.getAvg());

// ----------------try and catch---------------
// try{
//     console.log("Hello");
//     console.log("Hello");
//     console.log("Hello");
//     console.log(a);
// }
// catch(err){
//     console.log("Variable is not defines");
//     console.log(err);
// }



// ------------------------Arrow function-------------------
const sum =(a,b)=>{
    console.log(a+b);
}
sum(1,2);
const mul=(a,b)=>{
    console.log(a*b);
}
mul(1,2);

const cube=(n)=>{
    return n*n*n;
}
console.log(cube(3));
const squre=(n)=>{
    return n*n;
}
console.log(squre(3));


const hell=()=>{
    console.log("Hello world");
}
hell();

