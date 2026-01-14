import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Minus,
  Target,
  Award,
} from "lucide-react";
import type { Indicador } from "../../types";
import { TendenciaChart } from "../TendenciaChart";
import {
  obtenerEstadisticas,
  formatearPorcentaje,
  obtenerColorEstado,
  obtenerColorTendencia,
} from "../../utils/calculations";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface DashboardIndividualProps {
  indicador: Indicador;
  onBack: () => void;
}

export const DashboardIndividual: React.FC<DashboardIndividualProps> = ({
  indicador,
  onBack,
}) => {
  const stats = obtenerEstadisticas(indicador);
  const colorEstado = obtenerColorEstado(stats.estado);
  const colorTendencia = obtenerColorTendencia(
    stats.tendencia,
    indicador.direccion
  );

  const TrendIcon =
    stats.tendencia === "subiendo"
      ? TrendingUp
      : stats.tendencia === "bajando"
      ? TrendingDown
      : Minus;

  // Datos para gráfico de barras
  const dataBarras = indicador.mediciones.map((m) => ({
    periodo: m.periodo,
    resultado: m.resultado * 100,
  }));

  // Obtener colores para cada barra según cumplimiento
  const getBarColor = (resultado: number) => {
    const valor = resultado / 100;
    if (indicador.direccion === "Minimizar") {
      if (valor <= indicador.meta_ambiciosa) return "#10b981";
      if (valor <= indicador.meta_alcanzar) return "#3b82f6";
      if (valor <= indicador.meta_alcanzar * 1.2) return "#fbbf24";
      return "#ef4444";
    } else {
      if (valor >= indicador.meta_ambiciosa) return "#10b981";
      if (valor >= indicador.meta_alcanzar) return "#3b82f6";
      if (valor >= indicador.meta_alcanzar * 0.8) return "#fbbf24";
      return "#ef4444";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header con botón de regreso */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-renal-navy text-white rounded-lg hover:bg-renal-blue transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Volver al Dashboard General</span>
        </button>
      </div>

      {/* Título y descripción */}
      <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-renal-navy">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-renal-navy mb-2">
              {indicador.nombre}
            </h1>
            <p className="text-gray-600 mb-4">{indicador.descripcion}</p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-renal-blue text-white rounded-full text-sm font-medium">
                <Target size={16} />
                {indicador.frecuencia}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-renal-gold text-white rounded-full text-sm font-medium">
                {indicador.direccion === "Minimizar" ? "↓" : "↑"}{" "}
                {indicador.direccion}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-renal-navy">
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-lg"
              style={{ backgroundColor: `${colorEstado}20` }}
            >
              <Award size={24} style={{ color: colorEstado }} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Promedio</p>
              <p className="text-2xl font-bold" style={{ color: colorEstado }}>
                {formatearPorcentaje(stats.promedio)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-renal-darkgold">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-amber-100">
              <Target size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Meta a Alcanzar</p>
              <p className="text-2xl font-bold text-amber-600">
                {formatearPorcentaje(indicador.meta_alcanzar)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-renal-blue">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100">
              <Award size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Meta Ambiciosa</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatearPorcentaje(indicador.meta_ambiciosa)}
              </p>
            </div>
          </div>
        </div>

        <div
          className="bg-white rounded-lg shadow-md p-6 border-l-4"
          style={{ borderColor: colorTendencia }}
        >
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-lg"
              style={{ backgroundColor: `${colorTendencia}20` }}
            >
              <TrendIcon size={24} style={{ color: colorTendencia }} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Tendencia</p>
              <p
                className="text-2xl font-bold capitalize"
                style={{ color: colorTendencia }}
              >
                {stats.tendencia}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de línea de tendencia */}
      <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-renal-navy">
        <h2 className="text-xl font-bold text-renal-navy mb-4">
          Evolución del Indicador
        </h2>
        <TendenciaChart indicador={indicador} />
      </div>

      {/* Gráfico de barras por periodo */}
      <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-renal-gold">
        <h2 className="text-xl font-bold text-renal-navy mb-4">
          Comparativo por Periodo
        </h2>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={dataBarras}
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
                  value !== undefined
                    ? [`${value.toFixed(2)}%`, "Resultado"]
                    : ["N/A", "Resultado"]
                }
                contentStyle={{
                  backgroundColor: "white",
                  border: "2px solid #1e3a8a",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="resultado" radius={[8, 8, 0, 0]}>
                {dataBarras.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={getBarColor(entry.resultado)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabla de datos detallados */}
      <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-renal-blue">
        <h2 className="text-xl font-bold text-renal-navy mb-4">
          Datos Detallados
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-renal-navy">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Periodo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Resultado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Estado
                </th>
                {Object.keys(indicador.mediciones[0])
                  .filter((k) => k !== "periodo" && k !== "resultado")
                  .map((key) => (
                    <th
                      key={key}
                      className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider"
                    >
                      {key.replace(/_/g, " ")}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {indicador.mediciones.map((medicion, idx) => {
                const cumple =
                  indicador.direccion === "Minimizar"
                    ? medicion.resultado <= indicador.meta_alcanzar
                    : medicion.resultado >= indicador.meta_alcanzar;

                return (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-renal-navy">
                      {medicion.periodo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                      {formatearPorcentaje(medicion.resultado)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          cumple
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {cumple ? "Cumple" : "No Cumple"}
                      </span>
                    </td>
                    {Object.keys(medicion)
                      .filter((k) => k !== "periodo" && k !== "resultado")
                      .map((key) => (
                        <td
                          key={key}
                          className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                        >
                          {typeof medicion[key] === "number" &&
                          medicion[key] < 1 &&
                          medicion[key] > 0
                            ? formatearPorcentaje(medicion[key] as number)
                            : String(medicion[key])}
                        </td>
                      ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
