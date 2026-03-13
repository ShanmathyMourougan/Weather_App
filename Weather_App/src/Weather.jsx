import React, { useState } from 'react';
import './App.css';

const Weather = () => {
    const [city, setCity] = useState("Puducherry");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const API_KEY = "b8b22503feb69d3342312c5e53a0884f";

    const fetchingdata = async () => {
        try {
            setLoading(true);
            // First, get coordinates for the city
            const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`;
            const geoResponse = await fetch(geoUrl);
            const geoData = await geoResponse.json();
            
            if (geoData.length === 0) {
                alert("City not found!");
                setLoading(false);
                return;
            }

            const { lat, lon } = geoData[0];
            
            // Then get weather data using coordinates
            const weatherUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
            const weatherResponse = await fetch(weatherUrl);
            const weatherData = await weatherResponse.json();
            
            setData(weatherData);
            console.log(weatherData);
        } catch (error) {
            alert("INVALID DATA OR NETWORK ERROR");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // Get current date and time
    const getCurrentDateTime = () => {
        const now = new Date();
        return now.toLocaleString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric', 
            hour: 'numeric', 
            minute: 'numeric',
            hour12: true 
        });
    };

    return (
        <div className="weather-app">
            {/* Header */}
            <div className="header">
                <h1>Weather</h1>
                <h2>Forecast</h2>
                <div className="search-bar">
                    <input 
                        type="text" 
                        placeholder="Search City" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && fetchingdata()}
                    />
                    <i className="fas fa-search" onClick={fetchingdata}></i>
                </div>
            </div>

            {loading && <div className="loading">Loading...</div>}

            {data && (
                <>
                    {/* Location and Main Weather */}
                    <div className="location-section">
                        <div className="location-tags">
                            <span className="tag active">{data.city.name}</span>
                            <span className="tag">{data.city.country}</span>
                        </div>
                        
                        <div className="main-weather">
                            <div className="temperature-large">
                                {Math.round(data.list[0].main.temp)}°
                            </div>
                            <div className="location-detail">
                                {data.city.name}, {data.city.country}
                            </div>
                            
                            <div className="weather-tabs">
                                <span className="tab active">Current Weather</span>
                                <span className="tab">Hourly</span>
                                <span className="tab">10 Days</span>
                            </div>
                        </div>
                    </div>

                    {/* Weather Stats */}
                    <div className="weather-stats">
                        <div className="stat-item">
                            <i className="fas fa-temperature-high"></i>
                            <span className="stat-label">Feels Like</span>
                            <span className="stat-value">{Math.round(data.list[0].main.feels_like)}°C</span>
                        </div>
                        <div className="stat-item">
                            <i className="fas fa-wind"></i>
                            <span className="stat-label">Wind</span>
                            <span className="stat-value">{data.list[0].wind.speed} km/h</span>
                        </div>
                        <div className="stat-item">
                            <i className="fas fa-tint"></i>
                            <span className="stat-label">Humidity</span>
                            <span className="stat-value">{data.list[0].main.humidity}%</span>
                        </div>
                        <div className="stat-item">
                            <i className="fas fa-eye"></i>
                            <span className="stat-label">Visibility</span>
                            <span className="stat-value">{(data.list[0].visibility / 1000).toFixed(1)} km</span>
                        </div>
                        <div className="stat-item">
                            <i className="fas fa-compress"></i>
                            <span className="stat-label">Pressure</span>
                            <span className="stat-value">{data.list[0].main.pressure} mb</span>
                        </div>
                    </div>

                    {/* Weather Description */}
                    <div className="weather-description">
                        {data.list[0].weather[0].description.charAt(0).toUpperCase() + 
                         data.list[0].weather[0].description.slice(1)}. 
                        High {Math.round(data.list[8]?.main.temp_max || data.list[0].main.temp_max)}° / 
                        Low {Math.round(data.list[8]?.main.temp_min || data.list[0].main.temp_min)}°
                    </div>

                    {/* 5 Day Forecast (every 24 hours) */}
                    <div className="forecast-section">
                        <div className="forecast-header">
                            <span>5 DAY FORECAST</span>
                            <span className="see-monthly">SEE DETAILS &gt;</span>
                        </div>

                        <div className="forecast-grid">
                            {[0, 8, 16, 24, 32].map((index) => (
                                data.list[index] && (
                                    <div className="forecast-day" key={index}>
                                        <span className="day">
                                            {new Date(data.list[index].dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                                        </span>
                                        <i className={`fas fa-${data.list[index].weather[0].icon.includes('d') ? 'sun' : 'moon'}`}></i>
                                        <span className="temp-high">{Math.round(data.list[index].main.temp_max)}°</span>
                                        <span className="temp-low">{Math.round(data.list[index].main.temp_min)}°</span>
                                    </div>
                                )
                            ))}
                        </div>
                    </div>

                    {/* Suggestions for your day */}
                    <div className="suggestions">
                        <h3>Suggestions for your day</h3>
                        <div className="time">{getCurrentDateTime()}</div>
                        
                        <div className="suggestion-items">
                            <div className="suggestion-item">
                                <i className="fas fa-umbrella"></i>
                                <span>Umbrella</span>
                                <span className="value">
                                    {data.list[0].pop > 0.3 ? 'Bring it' : 'No need'}
                                </span>
                            </div>
                            <div className="suggestion-item">
                                <i className="fas fa-tree"></i>
                                <span>Outdoors</span>
                                <span className="value">
                                    {data.list[0].main.temp > 20 ? 'Good' : 'Chilly'}
                                </span>
                            </div>
                            <div className="suggestion-item">
                                <i className="fas fa-tshirt"></i>
                                <span>Clothing</span>
                                <span className="value">
                                    {data.list[0].main.temp > 25 ? 'Light' : 
                                     data.list[0].main.temp > 15 ? 'Regular' : 'Warm'}
                                </span>
                            </div>
                            <div className="suggestion-item">
                                <i className="fas fa-wind"></i>
                                <span>Wind chill</span>
                                <span className="value">
                                    {Math.round(data.list[0].main.feels_like)}°C
                                </span>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {!data && !loading && (
                <div className="welcome-message">
                    <i className="fas fa-cloud-sun"></i>
                    <h3>Search for a city to get weather information</h3>
                    <p>Enter a city name above and click search</p>
                </div>
            )}
        </div>
    );
};

export default Weather;