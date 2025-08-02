// src/WeatherApp.js
import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  Fade,
  useTheme,
  useMediaQuery,
  CircularProgress,
  CssBaseline,
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

// Define a custom theme for Material-UI
const theme = createTheme({
  palette: {
    primary: {
      main: '#42a5f5', // A lighter blue for primary actions
    },
    secondary: {
      main: '#e0f2f7', // A very light blue for backgrounds/accents
    },
    background: {
      default: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)', // Soft blue gradient
    },
  },
  typography: {
    fontFamily: '"Inter", sans-serif', // Using Inter font
    h2: {
      fontWeight: 800,
      letterSpacing: '-1.5px',
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-1px',
    },
    h4: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 400,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '20px', // More rounded corners for cards
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)', // Softer shadow
          backdropFilter: 'blur(15px)',
          backgroundColor: 'rgba(255, 255, 255, 0.85)', // Slightly transparent white
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px', // Rounded buttons
          textTransform: 'none', // No uppercase text
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)', // Light background for input
          },
        },
      },
    },
  },
});

export default function WeatherApp() {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const muiTheme = useTheme(); // Use the theme defined above
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

  // Optional: Get user's location on first load
  useEffect(() => {
    const getUserLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              setIsLoading(true); // Set loading true while fetching
              const { latitude, longitude } = position.coords;
              const API_KEY = "e7047bf6a39f392d77066df05f238871";
              const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
              );

              if (response.ok) {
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
                setWeatherData(result);
              } else {
                console.log("Could not get weather for current location: Response not OK");
              }
            } catch (error) {
              console.error("Error fetching current location weather:", error);
            } finally {
              setIsLoading(false); // Always set loading to false
            }
          },
          (error) => {
            console.log("Geolocation not available or denied:", error.message);
            setIsLoading(false); // Set loading to false even if geolocation fails
          }
        );
      } else {
        console.log("Geolocation is not supported by this browser.");
        setIsLoading(false);
      }
    };

    // Auto-load user's location on initial render
    getUserLocation();
  }, []);

  const handleWeatherUpdate = (data) => {
    setWeatherData(data);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Resets CSS for consistent styling */}
      <Box
        sx={{
          minHeight: '100vh',
          background: muiTheme.palette.background.default, // Use theme background
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 3, sm: 6 },
          px: { xs: 2, sm: 3 },
          overflowY: 'auto', // Allow scrolling if content overflows
        }}
      >
        <Container maxWidth="md">
          {/* App Header */}
          <Fade in={true} timeout={600}>
            <Box sx={{ textAlign: 'center', mb: { xs: 4, sm: 6 } }}>
              <Typography
                variant={isMobile ? "h3" : "h2"}
                sx={{
                  fontWeight: 800,
                  color: 'white',
                  mb: 1,
                  textShadow: '0 3px 6px rgba(0,0,0,0.2)',
                  letterSpacing: '-1px',
                }}
              >
                Weather Dashboard
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: 'rgba(255,255,255,0.9)',
                  fontWeight: 400,
                  textShadow: '0 1px 2px rgba(0,0,0,0.1)',
                }}
              >
                Get real-time weather information for any city
              </Typography>
            </Box>
          </Fade>

          {/* Search Component */}
          <SearchBox updateWeather={handleWeatherUpdate} />

          {/* Loading Indicator or Weather Info Component */}
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <CircularProgress color="secondary" />
            </Box>
          ) : (
            weatherData && (
              <Fade in={true} timeout={800}>
                <Box sx={{ mt: { xs: 3, sm: 4 } }}>
                  <InfoBox info={weatherData} />
                </Box>
              </Fade>
            )
          )}

          {/* Footer */}
          <Fade in={true} timeout={1000}>
            <Box sx={{ textAlign: 'center', mt: { xs: 4, sm: 6 }, opacity: 0.8 }}>
              <Typography
                variant="body2"
                sx={{ color: 'rgba(255,255,255,0.9)' }}
              >
                Powered by OpenWeatherMap API
              </Typography>
            </Box>
          </Fade>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
