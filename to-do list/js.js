let input=document.querySelector(".todo-input");
let btn=document.querySelector(".add-btn")
let todo=document.querySelector(".todo-item")
let todoList=document.querySelector(".todo-list");



btn.addEventListener("click",function(){
    
    if(input.value === "")
    {
        alert("have to write someting to add");
    }else{
        let li=  document.createElement("li")
        li.innerText=input.value;
        todoList.appendChild(li);
        //add cross sysmbol
        let span=document.createElement("span")
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
     input.value="";
     saveTodo();
    })
    
    //logic for delete the todos cross sym function
   todoList.addEventListener("click",function(e){
    console.log(e);
    
    if(e.target.tagName==="Li")
    {
        e.target.classList.toggle("checked");
        saveTodo();
    }else if(e.target.tagName==="SPAN")
    {
        e.target.parentElement.remove();
        saveTodo();
    }
   },false)

   //save all privious todos
    function saveTodo()
   {
    localStorage.setItem("data",todoList.innerHTML);
  
   }
   function showData(){
    todoList.innerHTML=localStorage.getItem("data");
   }
   showData();