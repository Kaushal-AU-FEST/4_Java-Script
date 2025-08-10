let inp=document.querySelector("input");
// inp.addEventListener("keydown",function(){        //keydown,keypress
//     console.log("Key was pressed");
// });
// inp.addEventListener("keyup",function(){        
//     // console.log(event);         //Code,keycode
//     console.log(event.code);
//     console.log(event.key);
//     // console.log("Key was Realesed");
// });

inp.addEventListener("keyup",function(){
    console.log("Code: ",event.code);
    if(event.code=="ArrowUp"){
        console.log("Character Move Forward");
    }else if (event.code=="ArrowDown") {
        console.log("Character Move Dowward");
    }else if (event.code=="ArrowLeft") {
        console.log("Character Move Left");
    }else (event.code=="ArrowRight") {
        console.log("Character Move Right");
    }
});

//To move Right left  (To track what key pressed )