// src/InfoBox.js
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  Divider,
  Chip,
  Fade
} from '@mui/material';
import {
  Thermostat, // Changed to Thermostat for general temperature
  Opacity,
  Air,
  Compress,
  Visibility,
  Explore, // For wind direction
  DeviceThermostat, // For feels like
} from '@mui/icons-material';
import './InfoBox.css'; // Import custom CSS for InfoBox

// Helper component for displaying a single weather metric
const WeatherMetric = ({ icon: Icon, label, value, unit = "" }) => (
  <Box className="metric-item">
    <Icon className="metric-icon" />
    <Typography variant="body2" className="metric-label">
      {label}
    </Typography>
    <Typography variant="h6" className="metric-value">
      {value}{unit}
    </Typography>
  </Box>
);

// Function to get a weather emoji based on main weather condition
const getWeatherEmoji = (weatherMain) => {
  const weatherEmojis = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Smoke': '💨',
    'Haze': '🌫️',
    'Dust': '💨',
    'Fog': '🌫️',
    'Sand': '💨',
    'Ash': '🌋',
    'Squall': '💨',
    'Tornado': '🌪️'
  };
  return weatherEmojis[weatherMain] || '🌤️'; // Default to partly sunny
};

// Function to convert wind degrees to cardinal direction
const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

export default function InfoBox({ info }) {
  return (
    <Fade in={true} timeout={800}>
      <Card className="weather-card" elevation={0}> {/* Elevation handled by custom theme */}
        <CardContent className="weather-content">
          {/* Main Weather Display */}
          <Box className="weather-main">
            <Box className="weather-header">
              <Typography variant="h4" className="city-name">
                {info.city}
                {info.country && (
                  <Typography component="span" className="country-code">
                    , {info.country}
                  </Typography>
                )}
              </Typography>
              <Typography variant="h1" className="temperature">
                {info.temp}°C
              </Typography>
            </Box>

            <Box className="weather-description">
              <Typography variant="h3" className="weather-emoji">
                {getWeatherEmoji(info.weatherMain)}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Chip
                  label={info.weather}
                  className="weather-chip"
                  sx={{
                    textTransform: 'capitalize',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    mb: 1,
                    // Dynamic chip background based on weather (optional, for future)
                    // backgroundColor: info.weatherMain === 'Clear' ? '#FFD700' : (info.weatherMain === 'Clouds' ? '#B0BEC5' : '#64B5F6'),
                    // color: info.weatherMain === 'Clear' ? '#333' : 'white',
                  }}
                />
                <Typography variant="body1" className="temp-range">
                  Min: {info.temp_min}°C / Max: {info.temp_max}°C
                </Typography>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 3, opacity: 0.2 }} /> {/* Softer divider */}

          {/* Weather Metrics Grid */}
          <Grid container spacing={{ xs: 2, sm: 3 }} className="metrics-grid">
            <Grid item xs={6} sm={4}> {/* Use item and xs/sm for responsiveness */}
              <WeatherMetric
                icon={DeviceThermostat} // Changed icon for feels like
                label="Feels like"
                value={info.feelsLike}
                unit="°C"
              />
            </Grid>

            <Grid item xs={6} sm={4}>
              <WeatherMetric
                icon={Opacity}
                label="Humidity"
                value={info.humidity}
                unit="%"
              />
            </Grid>

            <Grid item xs={6} sm={4}>
              <WeatherMetric
                icon={Air}
                label="Wind Speed"
                value={info.windSpeed}
                unit=" m/s"
              />
            </Grid>

            <Grid item xs={6} sm={4}>
              <WeatherMetric
                icon={Compress}
                label="Pressure"
                value={info.pressure}
                unit=" hPa"
              />
            </Grid>

            <Grid item xs={6} sm={4}>
              <WeatherMetric
                icon={Visibility}
                label="Visibility"
                value={info.visibility}
                unit=" km"
              />
            </Grid>

            <Grid item xs={6} sm={4}>
              <WeatherMetric
                icon={Explore} // Icon for wind direction
                label="Wind Dir"
                value={getWindDirection(info.windDeg)} // Display direction string
                unit={` (${info.windDeg}°)`} // Add degrees in parenthesis
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Fade>
  );
}
