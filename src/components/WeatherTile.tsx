import { useQuery } from "@tanstack/react-query";
import getWeather from "../api/weather";
import {
  Sun,
  Moon,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from "lucide-react";

export function getWeatherIcon(code: number, isDay = true) {
  switch (code) {
    case 0:
      return isDay ? Sun : Moon; // Clear sky
    case 1:
    case 2:
      return (
        <>
          <CloudSun />
        </>
      ); // Mainly clear / partly cloudy
    case 3:
      return (
        <>
          <CloudSun />
        </>
      ); // Overcast
    case 45:
    case 48:
      return (
        <>
          <CloudFog />
        </>
      ); // Fog
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return (
        <>
          <CloudDrizzle />
        </>
      ); // Drizzle
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
    case 80:
    case 81:
    case 82:
      return (
        <>
          <CloudRain size={40} />
        </>
      ); // Rain & showers
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return (
        <>
          <CloudSnow />
          Snow
        </>
      );
    case 95:
    case 96:
    case 99:
      return (
        <>
          <CloudLightning />
        </>
      ); // Thunderstorm
    default:
      return (
        <>
          <Sun />
        </>
      );
  }
}

export default function WeatherTile({ location }: { location: string }) {
  const {
    data: weatherData,
    isPending: loading,
    error: error,
  } = useQuery({
    queryKey: ["weather", location],
    queryFn: async () => await getWeather(location),
  });

  if (loading) return <p>loading</p>;
  if (error) return <p>Weather details not found</p>;
  if (!weatherData) return;

  return (
    <>
      <div> {getWeatherIcon(weatherData.code)}</div>
      <div>
        <p className="text-2xl">{weatherData.current}</p>
        <p className="text-xs">
          H {weatherData.min} - L {weatherData.max}
        </p>
        <p className="text-xs">Currently in {location}</p>
      </div>
    </>
  );
}
