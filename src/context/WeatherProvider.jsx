import { useState, useEffect } from "react"
import weatherContext from "./WeatherContext"
import axios from "axios";

const WeatherProvider = ({ children }) => {

    const API_KEY = '1829a3562f456484a4eae656127eeb94'



    const savedData = JSON.parse(localStorage.getItem("data"));

    const [currentcity, setCurrentcity] = useState(savedData?.name || "")


    const [forecast, setForecast] = useState([])


    useEffect(() => {
        if (!currentcity) return

        async function getForecast() {
            try {
                const result = await axios.get(
                    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(currentcity)}&appid=${API_KEY}&units=metric`
                )

                const sixDays = result.data.list.filter((item) => item.dt_txt.includes('12:00:00'))

                setForecast(sixDays)
            } catch (error) {
                console.log(error)
                setForecast([])
            }
        }

        getForecast()
    }, [currentcity])









    const [data, setData] = useState(() => {
        const saved = localStorage.getItem("data")
        return saved ? JSON.parse(saved) : null;
    });






    const fetchWeatherByLocation = async (lat, lon) => {

        try {

            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)



            setData(response.data)
            setCurrentcity(response.data.name)

            localStorage.setItem("data", JSON.stringify(response.data))


        } catch (error) {


            console.log(error)

        }

    }


    const fetchWeatherByCity = async (city) => {


        try {

            const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)


            setData(response.data)

            setCurrentcity(response.data.name)

            localStorage.setItem("data", JSON.stringify(response.data))

        } catch (error) {

            console.log(error)

        }



    }






    return (
        <div>

            <weatherContext.Provider value={{ data, fetchWeatherByLocation, fetchWeatherByCity, currentcity, setCurrentcity, forecast }}>

                {children}

            </weatherContext.Provider>

        </div>
    )
}

export default WeatherProvider