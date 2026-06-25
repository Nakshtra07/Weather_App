import { SearchBox } from './SearchBox.jsx';
import { InfoBox } from './InfoBox.jsx';
import {useState} from 'react';


function WeatherApp() {
    const [weatherinfo, Setweatherinfo] = useState({
        city: "Lucknow",
        feelslike: 38.93,
        humidity: 21,
        temp: 38.77,
        tempMin: 38.77,
        tempMax: 38.77,
        weather: "clear sky"
    })
    let updateInfo = (result)=>{
        Setweatherinfo(result);
    }
    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather App by Lucifer</h2>
            <SearchBox updateInfo={updateInfo}></SearchBox>
            <InfoBox info={weatherinfo}></InfoBox>
        </div>
    )
}

export { WeatherApp };