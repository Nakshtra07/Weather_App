import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import {useState} from 'react';

function SearchBox({updateInfo}) {
    let [city, Setcity] = useState("");
    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = "a0a3ce676ac9ad7b16e6f9fd1c6586c8";

    let getWeatherInfo =  async () => {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        let result = {
            city : city,
            temp : jsonResponse.main.temp,
            tempMin : jsonResponse.main.temp_min,
            tempMax : jsonResponse.main.temp_max,
            humidity : jsonResponse.main.humidity,
            feelsLike : jsonResponse.main.feels_like,
            weather : jsonResponse.weather[0].description
        }
        console.log(result);
        return result;
    }


    let handleChange = (event) =>{
        Setcity(event.target.value)
    }
    let handleSubmit = async (event)=>{
        event.preventDefault();
        console.log(city);
        Setcity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
    };
    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
                <br></br>
                <br></br>
                <Button variant="contained" type="submit">
                    Send
                </Button>
            </form>
        </div>
    )
}

export { SearchBox };