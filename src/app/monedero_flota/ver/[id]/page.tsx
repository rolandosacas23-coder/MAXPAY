'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/app/components/Navbar';

type Monedero = {
  id: number;
  galones_totales: number;
  vehiculo_id: number;
  periodo: number;
  galones_consumidos: number;
  galones_disponibles: number;
  odometro: number;
  tarjeta_id: number;
  vehiculo_marca: string;
  vehiculo_modelo: string;
  vehiculo_placa: string;
  tarjeta_numero: string;
  created_at: string;
  updated_at: string;
};

export default function MonederoView() {
  const [monedero, setMonedero] = useState<Monedero | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  useEffect(() => {
    const fetchMonedero = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/monedero_flota/${id}`);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        setMonedero(data);

      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
        console.error('Error fetching monedero:', err);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMonedero();
    }
  }, [id]);

  // Función para formatear el período
  const formatPeriodo = (periodo: number) => {
    const periodMap: { [key: number]: string } = {
      1: 'Diario',
      7: 'Semanal',
      15: 'Quincenal',
      30: 'Mensual'
    };
    return periodMap[periodo] || `Desconocido (${periodo})`;
  };

  // Función para formatear fecha
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center">
          <p className="text-red-600 font-medium text-lg mb-4">Error al cargar el monedero</p>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            onClick={() => router.push('/monedero_flota')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Volver a la lista
          </button>
        </div>
      </div>
    );
  }

  if (!monedero) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center">
          <p className="text-gray-700 font-medium text-lg mb-4">Monedero no encontrado</p>
          <button
            onClick={() => router.push('/monedero_flota')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Volver a la lista
          </button>
        </div>
      </div>
    );
  }

  // Grupos de campos organizados como en tu vista de vehículos
  const fieldGroups = [
    {
      label: 'Información Principal',
      fields: [
        { label: 'ID del Monedero', value: monedero.id },
        { label: 'Vehículo', value: `${monedero.vehiculo_marca} ${monedero.vehiculo_modelo} (${monedero.vehiculo_placa})` },
        { label: 'ID del Vehículo', value: monedero.vehiculo_id },
        { label: 'Tarjeta Asociada', value: monedero.tarjeta_numero || `Tarjeta #${monedero.tarjeta_id}` },
      ],
    },
    {
      label: 'Control de Combustible',
      fields: [
        { label: 'Límite Total', value: `${monedero.galones_totales} litros` },
        { label: 'Consumido', value: `${monedero.galones_consumidos} litros` },
        { label: 'Disponible', value: `${monedero.galones_disponibles} litros` },
        {
          label: 'Porcentaje Utilizado',
          value: monedero.galones_totales > 0
            ? `${((monedero.galones_consumidos / monedero.galones_totales) * 100).toFixed(1)}%`
            : '0%'
        },
      ],
    },
    {
      label: 'Configuración y Estado',
      fields: [
        { label: 'Período de Control', value: formatPeriodo(monedero.periodo) },
        { label: 'Odómetro Actual', value: `${monedero.odometro.toLocaleString()} km` },
        { label: 'Estado', value: monedero.galones_disponibles > 0 ? '🟢 Activo' : '🔴 Sin combustible' },
      ],
    },
    {
      label: 'Auditoría',
      fields: [
        { label: 'Creado', value: formatDate(monedero.created_at) },
        { label: 'Última Actualización', value: monedero.updated_at ? formatDate(monedero.updated_at) : 'No actualizado' },
      ],
    },
  ];

  return (
    <div className="font-sans min-h-screen bg-gray-100 flex">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-6xl bg-white rounded-xl shadow-xl overflow-hidden animate-fade-in">

          {/* Header con gradiente */}
          <div className="bg-gradient-to-r from-blue-800 to-blue-800 py-6 px-6 sm:px-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white text-center">
              Detalles del Monedero de Flota
            </h1>
            <p className="text-blue-100 text-center mt-1 text-sm sm:text-base">
              Control de combustible - {monedero.vehiculo_marca} {monedero.vehiculo_modelo}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {/* Grid de información */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* Grupo 1: Información Principal */}
              <div className="animate-fade-in">
                <h2 className="text-3xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                  {fieldGroups[0].label}
                </h2>
                <table className="w-full table-auto border-collapse">
                  <tbody>
                    {fieldGroups[0].fields.map((field, fieldIdx) => (
                      <tr
                        key={fieldIdx}
                        className={`${
                          fieldIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                        } hover:bg-gray-100 transition-colors duration-200`}
                      >
                        <td className="py-3 px-4 text-sm font-medium text-gray-600 border-b border-gray-200">
                          {field.label}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-800 border-b border-gray-200">
                          {field.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/*Control de Combustible */}
              <div className="animate-fade-in">
                <h2 className="text-3xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                  {fieldGroups[1].label}
                </h2>
                <table className="w-full table-auto border-collapse">
                  <tbody>
                    {fieldGroups[1].fields.map((field, fieldIdx) => (
                      <tr
                        key={fieldIdx}
                        className={`${
                          fieldIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                        } hover:bg-gray-100 transition-colors duration-200`}
                      >
                        <td className="py-3 px-4 text-sm font-medium text-gray-600 border-b border-gray-200">
                          {field.label}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-800 border-b border-gray-200">
                          {field.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Grupo 3: Configuración y Estado */}
              <div className="animate-fade-in">
                <h2 className="text-3xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                  {fieldGroups[2].label}
                </h2>
                <table className="w-full table-auto border-collapse">
                  <tbody>
                    {fieldGroups[2].fields.map((field, fieldIdx) => (
                      <tr
                        key={fieldIdx}
                        className={`${
                          fieldIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                        } hover:bg-gray-100 transition-colors duration-200`}
                      >
                        <td className="py-3 px-9 text-sm font-medium text-gray-600 border-b border-gray-200">
                          {field.label}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-800 border-b border-gray-200">
                          {field.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Grupo 4: Auditoría
              <div className="animate-fade-in">
                <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
                  {fieldGroups[3].label}
                </h2>
                <table className="w-full table-auto border-collapse">
                  <tbody>
                    {fieldGroups[3].fields.map((field, fieldIdx) => (
                      <tr
                        key={fieldIdx}
                        className={`${
                          fieldIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                        } hover:bg-gray-100 transition-colors duration-200`}
                      >
                        <td className="py-3 px-4 text-sm font-medium text-gray-600 border-b border-gray-200">
                          {field.label}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-800 border-b border-gray-200">
                          {field.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div> */}
            </div>
 
            {/* Barra de progreso visual 
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-blue-800">Uso de Combustible</span>
                <span className="text-sm text-blue-600">
                  {monedero.galones_totales > 0
                    ? `${((monedero.galones_consumidos / monedero.galones_totales) * 100).toFixed(1)}% utilizado`
                    : '0% utilizado'
                  }
                </span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    width: monedero.galones_totales > 0
                      ? `${Math.min((monedero.galones_consumidos / monedero.galones_totales) * 100, 100)}%`
                      : '0%'
                  }}
                ></div>
              </div>
            </div> */}

            {/* Botones de acción */}
            <div className="flex justify-center gap-4 mt-6">
              <button
                type="button"
                onClick={() => router.push('/monedero_flota')}
                className="bg-blue-600 text-white px-7 py-4 rounded-lg hover:bg-gray-600 transition-all duration-300
                  shadow-md hover:shadow-lg font-semibold"
              >
                 Volver 
              </button>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
}