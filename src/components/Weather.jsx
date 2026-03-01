import { useState, useCallback } from "react";

// Importa as funções de comunicação com a API
import { fetchWeatherByCity, fetchWeatherByCoords, processForecast } from "../services/weatherapi";

// Importa os utilitários de formatação e estilo
import { formatDate, getWeatherEmoji } from "../data/helpers";

// Importa os estilos
import "../styles/Weather.css";

export default function Weather() {

  // Estado do campo de busca
  const [city, setCity] = useState("");

  // Estado dos dados do clima atual
  const [current, setCurrent] = useState(null);

  // Estado da previsão dos próximos dias
  const [forecast, setForecast] = useState([]);

  // Estado de loading
  const [loading, setLoading] = useState(false);

  // Estado de erro
  const [error, setError] = useState(null);

  // Processa e salva os dados retornados pela API
  const handleData = useCallback(({ current, forecast }) => {
    setCurrent(current);
    setForecast(processForecast(forecast));
    setError(null);
  }, []);

  // Busca pelo nome da cidade digitada
  const handleSearch = useCallback(async () => {
    if (!city.trim()) {
      setError("Digite o nome de uma cidade.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherByCity(city.trim());
      handleData(data);
    } catch (e) {
      setError(e.message);
      setCurrent(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  }, [city, handleData]);

  // Busca usando a localização atual do navegador (GPS)
  const handleLocation = useCallback(() => {
    // Verifica se o navegador suporta geolocalização
    if (!navigator.geolocation) {
      setError("Seu navegador não suporta geolocalização.");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      // Sucesso: recebe as coordenadas e busca o clima
      async ({ coords }) => {
        try {
          const data = await fetchWeatherByCoords(coords.latitude, coords.longitude);
          handleData(data);
          // Atualiza o campo de busca com o nome da cidade encontrada
          setCurrent((prev) => {
            if (data.current?.name) setCity(data.current.name);
            return prev;
          });
        } catch (e) {
          setError(e.message);
        } finally {
          setLoading(false);
        }
      },
      // Erro: usuário negou a permissão ou outro problema
      () => {
        setError("Permissão de localização negada.");
        setLoading(false);
      }
    );
  }, [handleData]);

  // Permite buscar pressionando Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // Pega o código do clima para definir o gradiente de fundo
  const weatherCode = current?.weather?.[0]?.id;
  const emoji = getWeatherEmoji(current?.weather?.[0]?.icon);

  return (
    <div className="app">

      {/* Título do app */}
      <div className="header">
        <span className="app-title">Previsão do <em>Tempo</em></span>
      </div>

      {/* Barra de busca */}
      <div className="search-bar">
        <input
          className="search-input"
          type="text"
          placeholder="Digite uma cidade..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn" onClick={handleSearch} disabled={loading}>
          BUSCAR
        </button>
        {/* Botão de localização atual */}
        <button
          className="btn btn-location"
          onClick={handleLocation}
          disabled={loading}
          title="Usar minha localização"
        >
          📍
        </button>
      </div>

      {/* Estado de loading */}
      {loading && <p className="loading">Buscando...</p>}

      {/* Mensagem de erro */}
      {error && !loading && <p className="error-msg">{error}</p>}

      {/* Card com dados do clima atual */}
      {current && !loading && (
        <div className="weather-card">

          {/* Nome da cidade e descrição */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <h1 className="city-name">{current.name}, {current.sys.country}</h1>
              <p className="weather-desc">{current.weather[0].description}</p>
            </div>
            <span className="weather-emoji">{emoji}</span>
          </div>

          {/* Temperatura atual e sensação térmica */}
          <div className="temp-row">
            <span className="temp-main">{Math.round(current.main.temp)}°</span>
            <div className="temp-feels">
              <span className="temp-feels-label">Sensação</span>
              <span className="temp-feels-value">{Math.round(current.main.feels_like)}°</span>
            </div>
          </div>

          {/* Previsão dos próximos dias */}
          {forecast.length > 0 && (
            <>
              <p className="forecast-title">Próximos dias</p>
              <div className="forecast-grid">
                {forecast.map((day) => (
                  <div key={day.date} className="forecast-day">
                    <span className="forecast-date">{formatDate(day.date)}</span>
                    <span className="forecast-emoji">{getWeatherEmoji(day.icon)}</span>
                    <span className="forecast-temp">{day.temp}°</span>
                    <span className="forecast-feels">ST {day.feels_like}°</span>
                  </div>
                ))}
              </div>
            </>
          )}

        </div>
      )}

      {/* Estado inicial — nenhuma busca feita ainda */}
      {!current && !loading && !error && (
        <p className="placeholder">Digite uma cidade ou use sua localização 📍</p>
      )}

    </div>
  );
}