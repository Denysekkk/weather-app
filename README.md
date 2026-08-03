# Weather App

A weather application built with React and Vite that fetches real-time weather data using the OpenWeather API.

## Features

- Search weather by city name
- Display current temperature
- Display minimum and maximum temperature
- Display humidity
- Display wind speed
- Loading indicator while fetching data
- Error handling for invalid city names

## Technologies

- React
- Vite
- JavaScript (ES6+)
- Fetch API
- OpenWeather API

## Installation

Clone the repository:

```bash
git clone https://github.com/Denysekkk/weather-app.git
```

Go to the project directory:

```bash
cd weather-app
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_API_KEY=your_api_key
```

Start the development server:

```bash
npm run dev
```

## Project Structure

```text
src/
├── components/
│   ├── Search.jsx
│   ├── WeatherCard.jsx
│   ├── Button.jsx
│   └── config/
├── App.jsx
└── main.jsx
```

## Future Improvements

- Display weather icons
- Save the last searched city
- Search history
- Dark mode
- Responsive layout
- Display additional weather information

## Author

Denys

GitHub: https://github.com/Denysekkk