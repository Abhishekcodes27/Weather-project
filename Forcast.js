          
  const apikey ="24b2f676693fadac01cd27ece3bd1337";
  const apiURL ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

  const searchbox = document.querySelector(".search input");
  const searchbtn = document.querySelector(".search-icon"); 
  const temperatureE1 = document.querySelector(".temp");
  const citynameE1 = document.querySelector(".city");
  const humidityE1 = document.querySelector(".Humidity");
  const windE1 = document.querySelector(".Wind-speed");
  const weathericon = document.querySelector(".weather-icon img");

  async function checkWeather(city) {
    try {
    const response = await fetch(apiURL + encodeURIComponent(city) + `&appid=${apikey}`);

    if(!response.ok){
      console.log("city not found and API request failed");
      return;
    }
    const data = await response.json();
    console.log(data);

    temperatureE1.innerHTML = Math.round(temperature) + "°C";
    windE1.innerHTML = windSpeed.toFixed(1) + "km/h";
    citynameE1.innerHTML = data.name;
    humidityE1.innerHTML = humidity + "%";


    const temperature = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed * 3.6;
    const condition = data.weather[0].main;

    const iconMap = {
  Clouds: "Images/weather-cloudy-static.png",
  Drizzle: "Images/weather-drizzle-static.png",
  Mist: "Images/weather-mist-static.png",
  Rain: "Images/weather-rainy-static.png",
  Clear: "Images/weather-sunny-static.png",
  Thunderstorm: "Images/weather-thunderstorm-static.png",
  Snow: "Images/weather-snow-static.png",
  Haze: "Images/weather-haze-static.png",
     };


  /* console.log("city:", data.name);
    console.log("temperature:", temperature, "°C");
    console.log("humidity:", humidity, "%");
    console.log("windSpeed:", windSpeed.toFixed(1), "km/h");  */


   /*  if(condition === "Clouds"){
      weathericon.src = "Images/weather-cloudy-static.png";
    }
    else if(condition === "Drizzle"){
      weathericon.src = "Images/weather-drizzle-static.png";
    }
    else if(condition === "Mist"){
      weathericon.src = "Images/weather-mist-static.png";
    }
    else if(condition === "Rain"){
      weathericon.src = "Images/weather-rainy-static.png";
    }
    else if(condition === "Clear"){
      weathericon.src = "Images/weather-sunny-static.png";
    }
    else if(condition === "Thunderstorm"){
      weathericon.src = "Images/weather-thunderstorm-static.png";
    }
    else if(condition === "Snow"){
      weathericon.src = "Images/weather-snow-static.png";
    }
    else if(condition === "Haze"){
      weathericon.src = "Images/weather-haze-static.png";
    }
    else{
      console.log("weather condition:", condition);
    }       */
    
    
    weathericon.src = iconMap[condition] || "Images/weather-cloudy-static.png";

    
    }  catch (error) {
    console.log("Error fetching weather:", error);
        alert("Something went wrong. Check your internet connection.");
    }   
  }

   searchbtn.addEventListener("click", () => {

        const city = searchbox.value.trim();
          
        if(city !== ""){
          checkWeather(city);
        }   
   });

   searchbox.addEventListener("keydown", (e) => {

    if(e.key === "Enter"){
      const city = searchbox.value.trim();

      if(city !== ""){
        checkWeather(city);
      }
    }
   });
