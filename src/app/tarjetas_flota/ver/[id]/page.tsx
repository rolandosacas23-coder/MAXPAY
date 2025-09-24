'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/app/components/Navbar';

interface Tarjeta {
  id: number;
  numero_tarjeta: string;
  cliente_id?: number;
  cliente_nombre?: string;
  tipo_tarjeta_id: number;
  tipo_tarjeta_nombre: string;
  canal_id?: number;
  canal?: string;
  codigo_canal?: string;
  subcanal_id?: number;
  subcanal_nombre?: string;
  created_at: string;
  vehiculo_id?: number;
  vehiculo_nombre?: string;
}

export default function TarjetaView() {
  const [tarjeta, setTarjeta] = useState<Tarjeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  useEffect(() => {
    const fetchTarjeta = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`/api/tarjetas/${id}`);
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        setTarjeta(data);
        
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
        console.error('Error fetching tarjeta:', err);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTarjeta();
    }
  }, [id]);

  // Función para formatear número de tarjeta (ej: **** **** **** 1234)
  const formatNumeroTarjeta = (numero: string) => {
    if (numero.length <= 4) return numero;
    const lastFour = numero.slice(-4);
    return `**** **** **** ${lastFour}`;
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

  // Función para determinar el color del estado basado en la tarjeta
  const getEstadoInfo = () => {
    if (!tarjeta) return { texto: 'Desconocido', color: 'gray' };
    
    if (tarjeta.vehiculo_id) {
      return { texto: '🟢 Asignada a Vehículo', color: 'green' };
    } else {
      return { texto: '🟡 Disponible para Asignar', color: 'yellow' };
    }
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
          <p className="text-red-600 font-medium text-lg mb-4">Error al cargar la tarjeta</p>
          <p className="text-gray-700 mb-4">{error}</p>
          <button
            onClick={() => router.push('/tarjetas')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Volver a la lista
          </button>
        </div>
      </div>
    );
  }

  if (!tarjeta) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="text-center">
          <p className="text-gray-700 font-medium text-lg mb-4">Tarjeta no encontrada</p>
          <button
            onClick={() => router.push('/tarjetas')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Volver a la lista
          </button>
        </div>
      </div>
    );
  }

  const estadoInfo = getEstadoInfo();

  // Grupos de campos organizados como en las vistas anteriores
  const fieldGroups = [
    {
      label: 'Información de la Tarjeta',
      fields: [
        { label: 'ID de la Tarjeta', value: tarjeta.id },
        { label: 'Número de Tarjeta', value: formatNumeroTarjeta(tarjeta.numero_tarjeta) },
        { label: 'Tipo de Tarjeta', value: tarjeta.tipo_tarjeta_nombre },
        { label: 'Estado', value: estadoInfo.texto },
      ],
    },
    {
      label: 'Asignaciones y Relaciones',
      fields: [
        { 
          label: 'Vehículo Asignado', 
          value: tarjeta.vehiculo_nombre || tarjeta.vehiculo_id 
            ? `${tarjeta.vehiculo_nombre || 'Vehículo'} (ID: ${tarjeta.vehiculo_id})`
            : 'No asignado' 
        },
        { 
          label: 'Cliente Asociado', 
          value: tarjeta.cliente_nombre || tarjeta.cliente_id 
            ? `${tarjeta.cliente_nombre || 'Cliente'} (ID: ${tarjeta.cliente_id})`
            : 'No asignado' 
        },
      ],
    },
    {
      label: 'Configuración Comercial',
      fields: [
        { label: 'Canal', value: tarjeta.canal || tarjeta.canal_id ? `${tarjeta.canal || 'Canal'} (ID: ${tarjeta.canal_id})` : 'No asignado' },
        { label: 'Código de Canal', value: tarjeta.codigo_canal || 'No asignado' },
        { label: 'Subcanal', value: tarjeta.subcanal_nombre || tarjeta.subcanal_id ? `${tarjeta.subcanal_nombre || 'Subcanal'} (ID: ${tarjeta.subcanal_id})` : 'No asignado' },
      ],
    },
    {
      label: 'Información de adicional',
      fields: [
        { label: 'Fecha de Creación', value: formatDate(tarjeta.created_at) },
        { label: 'ID del Tipo de Tarjeta', value: tarjeta.tipo_tarjeta_id },
      ],
    },
  ];

  return (
    <div className="font-sans min-h-screen bg-gray-100 flex">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-6xl bg-white rounded-xl shadow-xl overflow-hidden animate-fade-in">
          
          {/* Header con gradiente */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 py-6 px-6 sm:px-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-white text-center">
              Detalles de la Tarjeta de Flota
            </h1>
            <p className="text-purple-100 text-center mt-1 text-sm sm:text-base">
              {tarjeta.tipo_tarjeta_nombre} - {formatNumeroTarjeta(tarjeta.numero_tarjeta)}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {/* Grid de información */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Grupo 1: Información de la Tarjeta */}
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
                        <td className="py-3 px-4    font-medium text-gray-600 border-b border-gray-200">
                          {field.label}
                        </td>
                        <td className="py-3 px-4  text-sm text-gray-800 border-b border-gray-200">
                          {field.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Grupo 2: Asignaciones y Relaciones */}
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
                        <td className="py-3 px-4  text-lg font-medium text-gray-600 border-b border-gray-200">
                          {field.label}
                        </td>
                        <td className="py-3 px-4  text-sm text-gray-800 border-b border-gray-200">
                          {field.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Grupo 3: Configuración Comercial*/}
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
                        <td className="py-3 px-4  font-medium text-gray-600 border-b border-gray-200">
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

              {/* Grupo 4: Información de Auditoría */}
              <div className="animate-fade-in">
                <h2 className="text-3xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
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
                        <td className="py-3 px-4  font-medium text-gray-600 border-b border-gray-200">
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
            </div>

     

            {/* Botones de acción */}
            <div className="flex justify-center gap-4 mt-6 flex-wrap">
              <button
                type="button"
                onClick={() => router.push('/tarjetas_flota')}
                className="bg-blue-500 text-white text-xl px-8 py-4 rounded-lg hover:bg-gray-500 transition-all duration-300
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