export interface Medicion {
    periodo: string;
    resultado: number;
    [key: string]: string | number;
}

export interface Indicador {
    id: number;
    nombre: string;
    descripcion: string;
    meta_alcanzar: number;
    meta_ambiciosa: number;
    direccion: "Minimizar" | "Maximizar";
    frecuencia: "Trimestral" | "Mensual";
    unidad: string;
    mediciones: Medicion[];
}

export interface DashboardData {
    indicadores: Indicador[];
}

export type EstadoIndicador = "excelente" | "bueno" | "atencion" | "critico";

export interface IndicadorStats {
    promedio: number;
    tendencia: "subiendo" | "bajando" | "estable";
    cumpleMeta: boolean;
    estado: EstadoIndicador;
}