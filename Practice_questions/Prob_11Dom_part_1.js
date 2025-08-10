let para1=document.createElement('p');
para1.innerText="Hey ,i am red";
document.querySelector("body").append(para1);
para1.classList.add("red");


let h3=document.createElement('h3');

h3.innerText="Het i am h3 tag";

document.querySelector('body').append(h3);

h3.classList.add("blue");



//A div with black border and pink bg color


let div=document.createElement("div");
div.innerText="This is div with black border and picnk bg color";
document.querySelector('body').append(div);
div.classList.add("pink");

