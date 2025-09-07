import React, { useContext } from "react";
import SearchEngine from "./SearchEngine";
import WeatherData from "./WeatherData";
import { AppContext } from "../context/Context";

export default function WeatherApp(){
    const {weatherData, selectedCity} = useContext(AppContext)
    return(
        <div className="min-h-1/5 h-[60%] md:h-[80%] w-[90%] max-w-[600px] backdrop-blur-md bg-white/40 border-2 shadow-2xl border-black/20 rounded-md p-2.5 md:p-5 ">
            <SearchEngine />

            <div className="w-full flex justify-center">
                {weatherData && selectedCity ? <WeatherData/> : null}
            </div>
        </div>
    )
}