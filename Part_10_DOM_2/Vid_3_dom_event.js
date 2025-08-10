let btn=document.querySelector("button");
let p=document.querySelector("p");
let h1=document.querySelector("h1");
let h3=document.querySelector("h3");


function changecolor(){
    console.dir(this.innerText);
    this.style.backgroundColor="lightblue";
}
btn.addEventListener("click",changecolor);
p.addEventListener("click",changecolor);
h1.addEventListener("click",changecolor);   
h3.addEventListener("click",changecolor);
btn.addEventListener("dblclick",nocolor);
p.addEventListener("dblclick",nocolor);
h1.addEventListener("dblclick",nocolor);   
h3.addEventListener("dblclick",nocolor);


function nocolor(){
    
    this.style.backgroundColor="nocolor";
}