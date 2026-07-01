import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { motion, AnimatePresence } from 'framer-motion';
import './SearchBox.css';
import { useState } from 'react';

const QUICK_CITIES = ["Lucknow", "New Delhi", "New York", "London", "Tokyo", "Paris", "Sydney"];

function SearchBox({ updateInfo, setLoading, setError, isOpen, setIsOpen }) {
    let [city, setCity] = useState("");
    let API_KEY = "a0a3ce676ac9ad7b16e6f9fd1c6586c8";

    let getWeatherInfo = async (cityName) => {
        try {
            const API_URL_CURRENT = "https://api.openweathermap.org/data/2.5/weather";
            const API_URL_FORECAST = "https://api.openweathermap.org/data/2.5/forecast";
            
            let [currentRes, forecastRes] = await Promise.all([
                fetch(`${API_URL_CURRENT}?q=${cityName}&appid=${API_KEY}&units=metric`),
                fetch(`${API_URL_FORECAST}?q=${cityName}&appid=${API_KEY}&units=metric`)
            ]);
            
            let currentData = await currentRes.json();
            let forecastData = await forecastRes.json();
            
            if (currentData.cod !== 200) {
                throw new Error(currentData.message || "City not found");
            }
            if (forecastData.cod !== "200") {
                throw new Error(forecastData.message || "Forecast not found");
            }
            
            // Parse Hourly Forecast (first 8 intervals = 24 hours)
            let hourly = forecastData.list.slice(0, 8).map(item => ({
                time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
                temp: Math.round(item.main.temp),
                weatherMain: item.weather[0].main,
                weatherIcon: item.weather[0].icon,
                pop: Math.round((item.pop || 0) * 100) // probability of precipitation (0 to 100)
            }));
            
            // Group forecastData.list by date to get daily min/max
            let dailyMap = {};
            forecastData.list.forEach(item => {
                let dt = new Date(item.dt * 1000);
                let dateStr = dt.toLocaleDateString('en-US', { day: 'numeric', month: 'long' });
                let dayName = dt.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
                
                if (!dailyMap[dateStr]) {
                    dailyMap[dateStr] = {
                        date: dateStr,
                        dayName: dayName,
                        temps: [],
                        conditions: []
                    };
                }
                dailyMap[dateStr].temps.push(item.main.temp);
                let hour = dt.getHours();
                dailyMap[dateStr].conditions.push({
                    hour: hour,
                    weatherMain: item.weather[0].main,
                    weatherDesc: item.weather[0].description,
                    weatherIcon: item.weather[0].icon
                });
            });
            
            // Map to list of daily forecasts
            let daily = Object.values(dailyMap).map(day => {
                let minTemp = Math.round(Math.min(...day.temps));
                let maxTemp = Math.round(Math.max(...day.temps));
                let midDayCond = day.conditions.reduce((prev, curr) => {
                    return Math.abs(curr.hour - 12) < Math.abs(prev.hour - 12) ? curr : prev;
                });
                
                return {
                    date: day.date,
                    dayName: day.dayName,
                    tempMin: minTemp,
                    tempMax: maxTemp,
                    weatherMain: midDayCond.weatherMain,
                    weatherDesc: midDayCond.weatherDesc,
                    weatherIcon: midDayCond.weatherIcon
                };
            });

            // We only need the first 5 unique days
            daily = daily.slice(0, 5);
            
            let result = {
                city: currentData.name,
                country: currentData.sys.country,
                temp: Math.round(currentData.main.temp),
                tempMin: Math.round(currentData.main.temp_min),
                tempMax: Math.round(currentData.main.temp_max),
                humidity: currentData.main.humidity,
                feelsLike: Math.round(currentData.main.feels_like),
                pressure: currentData.main.pressure,
                windSpeed: Math.round(currentData.wind.speed * 3.6), // m/s to km/h
                sunrise: currentData.sys.sunrise,
                sunset: currentData.sys.sunset,
                weather: currentData.weather[0].description,
                weatherMain: currentData.weather[0].main,
                weatherIcon: currentData.weather[0].icon,
                hourly: hourly,
                daily: daily
            };
            return result;
        } catch (error) {
            throw error;
        }
    }

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        if (event) event.preventDefault();
        if (!city.trim()) return;
        
        setLoading(true);
        setError(null);
        setIsOpen(false); // Close dropdown on submit
        try {
            let newInfo = await getWeatherInfo(city.trim());
            updateInfo(newInfo);
            setCity("");
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    let handleChipClick = async (cityName) => {
        setLoading(true);
        setError(null);
        setIsOpen(false); // Close dropdown on click
        try {
            let newInfo = await getWeatherInfo(cityName);
            updateInfo(newInfo);
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    className="searchDropdownWrapper"
                    initial={{ height: 0, opacity: 0, y: -20 }}
                    animate={{ height: 'auto', opacity: 1, y: 0 }}
                    exit={{ height: 0, opacity: 0, y: -20 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Box className="searchDropdownContent">
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', width: '100%', mb: 1 }}>
                            <IconButton onClick={() => setIsOpen(false)} size="small" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                                <CloseIcon fontSize="small" />
                            </IconButton>
                        </Box>
                        
                        <form onSubmit={handleSubmit} className="searchForm">
                            <TextField
                                id="city"
                                label="Search City..."
                                variant="outlined"
                                required
                                value={city}
                                onChange={handleChange}
                                autoFocus
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.6)' }} />
                                            </InputAdornment>
                                        ),
                                    }
                                }}
                                sx={{
                                    flexGrow: 1,
                                    '& .MuiOutlinedInput-root': {
                                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                        backdropFilter: 'blur(12px)',
                                        borderRadius: '16px',
                                        color: '#fff',
                                        '& fieldset': {
                                            borderColor: 'rgba(255, 255, 255, 0.15)',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: 'rgba(255, 255, 255, 0.35)',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: 'rgba(255, 255, 255, 0.75)',
                                        },
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: 'rgba(255, 255, 255, 0.5)',
                                        '&.Mui-focused': {
                                            color: '#fff',
                                        },
                                    },
                                }}
                            />
                            <Button 
                                variant="contained" 
                                type="submit"
                                sx={{
                                    borderRadius: '16px',
                                    padding: '12px 28px',
                                    background: 'linear-gradient(135deg, #aa3bff, #6c5ce7)',
                                    boxShadow: '0 4px 15px rgba(170, 59, 255, 0.3)',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #bd5cff, #827ffe)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 20px rgba(170, 59, 255, 0.5)',
                                    },
                                    '&:active': {
                                        transform: 'translateY(1px)',
                                    }
                                }}
                            >
                                Search
                            </Button>
                        </form>
                        
                        <Box className="chipsContainer" sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1 }}>
                            {QUICK_CITIES.map((cityName) => (
                                <Chip
                                    key={cityName}
                                    label={cityName}
                                    onClick={() => handleChipClick(cityName)}
                                    sx={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                        backdropFilter: 'blur(8px)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        color: 'rgba(255, 255, 255, 0.9)',
                                        borderRadius: '12px',
                                        fontWeight: 500,
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                            borderColor: 'rgba(255, 255, 255, 0.35)',
                                            transform: 'scale(1.03)',
                                        },
                                        '&:active': {
                                            transform: 'scale(0.97)',
                                        }
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export { SearchBox };
export { QUICK_CITIES };