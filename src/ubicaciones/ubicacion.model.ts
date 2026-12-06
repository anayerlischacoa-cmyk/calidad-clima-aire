// Define los tipos de dominio para el módulo de ubicaciones.
export interface Ubicacion {
  id: number;
  nombre: string;
  pais: string;
  latitud: number;
  longitud: number;
}

export interface CrearUbicacionInput {
  nombre: string;
  pais: string;
  latitud: number;
  longitud: number;
}

export interface ActualizarUbicacionInput {
  nombre: string;
  pais: string;
  latitud: number;
  longitud: number;
}
