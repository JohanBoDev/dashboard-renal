import type { Indicador, IndicadorStats, EstadoIndicador } from "../types";

export const calcularPromedio = (valores: number[]): number => {
    if (valores.length === 0) return 0;
    return valores.reduce((sum, val) => sum + val, 0) / valores.length;
};

export const calcularTendencia = (valores: number[]): "subiendo" | "bajando" | "estable" => {
    if (valores.length < 2) return "estable";

    const ultimoValor = valores[valores.length - 1];
    const penultimoValor = valores[valores.length - 2];
    const diferencia = ultimoValor - penultimoValor;

    if (Math.abs(diferencia) < 0.01) return "estable";
    return diferencia > 0 ? "subiendo" : "bajando";
};

export const determinarEstadoIndicador = (
    indicador: Indicador,
    promedioResultado: number
): EstadoIndicador => {
    const { direccion, meta_alcanzar, meta_ambiciosa } = indicador;

    if (direccion === "Minimizar") {
        if (promedioResultado <= meta_ambiciosa) return "excelente";
        if (promedioResultado <= meta_alcanzar) return "bueno";
        if (promedioResultado <= meta_alcanzar * 1.2) return "atencion";
        return "critico";
    } else {
        if (promedioResultado >= meta_ambiciosa) return "excelente";
        if (promedioResultado >= meta_alcanzar) return "bueno";
        if (promedioResultado >= meta_alcanzar * 0.8) return "atencion";
        return "critico";
    }
};

export const evaluarCumplimientoMeta = (
    indicador: Indicador,
    resultado: number
): boolean => {
    const { direccion, meta_alcanzar } = indicador;

    if (direccion === "Minimizar") {
        return resultado <= meta_alcanzar;
    } else {
        return resultado >= meta_alcanzar;
    }
};

export const obtenerEstadisticas = (indicador: Indicador): IndicadorStats => {
    const resultados = indicador.mediciones.map(m => m.resultado);
    const promedio = calcularPromedio(resultados);
    const tendencia = calcularTendencia(resultados);
    const cumpleMeta = evaluarCumplimientoMeta(indicador, promedio);
    const estado = determinarEstadoIndicador(indicador, promedio);

    return {
        promedio,
        tendencia,
        cumpleMeta,
        estado
    };
};

export const formatearPorcentaje = (valor: number): string => {
    return `${(valor * 100).toFixed(2)}%`;
};

export const obtenerColorEstado = (estado: EstadoIndicador): string => {
    const colores = {
        excelente: "#10b981",
        bueno: "#3b82f6",
        atencion: "#f59e0b",
        critico: "#ef4444"
    };
    return colores[estado];
};

export const obtenerColorTendencia = (
    tendencia: "subiendo" | "bajando" | "estable",
    direccion: "Minimizar" | "Maximizar"
): string => {
    if (tendencia === "estable") return "#6b7280";

    if (direccion === "Minimizar") {
        return tendencia === "bajando" ? "#10b981" : "#ef4444";
    } else {
        return tendencia === "subiendo" ? "#10b981" : "#ef4444";
    }
};