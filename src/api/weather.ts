export type WeatherType = {
  longitude: number;
  latitude: number;
  min: number;
  max: number;
  code: number;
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
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`,
  );
  if (!foreCast.ok) {
    throw new Error();
  }

  const forecastresponse = await foreCast.json();

  const weather: WeatherType = {
    longitude: forecastresponse.longitude,
    latitude: forecastresponse.latitude,
    min: forecastresponse.daily.temperature_2m_min[0],
    max: forecastresponse.daily.temperature_2m_max[0],
    code: forecastresponse.daily.weather_code[0],
  };

  return weather;
}
