let nam=document.querySelector("#name")
let email=document.querySelector("#email")
let pass=document.querySelector("#password")
let form =document.querySelector("form")
form.addEventListener("submit",function(data){
data.preventDefault();

const usrnamregex=/^[a-zA-Z0-9_]{3,15}$/
const emailregex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const passregex=/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/

let usrnamvali=usrnamregex.test(nam.value)
let emailvali=emailregex.test(email.value)
let passvali=passregex.test(pass.value)
// clear previoius error msg
document.querySelector("#useerr").textContent="";
document.querySelector("#emailerr").textContent="";
document.querySelector("#passerr").textContent="";


  if (!usrnamvali) {
    document.getElementById("useerr").textContent = "Username is invalid";
    document.querySelector("#useerr").style.display="initial";
  }

  if (!emailvali) {
    document.getElementById("emailerr").textContent = "Email is invalid";
     document.querySelector("#emailerr").style.display="initial";
  }

  if (!passvali) {
    document.getElementById("passerr").textContent = "Password must be at least 6 characters with a letter and a number.";
     document.querySelector("#passerr").style.display="initial";
  }

  if (usrnamvali && emailvali && passvali) {
    alert("Form submitted successfully!");
    // Optionally reset form
    form.reset();
  }

})