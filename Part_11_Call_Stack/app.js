
//-----------------Lab 1-----------------

// function hello() {
//     console.log("Inside the Hello function");
//     console.log('Hello,   World!');
// }

// function demo() {
//     console.log("Calling Hello function");
//     hello();
// }

// console.log("Calling Demo Function");
// demo();

// console.log("Finish....");


//-----------------Lab 2-----------------
/*
i=0
function one() {
    i++
    console.log("Function one() Calling"+i+"th Time");
    return 1;
}

function two() {
    console.log("Calling third time");
    return one() + one();
}

function three() {
    console.log("Calling Second time");
    let ans = two() + one();
    console.log(ans);
}
console.log("Call First time");
three();*/

//-----------------Lab 3(BreakPoints)-----------------
/* Visualisation on Chrome */

//-----------------Lab 4(Single threaded nature)-----------------
/* Two type of Programming languges :
    1. Single Threaded : javascript, python
    2. Multi Threaded : Java, C++

    ->Call Backs: if we have a function which is taking time to execute then we can pass a function as a parameter to that function and that function will call the function when it is done.
    ->Set timeout: it is used to delay the execution of the function.
*/
// let a=25
// console.log(a);
// let b=10
// console.log(b);
// console.log(a+b);

// setTimeout(() => {
//     console.log("I am Coming....");
// }, 2000);
// setTimeout(() => {
//     console.log("I am Coming....");
// }, 2000);
//This will done by the browser not by the javascript engine.
// console.log("Hey there");

//At finally we Conclude that javascript is Asynchronous in nature.


//-----------------Lab 5(Callbacks Hell)-----------------
/*
h1 = document.querySelector("h1");
setTimeout(() => {
    h1.style.color = "red";
}, 1000);
setTimeout(() => {
    h1.style.color = "blue";
}, 2000);
setTimeout(() => {
    h1.style.color = "orange";
}, 3000);
*/
// h1 = document.querySelector("h1");
// function changeColor(color,delay){
//     setTimeout(() => {
//         h1.style.color = color ;
//     }, delay);
// }
// function changeColor(color,delay,nextcolorchange){
//     setTimeout(() => {
//         h1.style.color = color ;
//         if(nextcolorchange) nextcolorchange();
//     }, delay);
// }
//nextcolor change is a callback function
// changeColor("red",1000,() => {
//     changeColor("orange",1000,() => {
//         changeColor("green",1000,() => {
//             changeColor("blue",1000,() => {
//                 changeColor("purple",1000);
//             });
//         });
//     });
// });
//Here code is not good but callback is neasting called callback hell
//promises and async await is used to solve this problem.

// changeColor("red",1000);
// changeColor("orange",1000);
// changeColor("green",1000);
//This will not Give the red and orange color same time

// setTimeout(() => {
//     h1.innerText = "Hello";
//     h1.style.color = "red";
//     setTimeout(() => {
//         h1.innerText = "World";
//         h1.style.color = "blue";
//         setTimeout(() => {
//             h1.innerText = "Hello";
//             h1.style.color = "green";
//         }, 2000);
//     }, 2000);
// }, 2000);   

//-----------------Lab 6(Promises)-----------------
//The Promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
/*
function savetoDb(data,succes,failure){             //Here two callback use for success and failure
    let internetspeed = Math.floor(Math.random()*10)+1;
    if (internetspeed>4){
        succes();
    }
    else{
        failure();
    }
}

savetoDb("Hello",() => {
    console.log("Data Saved Successfully");
},() => {
    console.log("Data Not Saved");
});
*/
/*
function savetoDb(data, succes, failure) {
    let internetspeed = Math.floor(Math.random() * 10) + 1;
    if (internetspeed > 4) {
        succes();
    }
    else {
        failure();
    }
}
savetoDb(
    "Hello Brother",
    ()=>{
        console.log("Success 1: Data Saved Successfully");
        savetoDb(
            "Hello Mother",
            ()=>{
                console.log("Success 2 : Data saved successfully");
                savetoDb(
                    "Hello Father",
                    ()=>{
                        console.log("Success 3 : Data seved successfully");
                    },
                    ()=>{
                        console.log("Failure data not saved");
                    }
                );
            },
            ()=>{
                console.log("Failure Data is not saved");
            }
            );
        },
        ()=>{
            console.log("Failure data is not saved");
        }
    );
*/
//Thats code is called callback hell

