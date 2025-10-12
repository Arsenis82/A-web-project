"use strict"
const connect = document.querySelectorAll(".link")[0];
const signin = document.querySelectorAll(".link")[1];
const but = document.querySelector("#signOut");
const body =document.querySelector("body");
const link = document.querySelector(".nav2");
if(!(localStorage.getItem("name")==null)){
    link.innerHTML = `<h3 class='welcomeText'>Καλοσόρισες ${localStorage.getItem("name")} ${localStorage.getItem("surname")}!</h3> `;
    but.style.display ="block";
    }
    but.addEventListener("click",()=>{
    if(confirm("Are you sure you want to sign out?")){
        console.log("continue");    
    }
    else{
        return ;
    }

    but.style.backgroundColor = "#e0e7ff";
    but.style.color = "gray";
                
    localStorage.clear();
    setTimeout(()=>{
        link.innerHTML = `<p>Συνδέσου στον λογαριασμό σου,δεν έχεις λογαριασμό? κάνε εγγραφή!</p>
        <a href="Connection.html" class="link">ΣΥΝΔΕΣΗ</a>
        <a href="SignIn.html" class="link">ΕΓΓΡΑΦΗ</a>`;
        but.style.display = "none";
        but.style.backgroundColor = "#1E5D8A";
        but.style.color = "#e0e7ff";
        },1380);

        });
