//-------------Manupilation------------------

// let para=document.querySelector("p");
// console.dir(para);
// console.dir(para.innerText);
// console.dir(para.innerHTML);
// console.dir(para.textContent);  

// para.innerText="abc";
// para.innerHTML="Hi i am <b>spider-man</b>"


// let heading=document.querySelector("h1");
// heading.innerHTML="<u>Spider-man</u>";
// heading.innerHTML=`<u>${heading.innerText}</u>`;



//-------------Getters and setters--------
// let img=document.querySelector("img");
// img.getAttribute('id');             //mainimg
// img.setAttribute("id","SpidermanImg");      //id:mainimg-->spidermanImg
// img.setAttribute("src","Assets/Man.png");


//--------------Manupulating Styling-------
// let link=document.querySelectorAll(".box a");
// for(let i=0;i<link.length;i++){
//     link[i].style.color="Yello";
// }


// for(i of link){
//     i.style.color="red";
// }


//--------------ClassList--------------(add,remove,contains,toggle)
// let heading=document.querySelector("h1");
// console.log(heading.classList);
// heading.classList.add("green");
// heading.classList.add("wavy");
// heading.classList.remove("green");
// console.log(heading.classList.contains("green"));
// console.log(heading.classList.contains("wavy"));
// console.log(heading.classList.toggle("green"));


// let box=document.querySelector(".box");
// box.classList.add("green");
// box.classList.remove("green");


//---------------Navigation--------(we can Goes one elements to second elements)
// (PerentElements,children,previousElementssiblings/nextElementssibling)
// let h4=document.querySelector("h4");
// console.log(h4.parentElement);
// console.log(h4.childElementCount);
// console.log(h4.children);       //return collection


// let box=document.querySelector(".box");
// console.log(box.childElementCount);
// console.log(box.children);


// let ul=document.querySelector("div ul")
// console.log(ul.children);
// console.log(ul.parentElement);
// console.log(ul.children[0]);
// console.log(ul.children[1]);
// console.log(ul.children[2]);


// let img=document.querySelector(".abc");
// console.log(img.src);
// console.log(img.previousElementSibling);
// img.previousElementSibling.style.color="green";


//-------------Adding elements on page------------
// document.createElement()----Method
// let newP=document.createElement("p");
// console.dir(newP);
// newP.innerText="Hi,i am new P";
// console.log(newP.innerText);
// let body=document.querySelector("body");
// body.appendChild(newP);                     //insert paragraph at last of body

// let box=document.querySelector(".box");
// box.appendChild(newP);                        //insert at box last

// let btn=document.createElement('button');
// console.dir(btn);
// btn.innerText="Click me";
// box.appendChild(btn);


// newP.append("This is new text");            //We can additional add in feature



// newP.append("Do,not click this button");
// newP.prepend("Do,not click this button");
// newP.append(btn);

// newP.insertAdjacentElement('beforebegin',btn);
// newP.insertAdjacentElement('beforeend',btn);
// newP.insertAdjacentElement('afterbegin',btn);
// newP.insertAdjacentElement('afterend',btn);
// box.removeChild(newP);


// box.remove();