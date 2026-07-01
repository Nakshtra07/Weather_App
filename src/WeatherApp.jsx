import { SearchBox } from './SearchBox.jsx';
import { InfoBox } from './InfoBox.jsx';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import { motion, AnimatePresence } from 'framer-motion';

function WeatherApp() {
    // Elegant default state matching Synoptic layout data
    const [weatherinfo, setWeatherinfo] = useState({
        city: "Konotop",
        country: "UA",
        feelsLike: 23,
        humidity: 62,
        temp: 22,
        tempMin: 13,
        tempMax: 25,
        pressure: 1002,
        windSpeed: 21,
        sunrise: 1719812400,
        sunset: 1719861600,
        weather: "cloudy",
        weatherMain: "Clouds",
        hourly: [
            { time: "00:00", temp: 17, weatherMain: "Clouds", weatherIcon: "03n", pop: 0 },
            { time: "03:00", temp: 16, weatherMain: "Clouds", weatherIcon: "03n", pop: 0 },
            { time: "06:00", temp: 15, weatherMain: "Clouds", weatherIcon: "03d", pop: 5 },
            { time: "09:00", temp: 16, weatherMain: "Clouds", weatherIcon: "03d", pop: 10 },
            { time: "12:00", temp: 22, weatherMain: "Clouds", weatherIcon: "03d", pop: 2 },
            { time: "15:00", temp: 22, weatherMain: "Clouds", weatherIcon: "03d", pop: 2 },
            { time: "18:00", temp: 21, weatherMain: "Clouds", weatherIcon: "03d", pop: 5 },
            { time: "21:00", temp: 19, weatherMain: "Clouds", weatherIcon: "03n", pop: 0 }
        ],
        daily: [
            { date: "27 July", dayName: "FRIDAY", tempMin: 13, tempMax: 22, weatherMain: "Clouds", weatherDesc: "cloudy", weatherIcon: "03d" },
            { date: "28 July", dayName: "SATURDAY", tempMin: 13, tempMax: 25, weatherMain: "Clouds", weatherDesc: "partly cloudy", weatherIcon: "02d" },
            { date: "29 July", dayName: "SUNDAY", tempMin: 13, tempMax: 23, weatherMain: "Clouds", weatherDesc: "partly cloudy", weatherIcon: "02d" },
            { date: "30 July", dayName: "MONDAY", tempMin: 15, tempMax: 25, weatherMain: "Rain", weatherDesc: "cloudy, light rain", weatherIcon: "10d" },
            { date: "31 July", dayName: "TUESDAY", tempMin: 15, tempMax: 25, weatherMain: "Clear", weatherDesc: "sunny", weatherIcon: "01d" }
        ]
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [tempUnit, setTempUnit] = useState('metric'); // 'metric' = C, 'imperial' = F
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    let updateInfo = (result) => {
        setWeatherinfo(result);
    };

    const getWeatherClass = (main, temp) => {
        if (!main) return "bg-cloudy";
        const mainLower = main.toLowerCase();
        if (mainLower === "rain" || mainLower === "drizzle" || mainLower === "thunderstorm") {
            return "bg-rainy";
        }
        if (mainLower === "snow") {
            return "bg-cold";
        }
        if (mainLower === "clear") {
            return temp > 15 ? "bg-sunny" : "bg-cold";
        }
        return "bg-cloudy"; // clouds, mist, haze, fog, etc.
    };

    const bgClass = getWeatherClass(weatherinfo.weatherMain, weatherinfo.temp);

    return (
        <Box className={`appContainer ${bgClass}`}>
            {/* Header Navigation Bar */}
            <Box className="navbar">
                <Box className="navbarLeft">
                    <Typography variant="h5" className="logoText" sx={{ fontWeight: 800, letterSpacing: '1px' }}>
                        SYNOPTIC
                    </Typography>
                    
                    {/* Location toggle dropdown */}
                    <Box 
                        className="locationSelector" 
                        onClick={() => setIsSearchOpen(!isSearchOpen)}
                        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', ml: 4 }}
                    >
                        <LocationOnIcon sx={{ fontSize: 16, mr: 0.5, color: '#fbc531' }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.9)' }}>
                            Weather in {weatherinfo.city} / {weatherinfo.country}
                        </Typography>
                        <KeyboardArrowDownIcon sx={{ fontSize: 16, ml: 0.5, color: 'rgba(255, 255, 255, 0.7)' }} />
                    </Box>
                </Box>
                
                <Box className="navbarRight">
                    {/* Temperature Unit Switcher */}
                    <Box className="unitSwitcher" sx={{ mr: 4, display: 'flex', gap: 0.5, cursor: 'pointer' }}>
                        <span 
                            className={`unitToggle ${tempUnit === 'metric' ? 'activeUnit' : ''}`}
                            onClick={() => setTempUnit('metric')}
                        >
                            °C
                        </span>
                        <span className="unitDivider">|</span>
                        <span 
                            className={`unitToggle ${tempUnit === 'imperial' ? 'activeUnit' : ''}`}
                            onClick={() => setTempUnit('imperial')}
                        >
                            °F
                        </span>
                    </Box>
                    
                    {/* Language Switch */}
                    <Box className="langSwitcher" sx={{ mr: 4, display: 'flex', gap: 0.5, opacity: 0.6, fontSize: '0.85rem' }}>
                        <span>EN</span>
                        <span>|</span>
                        <span>RU</span>
                    </Box>
                    
                    {/* Menu Button */}
                    <Box 
                        className="menuButton" 
                        onClick={() => setIsSearchOpen(!isSearchOpen)}
                        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: 0.5 }}
                    >
                        <Typography variant="body2" sx={{ fontWeight: 700, letterSpacing: '1px', fontSize: '0.85rem' }}>
                            MENU
                        </Typography>
                        <MenuIcon sx={{ fontSize: 20 }} />
                    </Box>
                </Box>
            </Box>

            {/* Slide Down Search Box */}
            <SearchBox 
                updateInfo={updateInfo} 
                setLoading={setLoading} 
                setError={setError}
                isOpen={isSearchOpen}
                setIsOpen={setIsSearchOpen}
            />

            {/* Main Content Area */}
            <Box className="appContent">
                <AnimatePresence mode="wait">
                    {error && (
                        <motion.div
                            key="error"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="errorWrapper"
                        >
                            <Alert 
                                severity="error" 
                                sx={{ 
                                    mt: 4, 
                                    mb: 2, 
                                    borderRadius: '16px', 
                                    backgroundColor: 'rgba(211, 47, 47, 0.2)',
                                    backdropFilter: 'blur(16px)',
                                    color: '#ffcdd2',
                                    border: '1px solid rgba(211, 47, 47, 0.3)',
                                    '& .MuiAlert-icon': {
                                        color: '#ff8a80'
                                    }
                                }}
                            >
                                {error}
                            </Alert>
                        </motion.div>
                    )}

                    {loading ? (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="loaderContainer"
                            sx={{ mt: 4 }}
                        >
                            <CircularProgress sx={{ color: '#fbc531' }} />
                            <Typography variant="body1" sx={{ color: '#fff', mt: 2, opacity: 0.8, fontWeight: 500 }}>
                                Fetching atmospheric conditions...
                            </Typography>
                        </motion.div>
                    ) : (
                        !error && (
                            <motion.div
                                key="info"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.4 }}
                                style={{ width: '100%' }}
                            >
                                <InfoBox info={weatherinfo} unit={tempUnit} />
                            </motion.div>
                        )
                    )}
                </AnimatePresence>
            </Box>
        </Box>
    );
}

export { WeatherApp };