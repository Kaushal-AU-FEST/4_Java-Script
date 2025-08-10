/*
//---------------------Accessing json data----------------

let jsonRes = '{"fact": "The Maine Coon is 4 to 5 times larger than the Singapura, the smallest breed of cat.","length": 84 }';
console.log(jsonRes);

console.log(jsonRes.fact);          //undefined

//-------------parse : To parse string data into json object 
//    jsondata  --> js obj 
jsonRes2 = JSON.parse(jsonRes);
console.log(jsonRes2);
console.log(jsonRes2.fact);
console.log(jsonRes2.length);
*/

/*

//----------- stringify(json): to parse a js object data into JSON
//     js obj --> jsondata
let student ={
    name : "Kaushal",
    Rollcall : 21
};

jsonobj = JSON.stringify(student);
console.log(jsonobj);

*/



//--------------First Api Request (using fetch)-----------


/*

let url = 'https://catfact.ninja/fact';

fetch(url)
// .then((res) => {
//     console.log("Response: ",res);
//     res.json().then((data)=>{
//         console.log(data);
//     })
// })
.then((res) => {
    // console.log("Response: ",res);
    return res.json();
})
.then((data) =>{
    console.log("Data: ",data.fact);
    return fatch(url);
})
.then((res)=>{
    return res.json();
})
.then((data2) =>{
    console.log("Data2: ",data2.fact);
})
.catch((error) =>{
    console.log("Errors- ",error);
})


console.log("I am happy");
console.log("Working with asyncrounsly ");

*/


/*
//----------------fetch with async / await----------

let url = "https://catfact.ninja/fact";

async function getFacts() {
    try{
        let res =await fetch(url);
        let data = await res.json();
        console.log("Response: ",data.fact);


        let res2 =await fetch(url);
        let data2 = await res2.json();
        console.log("Response: ",data2.fact);
    }
    catch(e){
        console.log("error: ",e);
    }

    console.log("Bye...........");

}
// go to browser and in console type getFacts()
//or type in editor
getFacts();

*/

//-----------axios-To create the HTTP request----------

let btn = document.querySelector("button");
btn.addEventListener("click",async ()=>{
    console.log("Button was clicked....");
    let facts =await getFacts();              //To call api and return the result facts
    console.log(facts);

    //Now accessing the paragraph to the html
    let p = document.querySelector("#fact");
    p.innerText = facts;
});



let url = "https://catfact.ninja/fact";

async function getFacts() {
    try{

        //---------Old trick--------
        // let res= await fetch(url);
        // let data = await res.json();

        //--------new axios trick-------
        let res = await axios.get(url);
        return res.data.fact;
    }
    catch(err){
        return "No fact found";
    }

}

