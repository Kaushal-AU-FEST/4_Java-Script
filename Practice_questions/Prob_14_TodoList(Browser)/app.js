let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");


// btn.addEventListener("click",function(){
//     let item=document.createElement("li");
//     item.innerText=inp.value;
    
//     let delbtn=document.createElement("button");
//     delbtn.innerText="delete";
//     delbtn.classList.add("delete");
//     item.appendChild(delbtn);
//     ul.appendChild(item);
//     inp.value="";
// });

// let delbtns=document.querySelectorAll(".delete");
// for (delbtn of delbtns) {
//     delbtn.addEventListener("click",function(){
//         console.log("Deleted");
//     });
// }


btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=inp.value;

    let delBtn =document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value="";


    let delBtns =document.querySelectorAll(".delete");
    for (const delBtn of delBtns) {
        delBtn.addEventListener("click",function(event){
            let par=delBtn.parentElement;
            console.log(par);
            par.remove();
            console.log("Element Deleted");
        });
    }
});