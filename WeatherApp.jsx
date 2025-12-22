import Searchbox from "./Searchbox";
import InfoBox from "./Infobox";
import { useState } from "react";
export default function WeatherApp(){

    const [weatherInfo, setWeatherInfo] = useState({ 
    city : "Wonderland",          
    feelsLike: 11.58,
    humidity: 47,
    temp: 25.05,
    tempMax: 0,
    tempMin: 0,
    weather: "mist",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return(
    <div style={{textAlign:"center"}}>
        <h1 style={{color: "rgba(10, 101, 147, 1)"}}><i>Weather App by Vicky</i></h1>
        <Searchbox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
    </div>
    );
}