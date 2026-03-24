import React , { useState , useEffect} from 'react'
import "./index.css"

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
    <div className='bg-gray-400 flex items-center flex-col rounded-[20px] p-8 w-87.5'>
      <h1 className='font-bold text-2xl'>Weather App</h1>
      <div className='flex items-center gap-3 my-6 w-full'>
        <input className='text-[rgb(2,2,32)] rounded-[5px] px-3 py-2 w-full' onChange = {(e)=>{setCity(e.target.value)}} type="text" placeholder='Enter City'/>
        <button className='rounded-[10px] bg-blue-400 text-white cursor-pointer px-4 py-2' onClick = {handleWeatherData}>Report</button>
      </div>
      {weather && weather.main && (
      <div className='weather-data mt-4 w-full bg-white/20 backdrop-blur-md rounded-xl p-4 text-white shadow-lg'>
        <h1 className='text-xl font-semibold text-center mb-3'> City: {weather.name}</h1>
       <div className='flex justify-between items-center mb-2'>
          <span className='text-sm opacity-80'>🌡 Temperature</span>
          <span className='font-medium'>{weather.main.temp}°C</span>
       </div>
         <div className='flex justify-between items-center mb-2'>
        <span className='text-sm opacity-80'>🤔 Feels Like</span>
        <span className='font-medium'>{weather.main.feels_like}°C</span>
       </div>
       <div className='flex justify-between items-center mb-2'>
       <span className='text-sm opacity-80'>☁ Condition</span>
       <span className='capitalize font-medium'>
       {weather.weather[0].description}
      </span>
      </div>
        <div className='flex justify-between items-center'>
       <span className='text-sm opacity-80'>💨 Wind</span>
       <span className='font-medium'>{weather.wind.speed} m/s</span>
       </div>
      </div>
      )}

    </div>
  )
}

export default App