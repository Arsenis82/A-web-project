"use strict"
let tel = document.querySelector("#tel");
let email = document.querySelector("#mail");
tel.addEventListener("mouseenter",()=>{
    tel.style.width = "300px";
    tel.insertAdjacentText("afterbegin","          :6955254085");
});
tel.addEventListener("mouseleave",()=>{
    tel.style.width = "111.406px";
    tel.textContent = "";
});
email.addEventListener("mouseenter",()=>{
    email.style.width = "300px";
    email.insertAdjacentText("afterbegin","          :arsenis2008@gmail.com");
});
email.addEventListener("mouseleave",()=>{
    email.style.width = "111.406px";
    email.textContent = "";
});