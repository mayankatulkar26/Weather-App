import "./Weather.css"
import { useEffect, useState } from "react";
const api = "0032fcfdf2294745b08182908252308";

export default function Weather (){
    const [city,setCity]=useState("");
    const [weather,setWeather]= useState([]);

const getdata =()=> {   
       return fetch(`http://api.weatherapi.com/v1/current.json?key=${api} &q=${city}&aqi=no`)
            .then(response => response.json())
}

const fetchandGetData = async()=>{
    try {
        const data = await getdata();
        console.log(data);
        setWeather(data)
        
    } catch (error) {
        console.log(error);
        
    }
}

useEffect(() => {
  if (city) {
    fetchandGetData();
  }
}, [city]);  


const handleCity=(e)=>{
const loc = e.target.value;
console.log(loc);
setCity(loc);
}

// {
//     "location": {
//         "name": "Bhopal",
//         "region": "Madhya Pradesh",
//         "country": "India",
//         "lat": 23.2667,
//         "lon": 77.4,
//         "tz_id": "Asia/Kolkata",
//         "localtime_epoch": 1756055894,
//         "localtime": "2025-08-24 22:48"
//     },
//     "current": {
//         "last_updated_epoch": 1756055700,
//         "last_updated": "2025-08-24 22:45",
//         "temp_c": 23.1,
//         "temp_f": 73.6,
//         "is_day": 0,
//         "condition": {
//             "text": "Light rain",
//             "icon": "//cdn.weatherapi.com/weather/64x64/night/296.png",
//             "code": 1183
//         },
//         "wind_mph": 12.5,
//         "wind_kph": 20.2,
//         "wind_degree": 246,
//         "wind_dir": "WSW",
//         "pressure_mb": 1006,
//         "pressure_in": 29.71,
//         "precip_mm": 0,
//         "precip_in": 0,
//         "humidity": 94,
//         "cloud": 75,
//         "feelslike_c": 25.5,
//         "feelslike_f": 77.8,
//         "windchill_c": 23.4,
//         "windchill_f": 74.1,
//         "heatindex_c": 25.8,
//         "heatindex_f": 78.4,
//         "dewpoint_c": 22.4,
//         "dewpoint_f": 72.2,
//         "vis_km": 4,
//         "vis_miles": 2,
//         "uv": 0,
//         "gust_mph": 18.9,
//         "gust_kph": 30.5,
//         "short_rad": 0,
//         "diff_rad": 0,
//         "dni": 0,
//         "gti": 0
//     }
// }

return (
  <div>
    <h1>Today's Weather</h1>
    <input type="text" placeholder="Search For Your city"  onChange={handleCity}/>
    
    {weather && weather.location ? (
      <div className="nnn">
        <h2>City Name: {weather.location.name}</h2>
        <h3>Date & Time : {weather.location.localtime}</h3>
        <p>Wind: {weather.current.wind_kph} kph</p>
        <p>Humidity: {weather.current.humidity}%</p>

        <img
          src={weather.current.condition.icon}
          alt={weather.current.condition.text}
        />
        <div>
          <h1>{weather.current.temp_c}°C</h1>
          <p>{weather.current.condition.text}</p>
        </div>
      </div>
    ) : (
      <p>Loading...</p>
    )}
  </div>
);

}