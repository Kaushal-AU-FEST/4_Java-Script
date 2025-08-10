let arr=["Red","green","blue","Yellow","Oraqnge"];
console.log(arr);

// -----------"Red","green","blue","Yellow",
arr.splice(4);
console.log("Aftre slice(4)",arr);

// -----------"blue","Yellow"
arr.splice(0,2);
console.log("Ater slice(0,2):",arr);

// "blue","Yellow"
// splice(0,1)--> "Yellow"
// splice(0,1,"Grey","Violet")-->"Grey","Violet","Yellow"
arr.splice(0,1,"Grey","Violet");
console.log(arr);


arr.splice(1,0,"Pink");
console.log(arr);


// ____________Sort Mathod__________________

let days=["Sunday","Monday","Wednesdays","Friday","Tuesdays"];
console.log(days);
days.sort();
console.log(days);

let squares=[49,16,64,4,1,9];
console.log(squares);
squares.sort();
console.log(squares);
