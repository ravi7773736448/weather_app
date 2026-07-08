import React, { useContext } from "react";
import weatherContext from "../context/WeatherContext";

const WeatherForecast = () => {
  const { forecast } = useContext(weatherContext);

 

  // Skeleton Loader
  if (!forecast || forecast.length === 0) {
    return (
      <div className="mt-8 w-full rounded-[32px] border border-slate-200/80 bg-white/80 p-4 shadow-sm sm:p-6">
        <div className="mb-6">
          <div className="h-8 w-56 animate-pulse rounded bg-slate-200"></div>
          <div className="mt-3 h-4 w-72 animate-pulse rounded bg-slate-200"></div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[24px] bg-slate-100 p-5 shadow animate-pulse"
            >
              <div className="h-5 w-24 rounded bg-slate-300"></div>
              <div className="mt-2 h-4 w-16 rounded bg-slate-300"></div>

              <div className="mx-auto mt-6 h-20 w-20 rounded-full bg-slate-300"></div>

              <div className="mx-auto mt-6 h-10 w-20 rounded bg-slate-300"></div>

              <div className="mx-auto mt-3 h-4 w-28 rounded bg-slate-300"></div>

              <div className="mt-6 flex justify-between">
                <div className="h-4 w-16 rounded bg-slate-300"></div>
                <div className="h-4 w-16 rounded bg-slate-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 w-full rounded-[32px] border border-slate-200/80 bg-white/80 p-4 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            5 Days Forecast
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Weather prediction for the next few days
          </p>
        </div>

        <p className="text-sm text-slate-500">
          Updated regularly
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {forecast.map((item) => (
          <div
            key={item.dt}
            className="group relative overflow-hidden rounded-[24px] bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 p-5 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute -left-8 bottom-0 h-24 w-24 rounded-full bg-white/10 blur-xl"></div>

            <p className="text-lg font-semibold">
              {new Date(item.dt_txt).toLocaleDateString("en-IN", {
                weekday: "long",
              })}
            </p>

            <p className="text-sm text-blue-100">
              {new Date(item.dt_txt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </p>

            <div className="my-4 flex justify-center">
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@4x.png`}
                alt={item.weather[0].description}
                className="h-20 w-20 duration-300 group-hover:scale-110"
              />
            </div>

            <h1 className="text-center text-4xl font-bold sm:text-5xl">
              {Math.round(item.main.temp)}°
            </h1>

            <p className="mt-2 text-center capitalize text-blue-100">
              {item.weather[0].description}
            </p>

            <div className="mt-6 flex justify-between border-t border-white/20 pt-4">
              <div>
                <p className="text-xs text-blue-200">Wind</p>
                <p className="font-semibold">
                  💨 {item.wind.speed} km/h
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-blue-200">Humidity</p>
                <p className="font-semibold">
                  💧 {item.main.humidity}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecast;