// setTimeout(()=>{
//     alert("settimeout demo")
// },5000);

// setInterval(()=>{
//     alert("setInterval demo")
// },5000);

//print 10 to 0 using setInterval()
// let count=10
// let time=setInterval(()=>{
// if(count>0)
// {
//      console.log(count);
//     count--;
   
    
// }
// else{
//     clearInterval(time)
// }
// },1000);

//perform loading progress

let count = 0;
let progress = document.querySelector(".progress-bar");
let percent = document.querySelector("#persentText");
let container = document.querySelector(".progress-container");

// Show the container only once when progress starts
container.classList.remove("hidden");

let interval = setInterval(() => {
  if (count < 100) {
    count++;
    progress.style.width = `${count}%`;
    percent.textContent = `${count}%`;
  } else {
    clearInterval(interval); // Stop the loop when complete
    document.querySelector("h2").textContent = "Downloaded";
  }
}, 30);
