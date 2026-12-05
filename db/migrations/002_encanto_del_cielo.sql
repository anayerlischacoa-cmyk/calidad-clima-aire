-- Migración 002 · Modelo de datos Encanto del cielo (H10.2)

CREATE TABLE IF NOT EXISTS ubicacion (
    id          integer          GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre      text             NOT NULL,
    pais        text             NOT NULL,
    latitud     double precision NOT NULL CHECK (latitud BETWEEN -90 AND 90),
    longitud    double precision NOT NULL CHECK (longitud BETWEEN -180 AND 180),
    UNIQUE (nombre, pais)
);

CREATE TABLE IF NOT EXISTS ubicacion_favorita (
    id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ubicacion_id integer     NOT NULL REFERENCES ubicacion(id) ON DELETE CASCADE,
    agregado_en  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (ubicacion_id)
);

CREATE TABLE IF NOT EXISTS registro_clima (
    id                  integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ubicacion_id        integer     NOT NULL REFERENCES ubicacion(id) ON DELETE CASCADE,
    temperatura_c       real        NOT NULL CHECK (temperatura_c BETWEEN -90 AND 65),
    sensacion_termica_c real,
    humedad_pct         integer     NOT NULL CHECK (humedad_pct BETWEEN 0 AND 100),
    viento_kmh          real        NOT NULL CHECK (viento_kmh >= 0),
    registrado_en       timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS calidad_aire (
    id            integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ubicacion_id  integer     NOT NULL REFERENCES ubicacion(id) ON DELETE CASCADE,
    aqi           integer     NOT NULL CHECK (aqi BETWEEN 0 AND 500),
    pm25          real        NOT NULL CHECK (pm25 >= 0),
    pm10          real        NOT NULL CHECK (pm10 >= 0),
    o3            real        NOT NULL CHECK (o3 >= 0),
    no2           real        NOT NULL CHECK (no2 >= 0),
    registrado_en timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS alerta_ambiental (
    id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ubicacion_id integer     NOT NULL REFERENCES ubicacion(id) ON DELETE CASCADE,
    nivel        text        NOT NULL CHECK (nivel IN ('bajo', 'moderado', 'alto', 'critico')),
    mensaje      text        NOT NULL,
    creada_en    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS etiqueta (
    id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre    text    NOT NULL UNIQUE,
    categoria text    NOT NULL
);

CREATE TABLE IF NOT EXISTS ubicacion_etiqueta (
    id           integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    ubicacion_id integer     NOT NULL REFERENCES ubicacion(id) ON DELETE CASCADE,
    etiqueta_id  integer     NOT NULL REFERENCES etiqueta(id) ON DELETE CASCADE,
    asignada_en  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (ubicacion_id, etiqueta_id)
);