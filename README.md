# Crypto Dash

A simple cryptocurrency dashboard built with **React**.  
This project was developed as part of the _Modern React Projects_ course by [Brad Traversy](https://www.traversymedia.com/).

## 🚀 Features

- Browse the top cryptocurrencies by market cap.
- Search coins by name or symbol.
- View detailed information for each coin.
- Interactive price chart (7-day history) using **Chart.js**.
- Loading spinners and error handling.
- Responsive design.

## 🛠️ Tech Stack

- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Chart.js](https://www.chartjs.org/) with `react-chartjs-2`
- [React Spinners](https://www.davidhu.io/react-spinners/)
- [CoinGecko API](https://www.coingecko.com/en/api)

## 📦 Installation

Clone the repository and install dependencies:

```bash
git clone git@github.com:Pedro-Vercesi/crypto-dash.git
cd crypto-dash
npm install
```

Create a `.env` file in the project root:
VITE_COINS_API_URL= "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
VITE_COIN_API_URL= "https://api.coingecko.com/api/v3/coins"
