import { useState, useEffect } from "react";

export function useGPS() {
  const [gps, setGps] = useState({ lat: null, lng: null, accuracy: null, error: null, loading: true });
  const [address, setAddress] = useState(null);
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setGps((g) => ({ ...g, error: "Geolocation not supported", loading: false }));
      return;
    }
    const watchId = navigator.geolocation.watchPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setGps({ lat: latitude, lng: longitude, accuracy: Math.round(accuracy), error: null, loading: false });

        // Reverse geocode using Nominatim (free, no key)
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
            { headers: { "Accept-Language": "en" } }
          );
          const data = await res.json();
          const addr = data.address;
          const parts = [
            addr.road || addr.pedestrian || addr.footway,
            addr.suburb || addr.neighbourhood || addr.village,
            addr.city || addr.town || addr.county,
            addr.state,
          ].filter(Boolean);
          setAddress(parts.join(", "));
        } catch (e) {
          setAddress(null);
        }

        // Weather using Open-Meteo (free, no key)
        try {
          const wRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weathercode,windspeed_10m&timezone=auto`
          );
          const wData = await wRes.json();
          const code = wData.current.weathercode;
          const temp = wData.current.temperature_2m;
          const wind = wData.current.windspeed_10m;
          setWeather({ temp, wind, description: getWeatherDesc(code) });
        } catch (e) {
          setWeather(null);
        }
      },
      (err) => {
        setGps((g) => ({ ...g, error: err.message, loading: false }));
      },
      { enableHighAccuracy: true, maximumAge: 10000 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return { gps, address, weather };
}

function getWeatherDesc(code) {
  if (code === 0) return "Clear Sky ☀️";
  if (code <= 3) return "Partly Cloudy ⛅";
  if (code <= 9) return "Foggy 🌫️";
  if (code <= 19) return "Drizzle 🌦️";
  if (code <= 29) return "Rain 🌧️";
  if (code <= 39) return "Snow 🌨️";
  if (code <= 49) return "Sleet 🌨️";
  if (code <= 59) return "Drizzle 🌦️";
  if (code <= 69) return "Rain 🌧️";
  if (code <= 79) return "Snow 🌨️";
  if (code <= 84) return "Showers 🌦️";
  if (code <= 94) return "Thunderstorm ⛈️";
  return "Thunderstorm ⛈️";
}
