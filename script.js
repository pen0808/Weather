let cityInput = document.getElementById('city');
let button = document.getElementById('button');

button.addEventListener('click', getweather);

function getweather(){
  console.log('trigger')
  let city = cityInput.value;
  let apikey = '4e058a708201cdcd7ad7d00e720a7a1d';
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`

  fetch(url).then(function(response){
    return response.json();
  }).then(function(data){
    let temperature = (data.main.temp - 273.15).toFixed(2);
      let city = data.name;
      
      let icon = data.weather[0];
      console.log(icon);
      let humidity = data.main.humidity;
      let pressure = data.main.pressure;
      let windSpeed = data.wind.speed;
      let windDeg = data.wind.deg;


    setInterval(function(){
      console.log(temperature);
    },40000)


    //create html
    const html = `
    <h3 class="city">${city}</h3>
    <div class="weatherDetails">
      <div class="temperature right">
        <div class="icon">
          <img src='https://openweathermap.org/img/wn/${icon.icon}@4x.png'>
        </div>
        <div class="temp">${temperature}°C
          <!--Hold Alt and press 0176-->
        </div>
      </div>
      <div class="details left">
        <div class="wind same">
          <div>Humidity</div>
          <div>${humidity}</div>
        </div>
        <div class="windguest same">
          <div>Pressure</div>
          <div>${pressure}</div>
        </div>
        <div class="air same">
          <div>Wind Speed</div>
          <div>${windSpeed}</div>
        </div>
        <div class="air same">
          <div>Wind Degree</div>
          <div>${windDeg}</div>
        </div>
      </div>
    </div>
    `
    document.getElementById('bottomContainer').innerHTML = html;
  })
}