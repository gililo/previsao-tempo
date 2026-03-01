# 🌤️ Previsão do Tempo

Previsão do tempo em tempo real com React, suportando busca por cidade e localização GPS, consumindo a OpenWeatherMap API.

🔗 **[Ver demo ao vivo](https://previsao-tempo-black-and-yellow.vercel.app)**

## 📸 Preview

![alt text](image.png)

## ✨ Funcionalidades

- Busca de clima por nome de cidade
- Detecção automática de localização via GPS
- Exibe temperatura atual e sensação térmica
- Previsão dos próximos 5 dias
- Fundo dinâmico que muda conforme o clima

## 🛠️ Tecnologias

- [React](https://reactjs.org/)
- [OpenWeatherMap API](https://openweathermap.org/api) — dados meteorológicos em tempo real

## 📁 Estrutura do projeto

```
src/
├── components/
│   └── Weather.jsx     # Componente principal
├── data/
│   └── helpers.js      # Utilitários de formatação e estilo
├── services/
│   └── api.js          # Comunicação com a API
├── styles/
│   └── Weather.css     # Estilos
└── App.js
```

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/gililo/previsao-tempo.git

# Entre na pasta
cd previsao-tempo

# Instale as dependências
npm install
```

Crie um arquivo `.env.local` na raiz do projeto:

```
REACT_APP_WEATHER_KEY=sua_chave_aqui
```

Obtenha sua chave gratuita em [openweathermap.org](https://openweathermap.org).

```bash
# Rode o projeto
npm start
```

O app abrirá em `http://localhost:3000`.


## 👤 Autor

Feito por [gililo](https://github.com/gililo)