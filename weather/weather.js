const url = 'https://weather167.p.rapidapi.com/clima';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '988c16e54bmsh81d99ee009f0c28p1fdee2jsn74df67827d67',
		'x-rapidapi-host': 'weather167.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}



const APIKEY = "d54b108e96c80d6717d844eba8dad9a6",
	URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("city");
const searchBtn = document.getElementById("btn");

async function checkWeather(city = 'tunisia') {
	const res = await fetch(URL + city + `&appid=${APIKEY}`);
	let data = await res.json();
	document.querySelector(".city").innerHTML = data.name;
	document.querySelector(".temp").innerHTML = Math.floor(data.main.temp) + "°c";
	document.querySelector(".humidity").innerHTML = data.main.humidity + "+";
	document.querySelector(".wind").innerHTML = data.wind.speed + " Km/h";
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value)
})
searchBox.addEventListener("keyup", (e)=>{
    if (e.key == "Enter") {
        checkWeather(searchBox.value)
    }
})

checkWeather()