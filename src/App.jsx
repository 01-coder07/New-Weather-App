import React , { useState , useEffect, use} from 'react'
import "./App.css"
function App() {

  const [city , setCity] =  useState("")
  const [weather , setWeather] = useState(null)
  const [btnclick , setBtnClick] = useState(0);


   useEffect(()=>{
     fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=511357dd0ffa1ead77030f7dfc0d7d6f&units=metric`)
     .then(res => res.json())
     .then((data) =>{
       setWeather(data)
     })
    },[btnclick])

   function handleWeatherData(){
   setBtnClick(btnclick+1)
   }

  return (
    <div className='content'>
      <h1>Weather App</h1>
      <div className='input-container'>
        <input className='input' onChange = {(e)=>{setCity(e.target.value)}} type="text" placeholder='Enter City'/>
        <button className='btn' onClick = {handleWeatherData}>Report</button>
      </div>
      {weather && weather.main && (
      <div className='weather-data'>
        <h1 className='city'> City: {weather.name}</h1>
        <p className='temp'>Temperature: {weather.main.temp}</p>
        <p className='feels'>Feels like: {weather.main.feels_like}</p>
        <p className='description'>Weather Description: {weather.weather[0].description}</p>
        <p className='speed'>Wind Speed: {weather.wind.speed}</p>
      </div>
      )}

    </div>
  )
}

export default App