//-----------------Lab 7(Refactoring with Promises)-----------------
//promises are used to solve the callback hell problem
//promise is taken as object resolve and reject
//resolve is used when the task is done
//reject is used when the task is not done
/*
function savetoDb(data){
    return new Promise((resolve,reject)=>{
        let internetspeed = Math.floor(Math.random()*10)+1;
        if (internetspeed>4){
            resolve("Success : Data Saved Successfully");
        }
        else{
            reject("Failure : Data Not Saved");
        }
    });
}
savetoDb("Hello Brother")
*/

//-----------------Lab 8(Then and catch method)-----------------
/*
let request = savetoDb("Hello Brother");
request.then(()=>{
    console.log("Promise is resolved");
}).catch(()=>{
    console.log("Promise is rejected");
});
*/
/*
savetoDb("Hello Brother").then((data)=>{
    console.log(data);
}).catch((error)=>{
    console.log(error);
});
*/

//-----------------Lab 9 & 10 (Promise Chaining ,Result and error in then() and catch())-----------------
//Promise chaining is used to call the multiple promises one after another
/*
savetoDb("Hello Brother").then((data)=>{
    console.log(data);
    return savetoDb("Hello Mother");
}).then((data)=>{
    console.log(data);
    return savetoDb("Hello Father");
}).then((data)=>{
    console.log(data);
}).catch((error)=>{
    console.log(error);
});
*/

//-----------------Lab 11(Refectoring old code:)-----------------
// h1 = document.querySelector("h1");
// function changeColor(color,delay,nextcolorchange){
//     setTimeout(() => {
//         h1.innerText = "appun ka collage";
//         h1.style.color = color;
//         if (nextcolorchange) nextcolorchange();    
//     },delay);
// }

// changeColor("red",1000,() => {
//     changeColor("orange",1000,() => {
//         changeColor("green",1000,() => {
//             changeColor("blue",1000,() => {
//                 changeColor("purple",1000);
//             });
//         });
//     });
// });

//This is call back hell
/*
let h1 = document.querySelector("h1");
function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            h1.style.color = color;
            resolve("Color Changed");
        }, delay);
    });
}

changeColor("red", 1000)
    .then(() => {
        console.log("Red was completed");
        return changeColor("orange", 1000);
    })
    .then(() => {
        console.log("Orange color was completed");
        return changeColor("green", 1000);
    })
    .then(() => {
        console.log("Green color was completed");
        return changeColor("blue", 1000);
    })
    .then(() => {
        console.log("Blue color was completed");
        return changeColor("purple", 1000);
    })
    .then(() => {
        console.log("Purple color was completed");
    })
    .catch((error) => {
        console.log(error);
    });
*/

//-----------------Lab 12(Async)-----------------
//async is used to make the function asynchronous
//async keyword : it is used to make the function asynchronous
//await keyword : it is used to wait for the promise to be resolved
//aysnc function always return the promise and the value of the promise is the value of the return statement of the function
// async function greet (){
//     return "Hello!";
// }
//if the function normally return then fullfill value return 
//else if value return then it will store to result and return 
//else error will come then it state will rejected state
/*
async function greet() {
    throw "Some Rendom Error";
    return "Hello!";
}

greet().then(() => {
    console.log("Promise is resolved");
}).catch((error) => {
    console.log("Promise is rejected",error);
});
*/

// let demo =async () =>{
//     return 5;
// }


//-----------------Lab 13(Await)-----------------

//Await is used to wait for the promise to be resolved
//It pauses the execution of surrounding async function until the promise is settled (resolved and rejected)
/*
function getNumber(){
    return new Promise((resolve,rejected)=>{
        let num = Math.floor(Mat.random()*10)+1;
    })
}
async function demo(){
    getNumber();
}
*/
//--------------------lab 14(Handling Rejection)-----------------
//If any error occur then it will handle by the try and catch block 

// let h1 = document.querySelector("h1");

// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random()*10)+1;
//             if(num<3){
//                 reject("Promise not accepted");
//             }
//             h1.style.color = color;
//             console.log(`Color changed to :${color}`);
//             resolve("Color changed!...");
//         },delay);
//     });
// }

// async function demo() {
//     try{
//         await changeColor("Green",1000);
//         await changeColor("red",1000);
//         await changeColor("blue",1000);
//         await changeColor("yellow",1000);
//     }
//     catch(error){
//         console.log(error);
//         console.log("error caught");
//     }
//     let a=10;
//     console.log(a);
//     console.log("New number:",a+6);
// }