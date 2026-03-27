# Crypto Dash 🚀

A cryptocurrency dashboard SPA built as part of [Brad Traversy's React course](https://www.udemy.com/user/brad-traversy/), with additional improvements added as a personal learning exercise.

![Crypto Dash Screenshot](./screenshot/crypto-screenshot.png)

## Live Demo

[View on Netlify](#) <!-- replace with your URL -->

---

## About

This project was originally developed following Brad Traversy's React tutorial. After completing the course version, I refactored the data fetching layer to use **TanStack Query**, replacing the manual `useEffect` + `useState` pattern throughout the app.

The goal was to practice integrating a real-world data fetching library into an existing codebase — a common task in professional React development.

---

## Features

- 📈 Live cryptocurrency data via the [CoinGecko API](https://www.coingecko.com/en/api)
- 🔍 Filter coins by name or symbol
- 🔢 Adjustable coin limit (5, 10, 20, 50, 100)
- 📊 Sort by market cap, price, or 24h change
- 📉 7-day price chart on each coin's detail page (Chart.js)
- ⚡ Client-side caching with TanStack Query (5-minute stale time)

---

## Personal Improvements Over the Course Version

| Area                  | Change                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| Data fetching         | Replaced `useEffect` + `useState` with **TanStack Query** (`useQuery`) across all three fetch points |
| Caching               | Configured `staleTime: 5 minutes` and `retry: 1` globally via `QueryClient`                          |
| Environment variables | Moved API URL and API key to `.env` using Vite's `import.meta.env`                                   |
| Bug fixes             | Fixed incorrect `case` labels in sort switch, className typos, and `error.message` rendering         |
| DX                    | Added React Query Devtools for cache inspection during development                                   |

---

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) — via Vite template
- [Vite 6](https://vitejs.dev/)
- [TanStack Query v5](https://tanstack.com/query/latest)
- [React Router v7](https://reactrouter.com/)
- [Chart.js](https://www.chartjs.org/) + [react-chartjs-2](https://react-chartjs-2.js.org/)
- [CoinGecko API](https://www.coingecko.com/en/api)
- Deployed on [Netlify](https://www.netlify.com/)

---

## Getting Started

### Prerequisites

- Node.js 18+
- A free [CoinGecko API key](https://www.coingecko.com/en/api)

### Installation

```bash
git clone https://github.com/Pedro-Vercesi/crypto-dash.git
cd crypto-dash
npm install
```

### Environment Variables

Create a `.env` file in the root of the project based on `.env.example`:

```dotenv
VITE_COINS_API_URL=https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd
VITE_COIN_API_URL=https://api.coingecko.com/api/v3/coins
VITE_COINS_API_KEY=your_api_key_here
```

### Run locally

```bash
npm run dev
```

---

## Original Course

This project is based on Brad Traversy's React course. All credit for the original architecture and design goes to him.
