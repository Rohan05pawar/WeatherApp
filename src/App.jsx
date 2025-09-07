import React from "react";
import Context from "./context/Context";
import WeatherApp from "./components/WeatherApp";

export default function App(){
  return(
    <div className=" h-screen w-screen flex items-center justify-center app">
      <Context>
        <WeatherApp />
      </Context>
    </div>
  )
}