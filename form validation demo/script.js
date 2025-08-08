let nam=document.querySelector("#name")
let form=document.querySelector("form")

form.addEventListener("submit",function(data){
   data.preventDefault();
   if( nam.value.length<=2)
   {
      document.querySelector("#hide").style.display="initial";
   }
   else
   {
      document.querySelector("#hide").style.display="none";
   }
})