import { useState } from "react";
import { DashboardGeneral } from "./components/dashboards/DashboardGeneral";
import { DashboardIndividual } from "./components/dashboards/DashboardIndividual";
import type { Indicador } from "./types";
import dashboardData from "./datos/datos_dashboard.json";

function App() {
  const [indicadorSeleccionado, setIndicadorSeleccionado] =
    useState<Indicador | null>(null);
  const indicadores = dashboardData.indicadores as Indicador[];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {indicadorSeleccionado ? (
          <DashboardIndividual
            indicador={indicadorSeleccionado}
            onBack={() => setIndicadorSeleccionado(null)}
          />
        ) : (
          <DashboardGeneral
            indicadores={indicadores}
            onIndicadorClick={setIndicadorSeleccionado}
          />
        )}
      </div>
    </div>
  );
}

export default App;
