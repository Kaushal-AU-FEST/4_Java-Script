let form=document.querySelector("form");
// form.addEventListener("submit",function (event) {
//     event.preventDefault();
//     alert("Form Submited");
//     console.log("Form Submited");
// });



// form.addEventListener("submit",function (event) {
//     event.preventDefault();
//     let inp=document.querySelector("input");
//     // console.dir(inp.innerText);
//     // console.log(inp.innerText);     //we can't get value
//     console.log(inp.value);         //Here we get value
// });


// form.addEventListener("submit",function(event){
//     event.preventDefault();
//     let user=document.querySelector("#user");
//     let pass=document.querySelector("#pass");
//     console.log("Username",user.value);
//     console.log("Password",pass.value);

//     alert(`Hi ${user.value} ,Your Password is ${pass.value}`);
// });



form.addEventListener("submit",function (event) {
    event.preventDefault();

    let user=this.elements[0].value;        //form.elements[0]
    let pass=this.elements[1].value;
    // console.dir(form);
    // console.log(form.elements[0].value);
    // console.log(form.elements[1].value);
    console.log(user,":",pass);
    
})