let div=document.querySelector("div");
let ul=document.querySelector("ul");
let lis=document.querySelectorAll("li");
div.addEventListener("click",function(){
    console.log("Div Was Clicked");
});
ul.addEventListener("click",function(event){
    event.stopPropagation();
    console.log("ul Was Clicked");
});
for(li of lis){
    li.addEventListener("click",function(event){
        event.stopPropagation();
        console.log("Li was clicked");
    });
}