export type NivelAlerta = 'bajo' | 'moderado' | 'alto' | 'critico';

export interface AlertaAmbiental {
  id: number;
  ubicacion_id: number;
  nivel: NivelAlerta;
  mensaje: string;
  creada_en: string;
}
