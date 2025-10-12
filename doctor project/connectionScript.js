"use strict"
const butt = document.querySelector(".butt");
const form = document.querySelector(".form");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const email1 = document.querySelector("#email").value;
    const pass1 = document.querySelector("#Password").value;
    if(localStorage.getItem("email")==email1&&localStorage.getItem("password")==pass1){
        form.innerHTML = "<p>Επιτυχής σύνδεση!</p> <a href = 'MainPage.html' class='navs' id ='back'>Back</a>";
    }
    else if(localStorage.getItem("email")===email){
        alert("Wrong password!");
    }
    else{
        alert("Wrong data!");
    }
});