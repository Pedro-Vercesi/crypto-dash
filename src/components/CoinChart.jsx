import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
} from "chart.js";
import "chartjs-adapter-date-fns";
import { useQuery } from "@tanstack/react-query";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
);

const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinChart = ({ coinId }) => {
  const { data: chartData, isLoading } = useQuery({
    queryKey: ["coinchart", coinId],
    queryFn: async () => {
      const res = await fetch(
        `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`,
      );

      if (!res.ok) throw new Error("Coin not found");

      const data = await res.json();

      const prices = data.prices.map((price) => ({
        x: price[0], // timestamp
        y: price[1], // price
      }));

      return {
        datasets: [
          {
            label: "Price (USD)",
            data: prices,
            fill: true,
            borderColor: "#007bff",
            backgroundColor: "rgba(0,123,255,0.1)",
            pointRadius: 0,
            tension: 0.3,
          },
        ],
      };
    },
  });

  if (isLoading) return <p>Loading chart...</p>;

  return (
    <div style={{ marginTop: "30px" }}>
      <Line
        data={chartData}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            tooltip: { mode: "index", intersect: false },
          },
          scales: {
            x: {
              type: "time",
              time: {
                unit: "day",
              },
              ticks: {
                autoSkip: true,
                maxTicksLimit: 7,
              },
            },
            y: {
              ticks: {
                callback: (value) => `$${value.toLocaleString()}`,
              },
            },
          },
        }}
      />
    </div>
  );
};

export default CoinChart;
