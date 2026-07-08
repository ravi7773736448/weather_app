import React, { useContext } from 'react'
import Collection from './Collection'
import Weatherforcast from './Weatherforcast'
import weatherContext from '../context/WeatherContext'

const Weathercard = () => {
  const { data,currentcity } = useContext(weatherContext)

  

  if (!data) {




    

    return (
      <div className="flex h-[70vh] items-center justify-center rounded-3xl bg-white shadow-lg">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-700">
          🌤 Weather Dashboard
        </h2>

        <p className="mt-3 text-slate-500">
          Search for a city or click the location icon in the navbar.
        </p>
      </div>
    </div>  
    )
  }

  const weatherData = data
  const weather = weatherData.weather?.[0] ?? {}
  const temp = weatherData.main?.temp ?? 0
  const feeltemp = weatherData.main?.feels_like ?? 0
  const humidity = weatherData.main?.humidity ?? 0
  const windspeed = weatherData.wind?.speed ?? 0
  const sunrise = weatherData.sys?.sunrise ?? 0
  const sunset = weatherData.sys?.sunset ?? 0

  const date = new Date()

  const formattedDate = date.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div className="w-full px-1 py-4 sm:px-2 lg:px-0 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-12 lg:col-span-5 w-full h-full">
          <div className="h-full rounded-[32px] overflow-hidden bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-700 p-6 shadow-[0_20px_60px_-25px_rgba(37,99,235,0.55)] text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-7 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">{data.name}</h2>
                <p className="mt-1 text-sm sm:text-base text-blue-100">{data.sys.country}</p>
                <p className="mt-1 text-xs sm:text-sm text-blue-200">{formattedDate}</p>
              </div>

              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather?.[0]?.icon}@4x.png`}
                alt=""
                className="h-20 w-20 sm:h-24 sm:w-24"
              />
            </div>

            <div className="mt-6">
              <h1 className="text-5xl font-bold sm:text-6xl lg:text-7xl">{Math.round(temp)}°</h1>
              <p className="mt-3 text-lg capitalize">{weather.main}</p>
              <p className="mt-2 text-sm text-blue-100">Feels like {Math.round(feeltemp)}°C</p>
            </div>

            <div className="my-6 border-t border-white/20"></div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-blue-200">Today</p>
                <p className="mt-1 font-medium">Enjoy your day 🌤️</p>
              </div>

              <div className="text-right">
                <p className="text-xs text-blue-200">Weather</p>
                <h3 className="font-semibold capitalize">{weather.main}</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-12 lg:col-span-7 w-full h-full">
          <Collection
            data={{
              humidity,
              windspeed,
              sunrise,
              sunset,
            }}
          />
        </div>
      </div>

      <div className="w-full">
        <Weatherforcast />
      </div>
    </div>
  )
}

export default Weathercard