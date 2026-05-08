import "@fortawesome/fontawesome-free/css/all.min.css";

// const boxesEl = document.getElementsByClassName("color-random");
// const colorInfoEl = document.getElementsByClassName("colorInfo");
const btnGenerateEl = document.getElementById("generate-btn");
const boxesEl = document.querySelectorAll(".color");

// console.log(boxesEl);
// console.log(btnGenerateEl);
btnGenerateEl.addEventListener("click",()=>{
    boxesEl.forEach((element) => {
       const colorEl = element.querySelector(".color");
       const hexEl = element.querySelector(".colorInfo");

     console.log(colorEl);
     console.log(hexEl);


    });


})

