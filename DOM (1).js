// h1=document.querySelector("h1");

// function changeColor( color,delay){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             h1.style.color= color;
//             resolve("color changed!");
//         },delay);
//     });
// };

// // -----using async and await ------
// async function Color(){
//     await changeColor("red", 1000);
//     await changeColor("green", 1000);
//     await changeColor("blue", 1000);
//     changeColor("pink", 1000);
// };

// Color();

//--- using then() & catch() ------

// changeColor("red", 1000)
//     .then(()=>{
//         console.log("red was completed");
//         return changeColor("green", 1000);
//     })
//     .then(()=>{
//         console.log("green color was completed");
//         return changeColor("blue", 1000);
//     })
//     .then(()=>{
//         console.log("blue color was completed");
//         return changeColor("pink", 1000);
//     })
//     .then(()=>{
//         console.log("pink color was completed");
//     });