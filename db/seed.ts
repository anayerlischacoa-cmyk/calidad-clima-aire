// Datos de prueba (historia H10.3). Ejecuta: npm run seed
//
// Carga ubicaciones reales, etiquetas (relación N:M), favoritos, alertas y
// 10.000 registros históricos deterministas de clima y calidad del aire usando
// generate_series de PostgreSQL.
import pg from 'pg';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Falta DATABASE_URL. Copia .env.example a .env.');
  process.exit(1);
}

const TOTAL_REGISTROS = 10_000;
const client = new pg.Client({ connectionString: url });
await client.connect();

try {
  await client.query('BEGIN');

  await client.query(`
    TRUNCATE TABLE
      ubicacion_etiqueta,
      etiqueta,
      alerta_ambiental,
      calidad_aire,
      registro_clima,
      ubicacion_favorita,
      ubicacion
    RESTART IDENTITY CASCADE
  `);

  await client.query(`
    INSERT INTO ubicacion (nombre, pais, latitud, longitud) VALUES
      ('Ocumare del Tuy', 'Venezuela', 10.1182, -66.7751),
      ('Caracas', 'Venezuela', 10.4806, -66.9036),
      ('Maracaibo', 'Venezuela', 10.6427, -71.6125),
      ('Valencia', 'Venezuela', 10.1620, -68.0077),
      ('Barquisimeto', 'Venezuela', 10.0678, -69.3474),
      ('Mérida', 'Venezuela', 8.5897, -71.1561),
      ('Ciudad Guayana', 'Venezuela', 8.3512, -62.6410),
      ('Porlamar', 'Venezuela', 10.9577, -63.8697),
      ('Bogotá', 'Colombia', 4.7110, -74.0721),
      ('Madrid', 'España', 40.4168, -3.7038)
  `);

  await client.query(`
    INSERT INTO ubicacion_favorita (ubicacion_id, agregado_en) VALUES
      (1, TIMESTAMPTZ '2026-11-01 08:00:00+00'),
      (2, TIMESTAMPTZ '2026-11-01 08:05:00+00'),
      (6, TIMESTAMPTZ '2026-11-01 08:10:00+00'),
      (8, TIMESTAMPTZ '2026-11-01 08:15:00+00')
  `);

  await client.query(`
    INSERT INTO etiqueta (nombre, categoria) VALUES
      ('Zona Urbana', 'entorno'),
      ('Costa y Brisa', 'geografia'),
      ('Alta Montaña', 'geografia'),
      ('Monitoreo Prioritario', 'operacion'),
      ('Actividad Industrial', 'emisiones'),
      ('Clima Tropical', 'clima')
  `);

  await client.query(`
    INSERT INTO ubicacion_etiqueta (ubicacion_id, etiqueta_id, asignada_en) VALUES
      (1, 1, TIMESTAMPTZ '2026-11-01 09:00:00+00'),
      (1, 4, TIMESTAMPTZ '2026-11-01 09:00:00+00'),
      (1, 6, TIMESTAMPTZ '2026-11-01 09:00:00+00'),
      (2, 1, TIMESTAMPTZ '2026-11-01 09:05:00+00'),
      (2, 4, TIMESTAMPTZ '2026-11-01 09:05:00+00'),
      (3, 2, TIMESTAMPTZ '2026-11-01 09:10:00+00'),
      (3, 5, TIMESTAMPTZ '2026-11-01 09:10:00+00'),
      (4, 1, TIMESTAMPTZ '2026-11-01 09:15:00+00'),
      (4, 5, TIMESTAMPTZ '2026-11-01 09:15:00+00'),
      (6, 3, TIMESTAMPTZ '2026-11-01 09:20:00+00'),
      (7, 5, TIMESTAMPTZ '2026-11-01 09:25:00+00'),
      (8, 2, TIMESTAMPTZ '2026-11-01 09:30:00+00'),
      (8, 6, TIMESTAMPTZ '2026-11-01 09:30:00+00'),
      (9, 1, TIMESTAMPTZ '2026-11-01 09:35:00+00'),
      (9, 3, TIMESTAMPTZ '2026-11-01 09:35:00+00'),
      (10, 1, TIMESTAMPTZ '2026-11-01 09:40:00+00')
  `);

  await client.query(
    `INSERT INTO registro_clima (
       ubicacion_id,
       temperatura_c,
       sensacion_termica_c,
       humedad_pct,
       viento_kmh,
       registrado_en
     )
     SELECT
       ((n - 1) % 10) + 1 AS ubicacion_id,
       ROUND((16 + ((n * 7) % 21) + ((n % 10) * 0.1))::numeric, 1)::real AS temperatura_c,
       ROUND((17 + ((n * 7) % 22) + ((n % 10) * 0.1))::numeric, 1)::real AS sensacion_termica_c,
       45 + ((n * 13) % 51) AS humedad_pct,
       ROUND((3 + ((n * 11) % 32) + ((n % 5) * 0.2))::numeric, 1)::real AS viento_kmh,
       TIMESTAMPTZ '2026-12-01 00:00:00+00' - (n || ' minutes')::interval AS registrado_en
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_REGISTROS],
  );

  await client.query(
    `INSERT INTO calidad_aire (
       ubicacion_id,
       aqi,
       pm25,
       pm10,
       o3,
       no2,
       registrado_en
     )
     SELECT
       ((n - 1) % 10) + 1 AS ubicacion_id,
       18 + ((n * 17) % 165) AS aqi,
       ROUND((4.5 + ((n * 19) % 75) + ((n % 10) * 0.1))::numeric, 1)::real AS pm25,
       ROUND((10.0 + ((n * 23) % 120) + ((n % 10) * 0.1))::numeric, 1)::real AS pm10,
       ROUND((12.0 + ((n * 29) % 90) + ((n % 10) * 0.1))::numeric, 1)::real AS o3,
       ROUND((8.0 + ((n * 31) % 65) + ((n % 10) * 0.1))::numeric, 1)::real AS no2,
       TIMESTAMPTZ '2026-12-01 00:00:00+00' - (n || ' minutes')::interval AS registrado_en
     FROM generate_series(1, $1::int) AS n`,
    [TOTAL_REGISTROS],
  );

  await client.query(`
    INSERT INTO alerta_ambiental (ubicacion_id, nivel, mensaje, creada_en)
    SELECT
      ((n - 1) % 10) + 1 AS ubicacion_id,
      CASE (n % 4)
        WHEN 0 THEN 'bajo'
        WHEN 1 THEN 'moderado'
        WHEN 2 THEN 'alto'
        ELSE 'critico'
      END AS nivel,
      'Alerta ambiental #' || n || ': monitoreo de material particulado y condiciones térmicas.' AS mensaje,
      TIMESTAMPTZ '2026-12-01 00:00:00+00' - (n || ' hours')::interval AS creada_en
    FROM generate_series(1, 200) AS n
  `);

  await client.query('COMMIT');
  console.log(
    `Listo: 10 ubicaciones y ${TOTAL_REGISTROS.toLocaleString('es-VE')} registros de clima y calidad del aire insertados.`,
  );
} catch (error) {
  await client.query('ROLLBACK');
  console.error('No se pudieron cargar los datos:', (error as Error).message);
  process.exitCode = 1;
} finally {
  await client.end();
}