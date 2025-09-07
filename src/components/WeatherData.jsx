import { useContext } from "react"
import { AppContext } from "../context/Context"

export default function WeatherData(){
    const {weatherData, selectedCity, toDate, getWeatherCodeInfo} = useContext(AppContext)
    const {desc, icon} = getWeatherCodeInfo(weatherData.weather_code)
    return(
        <div className="mt-8 w-full flex justify-center items-center gap-8 flex-col">
            <div className="flex items-center flex-col gap-3">
                <h1 className="text-xl md:text-3xl font-bold">{selectedCity.name}, {selectedCity.admin1}</h1>
                <p className="md:text-l">{toDate()}</p>
            </div>

            <div className="flex flex-col items-center justify-center">
               <div className="flex items-center justify-center">
                <sup><span className="text-8xl text-shadow-black/30 text-shadow-lg">{icon}</span></sup>
                <h1 className="text-6xl font-extrabold">
                    {Math.floor( weatherData.temperature_2m)}<sup className="text-3xl">°C</sup>
                </h1>
               </div>

                <h1>{desc}</h1>
            </div>

            <div className="flex items-center justify-center gap-12 md:gap-20">
                <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl">💨</span>
                    <div className="flex flex-col gap-0">
                        <h3 className="font-semibold text-xl">{weatherData.wind_speed_10m} km/h</h3>
                        <p>Wind Speed</p>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl">🌧️</span>
                    <div className="flex flex-col">
                        <h3 className="font-semibold text-xl">{weatherData.relative_humidity_2m} %</h3>
                        <p>Humidity</p>
                    </div>
                </div>
            </div>
        </div>
    )
}