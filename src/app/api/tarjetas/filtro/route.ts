
import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const canal_id = searchParams.get('canal_id');
  const subcanal_id = searchParams.get('subcanal_id');

  // Validar que se proporcione al menos canal_id
  if (!canal_id) {
    return NextResponse.json(
      { message: 'canal_id es obligatorio' },
      { status: 400 }
    );
  }

  const client = await pool.connect();

  try {
    // Construir la consulta dinámicamente con JOIN para incluir galones_totales y galones_disponibles
    let query = `
      SELECT 
        t.id, 
        t.numero_tarjeta, 
        t.vehiculo_id, 
        t.canal_id, 
        t.subcanal_id,
        mf.galones_totales,
        mf.galones_disponibles
      FROM tarjetas t
      INNER JOIN monedero_flota mf ON t.vehiculo_id = mf.vehiculo_id
      WHERE t.active = true
        AND t.canal_id = $1
        AND t.vehiculo_id IS NOT NULL
    `;
    const params = [canal_id];

    if (subcanal_id) {
      query += ` AND t.subcanal_id = $2`;
      params.push(subcanal_id);
    }

    query += ` ORDER BY t.id`;

    const result = await client.query(query, params);

    // Extraer los vehiculo_id únicos
    const vehiculoIds = [...new Set(result.rows.map((row) => row.vehiculo_id))];
    // Mapear las tarjetas con los campos adicionales
    const tarjetas = result.rows.map((row) => ({
      id: row.id,
      numero_tarjeta: row.numero_tarjeta,
      vehiculo_id: row.vehiculo_id,
      canal_id: row.canal_id,
      subcanal_id: row.subcanal_id,
      galones_totales: row.galones_totales,
      galones_disponibles: row.galones_disponibles,
    }));

    console.log(
      `Vehículo IDs encontrados para canal_id=${canal_id}${subcanal_id ? `, subcanal_id=${subcanal_id}` : ''}:`,
      vehiculoIds
    );
    console.log(
      `Tarjetas encontradas para canal_id=${canal_id}${subcanal_id ? `, subcanal_id=${subcanal_id}` : ''}:`,
      tarjetas
    );

    client.release();
    return NextResponse.json(
      {
        vehiculo_ids: vehiculoIds,
        tarjetas: tarjetas,
      },
      { status: 200 }
    );
  } catch (error) {
    client.release();
    console.error('Error al obtener los vehículo IDs y tarjetas:', error);
    return NextResponse.json(
      { message: 'Error al obtener los vehículo IDs y tarjetas' },
      { status: 500 }
    );
  }
}