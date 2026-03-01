// Formata uma data no formato "YYYY-MM-DD" para "Seg, 28 Fev"
export function formatDate(dateStr) {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

// Retorna o gradiente de fundo de acordo com o código do clima da API
// Os códigos seguem o padrão da OpenWeatherMap:
// https://openweathermap.org/weather-conditions
export function getWeatherGradient(weatherCode) {
  if (!weatherCode) return "linear-gradient(135deg, #1a1a2e, #16213e)";

  const code = parseInt(weatherCode);

  if (code >= 200 && code < 300) {
    // Trovoada
    return "linear-gradient(135deg, #0f0c29, #302b63, #24243e)";
  } else if (code >= 300 && code < 600) {
    // Chuva / garoa
    return "linear-gradient(135deg, #2c3e50, #3498db)";
  } else if (code >= 600 && code < 700) {
    // Neve
    return "linear-gradient(135deg, #e0eafc, #cfdef3)";
  } else if (code >= 700 && code < 800) {
    // Névoa / neblina
    return "linear-gradient(135deg, #606c88, #3f4c6b)";
  } else if (code === 800) {
    // Céu limpo
    return "linear-gradient(135deg, #0f2027, #203a43, #2c5364)";
  } else {
    // Nublado
    return "linear-gradient(135deg, #2d3436, #636e72)";
  }
}

// Retorna emoji correspondente ao ícone da API
export function getWeatherEmoji(icon) {
  const map = {
    "01d": "☀️", "01n": "🌙",
    "02d": "⛅", "02n": "⛅",
    "03d": "☁️", "03n": "☁️",
    "04d": "☁️", "04n": "☁️",
    "09d": "🌧️", "09n": "🌧️",
    "10d": "🌦️", "10n": "🌧️",
    "11d": "⛈️", "11n": "⛈️",
    "13d": "❄️", "13n": "❄️",
    "50d": "🌫️", "50n": "🌫️",
  };
  return map[icon] || "🌡️";
}