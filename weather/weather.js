const APIKEY = "d54b108e96c80d6717d844eba8dad9a6",
      URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const city = document.getElementById("city");
const btn = document.getElementById("btn");

async function checkWeather(city){
    const res = await fetch(URL + city + `&appid=${APIKEY}`);
    let data = await res.json();
    document.querySelector("#cityName").innerHTML = data?.name || "city";
    document.querySelector("#country").innerHTML = data.sys.country;
    console.log(data.sys.country)
    document.querySelector("#temp").innerHTML = Math.floor(data.main.temp) + "°c";
    document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
    document.querySelector("#wind").innerHTML = data.wind.speed + " Km/h";
}

btn.addEventListener("click", ()=>{
    checkWeather(city.value)
})
city.addEventListener("keyup", (e)=>{
    if (e.key == "Enter") {
        checkWeather(city.value)
    }
})

