// Sua chave da OpenWeatherMap — substitua pelo valor real
// IMPORTANTE: nunca compartilhe esse arquivo publicamente com a chave real.
// No futuro, use variáveis de ambiente (.env) para protegê-la.
const API_KEY = process.env.REACT_APP_WEATHER_KEY;

const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Busca o clima atual e previsão por nome de cidade
export async function fetchWeatherByCity(city) {
  const [currentRes, forecastRes] = await Promise.all([
    fetch(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`),
    fetch(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`),
  ]);

  if (!currentRes.ok) throw new Error("Cidade não encontrada.");
  if (!forecastRes.ok) throw new Error("Erro ao buscar previsão.");

  const current = await currentRes.json();
  const forecast = await forecastRes.json();

  return { current, forecast };
}

// Busca o clima atual e previsão por coordenadas geográficas (GPS)
export async function fetchWeatherByCoords(lat, lon) {
  const [currentRes, forecastRes] = await Promise.all([
    fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`),
    fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`),
  ]);

  if (!currentRes.ok) throw new Error("Erro ao buscar clima pela localização.");
  if (!forecastRes.ok) throw new Error("Erro ao buscar previsão.");

  const current = await currentRes.json();
  const forecast = await forecastRes.json();

  return { current, forecast };
}

// Processa a previsão dos próximos 5 dias (1 entrada por dia, ao meio-dia)
export function processForecast(forecastData) {
  const days = {};

  forecastData.list.forEach((item) => {
    // A API retorna previsões a cada 3h — filtramos apenas as do meio-dia (12:00)
    const date = item.dt_txt.split(" ")[0];
    const hour = item.dt_txt.split(" ")[1];

    if (hour === "12:00:00" && !days[date]) {
      days[date] = {
        date,
        temp: Math.round(item.main.temp),
        feels_like: Math.round(item.main.feels_like),
        description: item.weather[0].description,
        icon: item.weather[0].icon,
      };
    }
  });

  // Retorna no máximo 5 dias
  return Object.values(days).slice(0, 5);
}