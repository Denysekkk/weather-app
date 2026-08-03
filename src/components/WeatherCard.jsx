
import './style/WeatherCard.css';

const WeatherCard = ({ weather }) => {
    return (
        <div
            className="weather-card"
        >
            <p className="country-name">{weather?.sys?.country}</p>
            <h2 className="city-name">{weather?.name}</h2>
            <p className="temperature">{weather?.main?.temp}°</p>
            <p className="description">{weather?.weather?.[0]?.description}</p>
            <p className="temperature-range">od {weather?.main?.temp_min}° do {weather?.main?.temp_max}°</p>
            <div className="divider">
                <div className="info-card">
                    <p className="info-label">Wilgotność</p>
                    <p className="info-value humidity">{weather?.main?.humidity}%</p>
                </div>
                <div className="info-card">
                    <p className="info-label">Prędkość wiatru</p>
                    <p className="info-value wind-speed">{weather?.wind?.speed} m/s</p>
                </div>
            </div>
        </div>
    )
}

export default WeatherCard;