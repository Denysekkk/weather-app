
  import { useState } from 'react';

  import Search from './components/Search';
  import WeatherCard from './components/WeatherCard';

  import './App.css';

  const App = () => {

    const API_KEY = import.meta.env.VITE_API_KEY;

    const [city, setCity] = useState('Warsaw');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    console.log(city);

      const onFetchWeather = async () => {
        console.log(city);
        setLoading(true);
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
        
        try {
          const response = await fetch(url);
                  
          if (!response.ok) {
            throw new Error('Nie znaleziono miasta.');
          }else {
            const data = await response.json();
            setWeather(data);
            setError(null);
          }
        }catch (error) {
          setError(error.message)
          setWeather(null);
        }finally {
          setLoading(false);
        }
      }

    return (
      <div className="app">

        <Search
          city={city}
          onCityChange={setCity}
          onClick={onFetchWeather}
        />
        {loading && <p>Ładowanie...</p>}

       {weather && <WeatherCard weather={weather} /> }


        {error && <p>{error} </p>}

      </div>
    )
  }


  export default App;