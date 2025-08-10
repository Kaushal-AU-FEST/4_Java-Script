let btn=document.querySelector("button");

function getrandomcolor(){
    let red=Math.floor(Math.random()*255);
    let green=Math.floor(Math.random()*255);
    let blue=Math.floor(Math.random()*255);

    let color=`rgb(${red},${green},${blue})`;

    return color;

}

btn.addEventListener("click",function(){
    // console.log("Generated Random Color");
    let h3=document.querySelector("h3");
    let randomColor=getrandomcolor();
    h3.innerText=randomColor;

    console.log("Color Updated");


    let div=document.querySelector("div");
    div.style.backgroundColor=randomColor;
})