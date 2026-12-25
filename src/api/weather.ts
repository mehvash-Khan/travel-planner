export type WeatherType = {
  longitude: number;
  latitude: number;
  min: string;
  max: string;
  code: number;
  current: string;
};

export default async function getWeather(location: string) {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1`,
  );
  if (!response.ok) {
    throw new Error();
  }
  const data = await response.json();
  const longitude = data.results[0].longitude;
  const latitude = data.results[0].latitude;

  const foreCast = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&current=temperature_2m`,
  );
  if (!foreCast.ok) {
    throw new Error("weather data not found");
  }

  const forecastresponse = await foreCast.json();
  console.log(forecastresponse);
  const weather: WeatherType = {
    longitude: forecastresponse.longitude,
    latitude: forecastresponse.latitude,
    min:
      forecastresponse.daily.temperature_2m_min[0] +
      forecastresponse.daily_units.temperature_2m_min,
    max:
      forecastresponse.daily.temperature_2m_max[0] +
      forecastresponse.daily_units.temperature_2m_max,
    code: forecastresponse.daily.weather_code[0],
    current:
      forecastresponse.current.temperature_2m +
      forecastresponse.current_units.temperature_2m,
  };

  return weather;
}
