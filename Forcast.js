          
  const apikey ="24b2f676693fadac01cd27ece3bd1337";
  const apiURL ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const searchbox = document.querySelector(".search input");
  const searchbtn = document.querySelector(".search-icon"); 
  const temperatureE1 = document.querySelector(".temp");
  const citynameE1 = document.querySelector(".city");
  const humidityE1 = document.querySelector(".Humidity");
  const windE1 = document.querySelector(".Wind-speed");
  const weathericon = document.querySelector(".weather-icon img");
  const errorEl = document.querySelector(".error");

const iconMap = {
  Clouds: "Images/weather-cloudy-static.png",
  Drizzle: "Images/weather-drizzle-static.png",
  Mist: "Images/weather-mist-static.png",
  Fog: "Images/weather-mist-static.png",
  Smoke: "Images/weather-haze-static.png",
  Dust: "Images/weather-haze-static.png",
  Rain: "Images/weather-rainy-static.png",
  Clear: "Images/weather-sunny-static.png",
  Thunderstorm: "Images/weather-thunderstorm-static.png",
  Snow: "Images/weather-snow-static.png",
  Haze: "Images/weather-haze-static.png",
};

  function showError(message) {
  errorEl.textContent = message;
  errorEl.style.display = "block";
  }

  function hideError() {
  errorEl.style.display = "none";
  }

  async function checkWeather(city) {
    try {
    const response = await fetch(apiURL + encodeURIComponent(city) + `&appid=${apikey}`);

        if (response.status === 404) {
      showError("City not found. Please check the spelling.");
      return;
    }

    if (!response.ok) {
      showError("Could not get weather (error " + response.status + ").");
      return;
    }

    hideError();

    const data = await response.json();   // read the body only once
    console.log(data); 
                 
    const temperature = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed * 3.6;
    const condition = data.weather[0].main;  

    temperatureE1.innerHTML = Math.round(temperature) + "°C";
    windE1.innerHTML = windSpeed.toFixed(1) + "km/h";
    citynameE1.innerHTML = data.name;
    humidityE1.innerHTML = humidity + "%";



    weathericon.src = iconMap[condition] || "Images/weather-cloudy-static.png";

    
    }  catch (error) {
    console.log("Error fetching weather:", error);
     ShowError("Something went wrong. Check your internet connection.");
    }   
  }

   function handleSearch(){

        const city = searchbox.value.trim();
          
        if(city !== ""){
          checkWeather(city);
        }   
   }
             
   searchbtn.addEventListener("click", handleSearch);

   searchbox.addEventListener("keydown", (e) => {

    if(e.key === "Enter"){
      handleSearch();
    }
   });
