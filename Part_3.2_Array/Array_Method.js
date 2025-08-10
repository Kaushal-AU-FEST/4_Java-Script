console.log("Array Method");

// Push  Unshift   Pop   Shift

let cars=["Audi","BMW","xuv","Maruti"];
// --------------------Push--------------------
cars.push("Toyota");
cars.push("Supra");
cars.push("Jeguar");
console.log(cars.length);

// console.log(cars[0][0]);

// ------------------Pop----------------------
cars.pop();
console.log(cars);

cars.shift();
console.log(cars);

// ---------------unshift--------------------
cars.unshift("Bughati");
console.log(cars);
cars.unshift("Lembo");
console.log(cars);

// -----------------shift--------------------
cars.shift();
console.log(cars);


let followers=["a","b","c","d"];

let blocked=followers.shift();

console.log(blocked);
console.log(followers);