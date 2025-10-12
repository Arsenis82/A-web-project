"use strict"
const butt = document.querySelector(".butt");
const form = document.querySelector(".form");
const eye1 = document.querySelectorAll(".eye")[0];
const password = document.querySelector("#Password");
const password2 = document.querySelector("#Password2");
const eye2 = document.querySelectorAll(".eye")[1];
eye1.addEventListener("click",()=>{
    if(password.type=="password"){
        password.type = "text";
    }
    else{
        password.type = "password";
    }
});
eye2.addEventListener("click",()=>{
    if(password2.type=="password"){
        password2.type = "text";
    }
    else{
        password2.type = "password";
    }
});
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name = document.querySelector("#name").value;
    const surname = document.querySelector("#SurName").value;
    const pass = document.querySelector("#Password").value;
    const pass2 = document.querySelector("#Password2").value;
    const email = document.querySelector("#Email").value;
    if(pass!==pass2){
        alert("Η επιβεβαίωση κωδικού πρέπει να έχει ίδια τιμή με τον κωδικό!");
    }
    else{
        form.innerHTML = `<p>Επιτυχής Εγγραφή!Καλοσόρισες ${name} ${surname}</p> <a href = 'MainPage.html' class='navs' id='back'>Back</a>`;
        localStorage.setItem("name",name);
        localStorage.setItem("surname",surname);
        localStorage.setItem("email",email);
        localStorage.setItem("password",pass);
    }
});