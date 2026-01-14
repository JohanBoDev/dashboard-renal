import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { Indicador } from "../types";

interface TendenciaChartProps {
  indicador: Indicador;
}

export const TendenciaChart: React.FC<TendenciaChartProps> = ({
  indicador,
}) => {
  const data = indicador.mediciones.map((m) => ({
    periodo: m.periodo,
    resultado: m.resultado * 100,
    metaAlcanzar: indicador.meta_alcanzar * 100,
    metaAmbiciosa: indicador.meta_ambiciosa * 100,
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="periodo"
            stroke="#1e3a8a"
            style={{ fontSize: "12px", fontWeight: 600 }}
          />
          <YAxis
            stroke="#1e3a8a"
            style={{ fontSize: "12px", fontWeight: 600 }}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            formatter={(value: number | undefined) =>
              value !== undefined ? `${value.toFixed(2)}%` : "N/A"
            }
            contentStyle={{
              backgroundColor: "white",
              border: "2px solid #1e3a8a",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <ReferenceLine
            y={indicador.meta_alcanzar * 100}
            stroke="#f59e0b"
            strokeDasharray="5 5"
            strokeWidth={2}
            label={{
              value: "Meta a Alcanzar",
              position: "right",
              fill: "#f59e0b",
              fontSize: 12,
              fontWeight: "bold",
            }}
          />
          <ReferenceLine
            y={indicador.meta_ambiciosa * 100}
            stroke="#3b82f6"
            strokeDasharray="5 5"
            strokeWidth={2}
            label={{
              value: "Meta Ambiciosa",
              position: "right",
              fill: "#3b82f6",
              fontSize: 12,
              fontWeight: "bold",
            }}
          />
          <Line
            type="monotone"
            dataKey="resultado"
            stroke="#1e3a8a"
            strokeWidth={3}
            name="Resultado"
            dot={{ fill: "#fbbf24", strokeWidth: 2, r: 6, stroke: "#1e3a8a" }}
            activeDot={{ r: 8, fill: "#fbbf24" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
