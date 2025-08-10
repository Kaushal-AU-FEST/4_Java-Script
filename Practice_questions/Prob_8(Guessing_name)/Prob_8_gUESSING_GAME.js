const max =prompt("Enter the Maximum number(Your guess number must be is in this range)");

const random1 = Math.floor(Math.random()*max)+1;

let guess=prompt("Guess the number");
while(true){
    if(guess=="quit"){
        console.log("User quit");
        break;
    }
    if(guess==random1){
        console.log("You are right",random1);
        break;
    }
    else{
        if(guess<random1){
            guess=prompt("You guess to small number which is smaller than random number");
        }
        else{
            guess=prompt("You guess large number which is larger then random number");
        }
    }
}