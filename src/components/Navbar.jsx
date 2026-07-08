import React, { useContext, useEffect, useState } from "react";
import weatherContext from "../context/WeatherContext";

const Navbar = () => {




  const { fetchWeatherByLocation, fetchWeatherByCity,currentcity,setCurrentcity} = useContext(weatherContext);





  useEffect(() => {

    if (!currentcity?.trim()) return;

    const timer = setTimeout(() => {
      fetchWeatherByCity(currentcity)
    }, 500)


    return () => clearTimeout(timer)

  }, [currentcity])




  const getcurrentLocation = () => {

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.")
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;

      fetchWeatherByLocation(latitude, longitude)

    }, (error) => {

      console.error(error)
      switch (error.code) {
        case error.PERMISSION_DENIED:
          alert("Location permission denied.");
          break;

        case error.POSITION_UNAVAILABLE:
          alert("Location unavailable.");
          break;

        case error.TIMEOUT:
          alert("Location request timed out.");
          break;

        default:
          alert("Unable to get your location.");
      }
    })
  }

  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">

          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img
              className="h-12 sm:h-14 md:h-16 lg:h-20"
              src="/weather-512x512.png"
              alt="logo"
            />

            <h1 className="text-sm sm:text-base md:text-lg font-bold leading-tight">
              Weather <br/>
              Dashboard
            </h1>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 w-full">

            {/* Search Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500"
            >
              <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z" />
            </svg>

            <input


              value={currentcity}
              onChange={(e) => {
                setCurrentcity(e.target.value)

              }}
              type="text"
              placeholder="Search for a city..."
              className="w-full h-11 sm:h-12 border-2 rounded-lg pl-10 pr-10 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Location Icon */}
            <svg
              onClick={getcurrentLocation}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 cursor-pointer"
            >
              <path d="M12 23.7279L5.63604 17.364C2.12132 13.8492 2.12132 8.15076 5.63604 4.63604C9.15076 1.12132 14.8492 1.12132 18.364 4.63604C21.8787 8.15076 21.8787 13.8492 18.364 17.364L12 23.7279ZM16.9497 15.9497C19.6834 13.2161 19.6834 8.78392 16.9497 6.05025C14.2161 3.31658 9.78392 3.31658 7.05025 6.05025C4.31658 8.78392 4.31658 13.2161 7.05025 15.9497L12 20.8995L16.9497 15.9497ZM12 13C10.8954 13 10 12.1046 10 11C10 9.89543 10.8954 9 12 9C13.1046 9 14 9.89543 14 11C14 12.1046 13.1046 13 12 13Z" />
            </svg>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;