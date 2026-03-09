const apiKey = "2f7c35f690f9fb8993ea2674fc590f63";

function getWeather(){

const city = document.getElementById("city");

if(city.value === ""){
alert("Please select a city");
return;
}

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city.value}&appid=${apiKey}&units=metric`)

.then(res => res.json())

.then(data => {

console.log("Full Data:", data);

const temp = data.main.temp;

document.getElementById("result").innerHTML =
`${city.value} Temperature : ${temp} °C`;

})



}