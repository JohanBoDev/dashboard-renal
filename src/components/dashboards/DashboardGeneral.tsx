import { useState } from "react";
import { BarChart3, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import type { Indicador } from "../../types";
import { KPICard } from "../KPICard";
import { obtenerEstadisticas } from "../../utils/calculations";

interface DashboardGeneralProps {
  indicadores: Indicador[];
  onIndicadorClick: (indicador: Indicador) => void;
}

export const DashboardGeneral: React.FC<DashboardGeneralProps> = ({
  indicadores,
  onIndicadorClick,
}) => {
  const [filtro, setFiltro] = useState<"todos" | "cumple" | "noCumple">(
    "todos"
  );

  // Calcular estadísticas generales
  const totalIndicadores = indicadores.length;
  const indicadoresCumplen = indicadores.filter((ind) => {
    const stats = obtenerEstadisticas(ind);
    return stats.cumpleMeta;
  }).length;
  const indicadoresNoCumplen = totalIndicadores - indicadoresCumplen;
  const tasaCumplimiento = (indicadoresCumplen / totalIndicadores) * 100;

  // Filtrar indicadores
  const indicadoresFiltrados = indicadores.filter((ind) => {
    if (filtro === "todos") return true;
    const stats = obtenerEstadisticas(ind);
    return filtro === "cumple" ? stats.cumpleMeta : !stats.cumpleMeta;
  });

  return (
    <div className="space-y-6">
      {/* Header con Logo */}
      <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-renal-navy">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-renal-navy flex items-center gap-3">
              <BarChart3 size={32} className="text-renal-blue" />
              Dashboard Gestión Humana 2025
            </h1>
            <p className="text-gray-600 mt-2">
              Monitoreo de indicadores de desempeño del área de Gestión Humana
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards con colores corporativos */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-renal-navy to-renal-blue text-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Indicadores</p>
              <p className="text-3xl font-bold">{totalIndicadores}</p>
            </div>
            <BarChart3 size={40} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Cumpliendo Meta</p>
              <p className="text-3xl font-bold">{indicadoresCumplen}</p>
            </div>
            <CheckCircle2 size={40} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm">No Cumplen Meta</p>
              <p className="text-3xl font-bold">{indicadoresNoCumplen}</p>
            </div>
            <AlertCircle size={40} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-renal-gold to-renal-darkgold text-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm">Tasa de Cumplimiento</p>
              <p className="text-3xl font-bold">
                {tasaCumplimiento.toFixed(0)}%
              </p>
            </div>
            <TrendingUp size={40} className="opacity-80" />
          </div>
        </div>
      </div>

      {/* Filtros con colores corporativos */}
      <div className="flex gap-3">
        <button
          onClick={() => setFiltro("todos")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filtro === "todos"
              ? "bg-renal-navy text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Todos ({totalIndicadores})
        </button>
        <button
          onClick={() => setFiltro("cumple")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filtro === "cumple"
              ? "bg-green-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Cumpliendo ({indicadoresCumplen})
        </button>
        <button
          onClick={() => setFiltro("noCumple")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filtro === "noCumple"
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          No Cumpliendo ({indicadoresNoCumplen})
        </button>
      </div>

      {/* Grid de indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {indicadoresFiltrados.map((indicador) => (
          <KPICard
            key={indicador.id}
            indicador={indicador}
            onClick={() => onIndicadorClick(indicador)}
          />
        ))}
      </div>
    </div>
  );
};
