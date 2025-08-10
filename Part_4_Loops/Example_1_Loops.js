// for(let i=0;i<=5;i++){
//     console.log(i);
// }

// for(let i=5;i>=1;i--){
//     console.log(i);
// }

// for(let i=10;i>=1;i=i-3){
//     console.log(i);
// }




// ----------Print odd number--------------
// console.log("Forward");
// for(let i=1;i<15;i++){
//     if(i%2!=0){
//         console.log(i);
//     }
// }
// console.log("Backward");
// for(let i=15;i>=1;i=i-2){
//     console.log(i);
// }



// // ---------------Print all Even Number---------------
// for(let i=2;i<=10;i=i+2){
//     console.log(i);
// }
// for(let i=10;i>=2;i=i-2){
//     console.log(i);
// }

//----------Multiplication Table-------------
// let n=prompt("Enter the number that you want table:");
// for(let i=1;i<=10;i++){
//     console.log(`${n} * ${i} = ${n*i}`);
// }


// ----------Nested For loop-----------------
// for(let i=1;i<=3;i++){
//     for(let j=1;j<=3;j++){
//         console.log(j);
//     }
// }


// --------------While Loop-----------------
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }

// let i=5;
// while(i>=1){
//     console.log(i);
//    i--; 
// }

// ----------------Guess Fav movie------------
// const fav="Avatar";

// let guess=prompt("Guess Movie:");
// while(guess!=fav && guess!="quit"){
//     if(guess=="quit"){
//         console.log("You quit");
//         break;
//     }
//     guess=prompt("Wrong!!!!....Try again:");
// }
// alert("Yaaaaho");
// console.log("Congratulation");



// --------------Break Statement---------------
// let i=1;
// while(i<=5){
//     if(i==3){
//         break;
//     }
//     console.log(i);
//     i++;
// }

// ---------------Loop With Array-------------------
// let fruit=["Mango","Banan","litchi","Gvava","Orange"];
// fruit.push("Graphs");
// for(let i=0;i<fruit.length;i++){
//     console.log(i,fruit[i]);
// }


// ---------------Nested Loop for Arrays------------
// let heroes=[ ["Batman","Aquaman","Flash"], ["Ironman","Hulk","Thor"],["Ghamora","Wanda","msmarvel"]];

// for(let i=0;i<heroes.length;i++){
//     console.log(`List No.${i}`);
//     for(let j=0;j<heroes[i].length;j++){
//         console.log(heroes[i][j]);
//     }
// }



// ----------------For of loops------------------------\
// let num=[2,4,6,3,5,6];
// for(i of num){
//     console.log(i);
// }

// let fuits=["Mango","Gvava","Lemon"];
// for(i of fuits){
//     console.log(i);
// }

// for(char of "Kaushal"){
//     console.log(char);
// }


// _____________Nested for of loop-------------------
let heroes=[ ["Batman","Aquaman","Flash"], ["Ironman","Hulk","Thor"],["Ghamora","Wanda","msmarvel"]];

for(list of heroes){
    console.log(list);
    for(hero of list){
        console.log(hero);
    }
}