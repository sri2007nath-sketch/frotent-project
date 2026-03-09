const apiKey = "YOUR_API_KEY";

class WeatherApp{

constructor(){
this.cityInput = document.getElementById("cityInput");
this.searchBtn = document.getElementById("searchBtn");
this.weatherDiv = document.getElementById("weather");
this.forecastDiv = document.getElementById("forecast");
this.recentSearchList = document.getElementById("recentSearchList");

this.recentSearches = [];

this.searchBtn.addEventListener("click", ()=> {
this.getWeather(this.cityInput.value);
});

document.getElementById("clearHistory")
.addEventListener("click", ()=> this.clearHistory());

this.init();
}

async getWeather(city){

if(!city) return;

try{

const current = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
);

const weatherData = await current.json();

this.weatherDiv.innerHTML = `
<h2>${weatherData.name}</h2>
<p>Temperature: ${weatherData.main.temp} °C</p>
<p>${weatherData.weather[0].description}</p>
`;

this.getForecast(city);

this.saveRecentSearch(city);

}catch(error){

this.weatherDiv.innerHTML="City not found";

}

}

async getForecast(city){

const res = await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
);

const data = await res.json();

this.forecastDiv.innerHTML="";

const daily = data.list.filter(item =>
item.dt_txt.includes("12:00:00")
);

daily.slice(0,5).forEach(day => {

const card = document.createElement("div");
card.className="forecast-card";

card.innerHTML=`
<p>${day.dt_txt.split(" ")[0]}</p>
<p>${day.main.temp} °C</p>
<p>${day.weather[0].main}</p>
`;

this.forecastDiv.appendChild(card);

});

}

loadRecentSearches(){

const stored = localStorage.getItem("recentSearches");

this.recentSearches = stored ? JSON.parse(stored) : [];

this.displayRecentSearches();

}

saveRecentSearch(city){

city = city.charAt(0).toUpperCase()+city.slice(1).toLowerCase();

this.recentSearches =
this.recentSearches.filter(c => c !== city);

this.recentSearches.unshift(city);

if(this.recentSearches.length>5){
this.recentSearches.pop();
}

localStorage.setItem(
"recentSearches",
JSON.stringify(this.recentSearches)
);

localStorage.setItem("lastCity",city);

this.displayRecentSearches();

}

displayRecentSearches(){

this.recentSearchList.innerHTML="";

this.recentSearches.forEach(city=>{

const btn = document.createElement("button");

btn.textContent = city;

btn.addEventListener("click", ()=>{
this.getWeather(city);
});

this.recentSearchList.appendChild(btn);

});

}

loadLastCity(){

const lastCity = localStorage.getItem("lastCity");

if(lastCity){
this.getWeather(lastCity);
}

}

clearHistory(){

localStorage.removeItem("recentSearches");

this.recentSearches=[];

this.displayRecentSearches();

}

init(){

this.loadRecentSearches();

this.loadLastCity();

}

}

new WeatherApp();