//add all form data in array
const user=[];

let mainBtnDiv=document.querySelector(".employeeDetails");

//all selected elements
// Button to open the form
let mainBtn=document.querySelector("#main-btn")


// Form container
let form=document.querySelector(".form-container")

// The form itself
const empForm = document.querySelector("#employeeForm");

// Input fields
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const deptSelect = document.querySelector("#dept");

// Buttons inside the form
const submitBtn = document.querySelector(".submit-btn");
let closeBtn=document.querySelector(".close-btn");


//main logic

 //data enter into the array logic
  function saveUsersToLocalStorage(obj){
    //check if prevoius data present into the localstorage
    
    if(localStorage.getItem("user")===null)
    {
      let olduser=[];
      olduser.push(obj);
      localStorage.setItem("user",JSON.stringify(olduser));
    }
    else{
      let olduser=localStorage.getItem("user")
      olduser=JSON.parse(olduser);
      olduser.push(obj);
      localStorage.setItem("user",JSON.stringify(olduser));
    }
    
  }

mainBtn.addEventListener("click",function(){
    form.style.display="initial";
    mainBtnDiv.style.display="none";
     }) 

  closeBtn.addEventListener("click",function(){
     form.style.display="none";
      mainBtnDiv.style.display="initial";
       }) 
  form.addEventListener("submit",function(data){
   data.preventDefault();

   const nameRegex = /^[a-zA-Z\s]{2,}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^[0-9]{10}$/;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const dept = deptSelect.value;

    // Name validation
    if (!nameRegex.test(name)) {
      alert("Please enter a valid name (letters only, at least 2 characters).");
      return;
    }

    // Email validation
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Phone validation
    if (!phoneRegex.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    // Department validation
    if (dept === "") {
      alert("Please select a department.");
      return;
    }

    // If all valid
    alert("Employee details submitted successfully!");
    empForm.reset();
    form.style.display = "none";
    mainBtnDiv.style.display = "flex";

     saveUsersToLocalStorage({
    name,
    email,
    phone,
    dept,
  });

  });

 

 
    

   




  