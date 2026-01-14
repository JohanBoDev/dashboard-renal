import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { Indicador } from "../types";
import {
  obtenerEstadisticas,
  formatearPorcentaje,
  obtenerColorEstado,
  obtenerColorTendencia,
} from "../utils/calculations";

interface KPICardProps {
  indicador: Indicador;
  onClick?: () => void;
}

export const KPICard: React.FC<KPICardProps> = ({ indicador, onClick }) => {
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

  const estadoTexto: Record<string, string> = {
    excelente: "Excelente",
    bueno: "Bueno",
    atencion: "Atención",
    critico: "Crítico",
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all cursor-pointer border-l-4 border-renal-navy"
      onClick={onClick}
    >
      {/* Header con indicador de estado */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-renal-navy mb-1">
            {indicador.nombre}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold" style={{ color: colorEstado }}>
              {formatearPorcentaje(stats.promedio)}
            </span>
            <span
              className="text-xs font-medium px-2 py-1 rounded-full"
              style={{
                backgroundColor: `${colorEstado}20`,
                color: colorEstado,
              }}
            >
              {estadoTexto[stats.estado]}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <TrendIcon size={24} style={{ color: colorTendencia }} />
          <span className="text-xs text-gray-500 capitalize">
            {stats.tendencia}
          </span>
        </div>
      </div>

      {/* Metas */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Meta a Alcanzar:</span>
          <span className="font-medium text-renal-darkgold">
            {formatearPorcentaje(indicador.meta_alcanzar)}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Meta Ambiciosa:</span>
          <span className="font-medium text-renal-blue">
            {formatearPorcentaje(indicador.meta_ambiciosa)}
          </span>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <div
          className="h-2 rounded-full transition-all"
          style={{
            width: `${Math.min(
              (stats.promedio / indicador.meta_ambiciosa) * 100,
              100
            )}%`,
            backgroundColor: colorEstado,
          }}
        />
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center text-xs text-gray-500 mt-4">
        <span className="flex items-center gap-1">
          {indicador.direccion === "Minimizar" ? "↓" : "↑"}{" "}
          {indicador.direccion}
        </span>
        <span className="bg-renal-navy text-white px-2 py-1 rounded">
          {indicador.frecuencia}
        </span>
      </div>
    </div>
  );
};
