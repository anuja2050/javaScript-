localStorage.setItem("name","anuja");
localStorage.setItem("details",JSON.stringify(["anuja","ram","vyavahare"]))
let details=JSON.parse(localStorage.getItem("details"));
console.log(details);
