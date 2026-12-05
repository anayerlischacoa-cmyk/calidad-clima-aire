export interface RegistroClima {
  id: number;
  ubicacion_id: number;
  temperatura_c: number;
  sensacion_termica_c: number;
  humedad_pct: number;
  viento_kmh: number;
  registrado_en: string;
}
