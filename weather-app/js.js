const url="https://api.openweathermap.org/data/2.5/weather?units=matric&q=";
const apiKey="16c3f1ab4acd4cf2fcfba58d469e0fea";

async function checkWeather(city){
    const response=await fetch(url+ city+`&appid=${apiKey}`)
    let data=await response.json();
    console.log(data);

    

 document.querySelector(".City").innerHTML=data.name;
document.querySelector(".temp").innerHTML=data.main.temp + "c";
document.querySelector(".wind").innerHTML=data.wind.speed +"km/h";
document.querySelector(".humidity").innerHTML=data.main.humidity+"%";   
    
}

btn=document.querySelector("#getWeatherBtn");
input=document.querySelector("#cityInput");

btn.addEventListener("click",()=>{

checkWeather(input.value);
})


//add data according to the elements

//city
