// src/SearchBox.js
import React, { useState, useCallback } from 'react';
import {
  TextField,
  Button,
  Box,
  CircularProgress,
  Paper,
  Typography,
  Alert,
  Fade,
  InputAdornment
} from '@mui/material';
import { Search, LocationOn, Clear } from '@mui/icons-material';
import './SearchBox.css'; // Import custom CSS for SearchBox

export default function SearchBox({ updateWeather }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
 // Replace with your actual API key

  const getWeatherInfo = useCallback(async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_URL}?q=${city.trim()}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message === 'city not found'
            ? 'City not found. Please check the spelling.'
            : 'Unable to fetch weather data. Please try again.'
        );
      }

      const data = await response.json();

      const result = {
        city: data.name,
        country: data.sys.country,
        temp: Math.round(data.main.temp),
        temp_min: Math.round(data.main.temp_min),
        temp_max: Math.round(data.main.temp_max),
        humidity: data.main.humidity,
        feelsLike: Math.round(data.main.feels_like),
        weather: data.weather[0].description,
        weatherMain: data.weather[0].main,
        pressure: data.main.pressure,
        windSpeed: data.wind?.speed || 0,
        windDeg: data.wind?.deg || 0,
        visibility: data.visibility ? Math.round(data.visibility / 1000) : 'N/A',
        icon: data.weather[0].icon
      };

      updateWeather(result);
      setCity(""); // Clear input after successful search

    } catch (err) {
      console.error("Weather API Error:", err);
      setError(err.message);
      updateWeather(null); // Clear weather data on error
    } finally {
      setLoading(false);
    }
  }, [city, updateWeather, API_URL, API_KEY]);

  const handleInputChange = (e) => {
    setCity(e.target.value);
    if (error) setError(null); // Clear error when user starts typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    getWeatherInfo();
  };

  const handleClear = () => {
    setCity("");
    setError(null);
  };

  return (
    <Paper className="search-container" elevation={4}> {/* Increased elevation for prominence */}
      <Box className="search-header">
        <LocationOn className="header-icon" />
        <Typography variant="h5" className="search-title">
          Find Weather
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit} className="search-form">
        <TextField
          value={city}
          onChange={handleInputChange}
          placeholder="Enter city name..."
          variant="outlined"
          fullWidth
          disabled={loading}
          className="search-input"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search color="action" />
              </InputAdornment>
            ),
            endAdornment: city && (
              <InputAdornment position="end">
                <Clear
                  className="clear-icon"
                  onClick={handleClear}
                  sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 3,
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.main',
              },
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          disabled={loading || !city.trim()}
          className="search-button"
          startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Search />}
          sx={{ borderRadius: 3, py: 1.5, fontWeight: 600 }}
        >
          {loading ? 'Searching...' : 'Get Weather'}
        </Button>

        <Fade in={!!error}>
          <Box> {/* Use Box for consistent spacing */}
            {error && (
              <Alert
                severity="error"
                className="error-alert"
                sx={{ borderRadius: 2, mt: 2 }}
              >
                {error}
              </Alert>
            )}
          </Box>
        </Fade>
      </Box>
    </Paper>
  );
}
