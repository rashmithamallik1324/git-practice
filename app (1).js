// let para = document.createElement('p');

// para.innerText = "hey im your new para";

// document.querySelector("body").append(para);

// para.classList.add("red");




// let h3 = document.createElement('h3');

// h3.innerText = "hey im your new para";

// document.querySelector("body").append(h3);

// h3.classList.add("blue");




// let div = document.createElement('div');

// document.querySelector("body").append(div);
// div.style.border ="2px solid black";
// div.style.backgroundColor="pink";


// let h1= document.createElement("h1");

// h1.innerText =" i'm in a div";
// document.querySelector("div").append(h1)


// let par = document.createElement("p");
// par.innerText="ME TOO!";
// div.append(par);


// document.querySelector("body").append(div)



//---------------------------------------------------------------------
//.Q1

// let input = document.createElement("input");
// let button=document.createElement("button");

// button.innerText="click me";

// document.querySelector("body").append(input);
// document.querySelector("body").append(button);

//---------------------------------------------------------------------
//Q2.

// input.getAttribute("placeholder","username");
// button.getAttribute("id","btn");

// //---------------------------------------------------------------------
// //Q3.

// button.querySelector("#btn");
// button.classList.add("styleBtn");

// //---------------------------------------------------------------------
// //Q.4

// let h1=document.createElement("h1");
// h1.innerText= <u>"DOM Practice"</u>;
// document.querySelector("body").append(h1);

// //---------------------------------------------------------------------
// //Q5.

// let para = document.createElement("p");
// para.innerText="Apna college <b>Delta</b> practice";
// document.querySelector("body").append(para);

//---------------------------------------------------------------------



// let btn = document.querySelector("button");


// btn.addEventListener("click" , function() {
//     let h3 = document.querySelector("h3");
//     let randomColor = getRandom();
//     h3.innerText= randomColor;

//     let div= document.querySelector("div");
//     div.style.backgroundColor = randomColor;

//     console.log("color updated")
// });

// function getRandom(){
//     let red= Math.floor(Math.random()*255);
//     let green= Math.floor(Math.random()*255);
//     let blue= Math.floor(Math.random()*255);

//     let color=` rgb(${red},${green},${blue})`;
//     return color;
// }

// const character = "#";
// const count = 8;
// const rows = [];

// for (let i = 0; i < count; i = i + 1) {
//   rows.push(i);
// }

// ---------------------------------------------------------------------------------
   //---------- assignment questions --------
//---------------------------------------------------------------------------------

// let div = document.querySelector("div");
// let inp = document.querySelector("input");
// let body=document.querySelector("body");


// div.addEventListener("mouseout", (event)=>{
//     console.log(" you leaved the div")
// });
// body.addEventListener("scroll", (event)=>{
//     console.log(" your scrolling in the div")
// });
// inp.addEventListener("keypress", (event)=>{
//     console.log("you enter a key",inp.value);
// });



// let btn= document.createElement("btn");
// btn.innerText="click me";
// document.querySelector("body").append(btn);

// btn.addEventListener("click", (event)=>{
//     btn.style.backgroundColor="green";
// });



// let input= document.querySelector("#input");
// let h2=document.querySelector("h2");

// input.addEventListener("input", function(){
//     h2.innerText=input.value;
// })

//---------------------------------------------------------------------------------
//---------------------------------------------------------------------------------


let btn= document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");

btn.addEventListener("click" , function(){
    let item=document.createElement("li");
    item.innerText=inp.value;

    let delBtn=document.createElement("button");
    delBtn.innerText="delete";
    delBtn.classList.add("delete")

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value="";
});

//---------------------- Event delegation for delete button-----------------------

ul.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        Listitem.remove();
        console.log(" Task deleted")
    }
});


// let delBtns = document.querySelectorAll(".delete");
// for( delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         let par = this.parentElement;
//         par.remove();
//     })
// }