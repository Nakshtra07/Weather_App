import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbTwilightIcon from '@mui/icons-material/WbTwilight';
import AirIcon from '@mui/icons-material/Air';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import CompressIcon from '@mui/icons-material/Compress';
import UmbrellaOutlinedIcon from '@mui/icons-material/UmbrellaOutlined';
import './InfoBox.css';

function InfoBox({ info, unit }) {
    const formatTemp = (celsiusTemp) => {
        if (celsiusTemp === undefined || celsiusTemp === null) return "--";
        if (unit === 'imperial') {
            return `${Math.round(celsiusTemp * 9/5 + 32)}°`;
        }
        return `${celsiusTemp > 0 ? '+' : ''}${Math.round(celsiusTemp)}°`;
    };

    const getWeatherIcon = (main, temp, size = 64) => {
        const iconStyle = { fontSize: size, filter: 'drop-shadow(0px 2px 10px rgba(0,0,0,0.15))' };
        switch (main?.toLowerCase()) {
            case 'rain':
            case 'drizzle':
            case 'thunderstorm':
                return <UmbrellaIcon sx={{ ...iconStyle, color: '#ffb8b8' }} />;
            case 'snow':
                return <AcUnitIcon sx={{ ...iconStyle, color: '#a5f3fc' }} />;
            case 'clouds':
                return <CloudIcon sx={{ ...iconStyle, color: '#fff' }} />;
            case 'clear':
                return temp > 15 ? 
                    <WbSunnyIcon sx={{ ...iconStyle, color: '#fbc531' }} /> : 
                    <AcUnitIcon sx={{ ...iconStyle, color: '#a5f3fc' }} />;
            default:
                return <CloudIcon sx={{ ...iconStyle, color: '#fff' }} />;
        }
    };

    const formatTime = (timestamp) => {
        if (!timestamp) return "--:--";
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    const getFormattedDateTime = () => {
        const now = new Date();
        const optionsWeekday = { weekday: 'long' };
        const optionsDay = { day: 'numeric' };
        const optionsMonth = { month: 'long' };
        const optionsTime = { hour: '2-digit', minute: '2-digit', hour12: false };
        
        const weekday = now.toLocaleDateString('en-US', optionsWeekday);
        const day = now.toLocaleDateString('en-US', optionsDay);
        const month = now.toLocaleDateString('en-US', optionsMonth);
        const time = now.toLocaleTimeString([], optionsTime);
        
        return `${weekday} ${day} ${month} ${time}`;
    };

    const getWeatherSummary = () => {
        let main = info.weatherMain?.toLowerCase();
        if (main === 'rain' || main === 'drizzle') {
            return `Rainy throughout the day. High humidity of ${info.humidity}%.`;
        } else if (main === 'thunderstorm') {
            return `Stormy conditions. Wind speed is up to ${info.windSpeed} km/h.`;
        } else if (main === 'snow') {
            return `Snowfall expected. Frosty temperatures down to ${info.tempMin}°C.`;
        } else if (main === 'clear') {
            return `Clear skies throughout the day. Perfect outdoor conditions.`;
        } else {
            return `The whole day will be ${info.weather}. No heavy precipitation expected.`;
        }
    };

    // Helper to map index to times in standard periods for hourly visual labels
    const getHourlyLabel = (idx) => {
        if (idx === 0 || idx === 1) return "NIGHT";
        if (idx === 2 || idx === 3) return "MORNING";
        if (idx === 4 || idx === 5) return "DAY";
        return "EVENING";
    };

    return (
        <Box className="InfoBox">
            {/* Dashboard Rows */}
            <Grid container spacing={4} className="dashboardGrid">
                
                {/* Column 1: Current Weather Summary */}
                <Grid size={{ xs: 12, md: 4 }} className="summaryColumn">
                    <Box className="flexSummary">
                        <Box className="currentIconWrapper">
                            {getWeatherIcon(info.weatherMain, info.temp, 96)}
                        </Box>
                        
                        <Box className="currentTextWrapper">
                            <Typography variant="body2" className="currentDate" sx={{ fontWeight: 600, color: '#fbc531' }}>
                                {getFormattedDateTime()}
                            </Typography>
                            
                            <Typography variant="h1" className="mainTemperature" sx={{ fontWeight: 700, mt: 1 }}>
                                {formatTemp(info.temp)}{unit === 'metric' ? 'C' : 'F'}
                            </Typography>
                            
                            <Typography variant="body1" className="feelsLikeText" sx={{ mt: 0.5, fontWeight: 500 }}>
                                Feels like {formatTemp(info.feelsLike)}
                            </Typography>
                            
                            <Box className="sunCycleSmall" sx={{ mt: 1.5, display: 'flex', gap: 2, opacity: 0.8 }}>
                                <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <WbTwilightIcon sx={{ fontSize: 16, color: '#ffeaa7' }} />
                                    Sunrise: {formatTime(info.sunrise)}
                                </Typography>
                                <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <WbTwilightIcon sx={{ fontSize: 16, color: '#ffb8b8', transform: 'scaleY(-1)' }} />
                                    Sunset: {formatTime(info.sunset)}
                                </Typography>
                            </Box>
                            
                            <Typography variant="body2" className="weatherTextDesc" sx={{ mt: 2, opacity: 0.9, fontStyle: 'italic' }}>
                                {getWeatherSummary()}
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                {/* Column 2: More Details */}
                <Grid size={{ xs: 12, md: 3 }} className="detailsColumn">
                    <Typography variant="subtitle2" className="columnHeader" sx={{ fontWeight: 700, mb: 3, letterSpacing: '1.5px', color: '#fff' }}>
                        MORE DETAILS:
                    </Typography>
                    
                    <Box className="detailsList">
                        <Box className="detailItem">
                            <AirIcon className="detailIcon" sx={{ color: 'rgba(255,255,255,0.7)' }} />
                            <Typography variant="body2">
                                Wind speed: <strong>{Math.round(info.windSpeed / 3.6)} m/s</strong>
                            </Typography>
                        </Box>
                        <Box className="detailItem">
                            <WaterDropIcon className="detailIcon" sx={{ color: 'rgba(255,255,255,0.7)' }} />
                            <Typography variant="body2">
                                Air humidity: <strong>{info.humidity}%</strong>
                            </Typography>
                        </Box>
                        <Box className="detailItem">
                            <CompressIcon className="detailIcon" sx={{ color: 'rgba(255,255,255,0.7)' }} />
                            <Typography variant="body2">
                                Pressure: <strong>{Math.round(info.pressure * 0.750062)} mmHg</strong>
                            </Typography>
                        </Box>
                        <Box className="detailItem">
                            <UmbrellaOutlinedIcon className="detailIcon" sx={{ color: 'rgba(255,255,255,0.7)' }} />
                            <Typography variant="body2">
                                Precipitation prob: <strong>{info.hourly?.[0]?.pop || 0}%</strong>
                            </Typography>
                        </Box>
                    </Box>
                </Grid>

                {/* Column 3: Hourly Forecast Glass Card */}
                <Grid size={{ xs: 12, md: 5 }} className="hourlyColumn">
                    <Box className="hourlyGlassCard">
                        {/* Periods Headers */}
                        <Box className="hourlyPeriodsHeader">
                            <Box className="periodHeaderCell">NIGHT</Box>
                            <Box className="periodHeaderCell">MORNING</Box>
                            <Box className="periodHeaderCell">DAY</Box>
                            <Box className="periodHeaderCell">EVENING</Box>
                        </Box>
                        
                        {/* Columns */}
                        <Box className="hourlyColumnsContainer">
                            {info.hourly?.map((item, idx) => (
                                <Box key={idx} className="hourlyDataCol">
                                    <Box className="hourlyDataIcon">
                                        {getWeatherIcon(item.weatherMain, item.temp, 28)}
                                    </Box>
                                    <Typography variant="body2" className="hourlyDataTemp" sx={{ fontWeight: 600 }}>
                                        {formatTemp(item.temp)}
                                    </Typography>
                                    <Typography variant="caption" className="hourlyDataTime" sx={{ opacity: 0.6 }}>
                                        {item.time}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Grid>
            </Grid>

            {/* Bottom Section: 5-Day Forecast */}
            <Box className="bottomForecastSection" sx={{ mt: 6 }}>
                <Box className="tabsHeader">
                    <Typography variant="subtitle2" className="tabItem activeTab">
                        TODAY
                    </Typography>
                    <Typography variant="subtitle2" className="tabItem">
                        5-DAY FORECAST
                    </Typography>
                </Box>
                
                <Box className="forecastDaysContainer">
                    {info.daily?.map((day, idx) => (
                        <Box key={idx} className="forecastDayCard">
                            <Typography variant="body2" className="forecastDayName" sx={{ fontWeight: 700 }}>
                                {day.dayName}
                            </Typography>
                            <Typography variant="caption" className="forecastDayDate" sx={{ opacity: 0.7, mb: 1.5, display: 'block' }}>
                                {day.date}
                            </Typography>
                            
                            <Box className="forecastDayIconWrapper" sx={{ mb: 1.5 }}>
                                {getWeatherIcon(day.weatherMain, day.tempMax, 36)}
                            </Box>
                            
                            <Box className="forecastDayTemps" sx={{ mb: 1 }}>
                                <Typography variant="caption" sx={{ display: 'block', opacity: 0.8 }}>
                                    min. <strong style={{ color: '#fff' }}>{formatTemp(day.tempMin)}</strong>
                                </Typography>
                                <Typography variant="caption" sx={{ display: 'block', opacity: 0.8 }}>
                                    max. <strong style={{ color: '#fff' }}>{formatTemp(day.tempMax)}</strong>
                                </Typography>
                            </Box>
                            
                            <Typography variant="caption" className="forecastDayDesc" sx={{ textTransform: 'capitalize', fontWeight: 500, color: 'rgba(255,255,255,0.7)' }}>
                                {day.weatherDesc}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
}

export { InfoBox };