const weather = document.getElementById("tutto");
let city = "New York"
const API_KEY = "81748bcbbaf265b29503b9a74525ba7a";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data);
    weather.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
  })
  .catch(error => console.error('Errore:', error));


`
{
  "coord": {
    "lon": 12.5231,
    "lat": 42.5171
  },
  "weather": [
    {
      "id": 804,
      "main": "Clouds",
      "description": "overcast clouds",
      "icon": "04d"
    }
  ],
  "base": "stations",
  "main": {
    "temp": 15.92,
    "feels_like": 15.84,
    "temp_min": 15.5,
    "temp_max": 16.37,
    "pressure": 1002,
    "humidity": 87,
    "sea_level": 1002,
    "grnd_level": 966
  },
  "visibility": 7757,
  "wind": {
    "speed": 4.74,
    "deg": 179,
    "gust": 9.85
  },
  "clouds": {
    "all": 100
  },
  "dt": 1794985779,
  "sys": {
    "type": 2,
    "id": 2106779,
    "country": "IT",
    "sunrise": 1794981877,
    "sunset": 1795016744
  },
  "timezone": 3600,
  "id": 6539972,
  "name": "Narni",
  "cod": 200
}
  `
  