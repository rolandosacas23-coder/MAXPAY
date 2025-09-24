// 'use client';

// import { useState, useEffect } from 'react';
// import { useRouter, useParams } from 'next/navigation';
// import Navbar from '@/app/components/Navbar';

// type TipoTarjeta = {
//   id: number;
//   tipo_tarjeta: string;
//   codigo_tipo_tarjeta: string;
//   descripcion: string;
//   flota: boolean;
// };

// export default function TipoTarjetaView() {
//   const [tipoTarjeta, setTipoTarjeta] = useState<TipoTarjeta | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const router = useRouter();
//   const params = useParams();
//   const id = params.id;

//   useEffect(() => {
//     const fetchTipoTarjeta = async () => {
//       try {
//         setLoading(true);
//         setError(null);
        
//         const response = await fetch(`/api/tipos-tarjeta/${id}`);
        
//         if (!response.ok) {
//           const errorData = await response.json();
//           throw new Error(errorData.message || `Error HTTP: ${response.status}`);
//         }
        
//         const data = await response.json();
//         setTipoTarjeta(data);
        
//       } catch (err: unknown) {
//         const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
//         console.error('Error fetching tipo de tarjeta:', err);
//         setError(errorMessage);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) {
//       fetchTipoTarjeta();
//     }
//   }, [id]);

//   // Función para obtener el estado de flota con estilo
//   const getFlotaInfo = () => {
//     if (!tipoTarjeta) return { texto: 'Desconocido', color: 'gray', icono: '❓' };
    
//     if (tipoTarjeta.flota) {
//       return { 
//         texto: '🟢 Sí - Para Flota Vehicular', 
//         color: 'green', 
//         icono: '🚗',
//         bgColor: 'bg-green-50',
//         borderColor: 'border-green-200',
//         textColor: 'text-green-800'
//       };
//     } else {
//       return { 
//         texto: '🔴 No - Uso Individual', 
//         color: 'red', 
//         icono: '👤',
//         bgColor: 'bg-red-50',
//         borderColor: 'border-red-200',
//         textColor: 'text-red-800'
//       };
//     }
//   };

//   // Función para obtener el color basado en el código
//   const getCodigoColor = (codigo: string) => {
//     const colors: { [key: string]: string } = {
//       'FLOTA': 'bg-blue-100 text-blue-800',
//       'INDIV': 'bg-purple-100 text-purple-800',
//       'CORP': 'bg-green-100 text-green-800',
//       'PREP': 'bg-yellow-100 text-yellow-800',
//       'default': 'bg-gray-100 text-gray-800'
//     };
    
//     return colors[codigo] || colors.default;
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-gray-100">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-gray-100">
//         <div className="text-center">
//           <p className="text-red-600 font-medium text-lg mb-4">Error al cargar el tipo de tarjeta</p>
//           <p className="text-gray-700 mb-4">{error}</p>
//           <button
//             onClick={() => router.push('/tipos-tarjeta')}
//             className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             Volver a la lista
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!tipoTarjeta) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-gray-100">
//         <div className="text-center">
//           <p className="text-gray-700 font-medium text-lg mb-4">Tipo de tarjeta no encontrado</p>
//           <button
//             onClick={() => router.push('/tipos-tarjeta')}
//             className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             Volver a la lista
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const flotaInfo = getFlotaInfo();
//   const codigoColor = getCodigoColor(tipoTarjeta.codigo_tipo_tarjeta);

//   // Grupos de campos organizados
//   const fieldGroups = [
//     {
//       label: 'Información Básica',
//       fields: [
//         { label: 'ID del Tipo', value: tipoTarjeta.id },
//         { 
//           label: 'Tipo de Tarjeta', 
//           value: (
//             <span className="font-semibold text-lg text-gray-900">
//               {tipoTarjeta.tipo_tarjeta}
//             </span>
//           ) 
//         },
//         { 
//           label: 'Código', 
//           value: (
//             <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${codigoColor}`}>
//               {tipoTarjeta.codigo_tipo_tarjeta}
//             </span>
//           ) 
//         },
//       ],
//     },
//     {
//       label: 'Configuración y Estado',
//       fields: [
//         { 
//           label: 'Es para Flota', 
//           value: (
//             <div className="flex items-center space-x-2">
//               <span className={`text-lg`}>{flotaInfo.icono}</span>
//               <span className={`font-medium ${flotaInfo.textColor}`}>
//                 {flotaInfo.texto}
//               </span>
//             </div>
//           ) 
//         },
//         { 
//           label: 'Estado del Tipo', 
//           value: tipoTarjeta.flota ? '🚗 Flota Vehicular' : '👤 Uso Individual' 
//         },
//       ],
//     },
//     {
//       label: 'Descripción Detallada',
//       fields: [
//         { 
//           label: 'Descripción', 
//           value: tipoTarjeta.descripcion || 'Sin descripción adicional' 
//         },
//       ],
//     },
//   ];

//   // Estadísticas simuladas (puedes reemplazar con datos reales de tu API)
//   const estadisticas = [
//     { label: 'Tarjetas Activas', value: '1,245', icon: '💳', color: 'blue' },
//     { label: 'Vehículos Asociados', value: '89', icon: '🚗', color: 'green' },
//     { label: 'Transacciones/Mes', value: '3,456', icon: '💰', color: 'purple' },
//     { label: 'Uso Promedio', value: '78%', icon: '📊', color: 'orange' },
//   ];

//   return (
//     <div className="font-sans min-h-screen bg-gray-100 flex">
//       <Navbar />
//       <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8">
//         <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl overflow-hidden animate-fade-in">
          
//           {/* Header con gradiente */}
//           <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 py-6 px-6 sm:px-8">
//             <div className="flex items-center justify-between">
//               <div>
//                 <h1 className="text-2xl sm:text-3xl font-bold text-white text-center">
//                   Detalles del Tipo de Tarjeta
//                 </h1>
//                 <p className="text-indigo-100 text-center mt-1 text-sm sm:text-base">
//                   {tipoTarjeta.tipo_tarjeta} • {tipoTarjeta.codigo_tipo_tarjeta}
//                 </p>
//               </div>
//               <div className={`text-4xl ${flotaInfo.textColor}`}>
//                 {flotaInfo.icono}
//               </div>
//             </div>
//           </div>

//           <div className="p-6 sm:p-8">
//             {/* Grid de información principal */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
//               {/* Grupo 1: Información Básica */}
//               <div className="animate-fade-in">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
//                   {fieldGroups[0].label}
//                 </h2>
//                 <table className="w-full table-auto border-collapse">
//                   <tbody>
//                     {fieldGroups[0].fields.map((field, fieldIdx) => (
//                       <tr
//                         key={fieldIdx}
//                         className={`${
//                           fieldIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
//                         } hover:bg-gray-100 transition-colors duration-200`}
//                       >
//                         <td className="py-3 px-4 text-sm font-medium text-gray-600 border-b border-gray-200 align-top">
//                           {field.label}
//                         </td>
//                         <td className="py-3 px-4 text-sm text-gray-800 border-b border-gray-200">
//                           {field.value}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Grupo 2: Configuración y Estado */}
//               <div className="animate-fade-in">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
//                   {fieldGroups[1].label}
//                 </h2>
//                 <table className="w-full table-auto border-collapse">
//                   <tbody>
//                     {fieldGroups[1].fields.map((field, fieldIdx) => (
//                       <tr
//                         key={fieldIdx}
//                         className={`${
//                           fieldIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
//                         } hover:bg-gray-100 transition-colors duration-200`}
//                       >
//                         <td className="py-3 px-4 text-sm font-medium text-gray-600 border-b border-gray-200 align-top">
//                           {field.label}
//                         </td>
//                         <td className="py-3 px-4 text-sm text-gray-800 border-b border-gray-200">
//                           {field.value}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Grupo 3: Descripción (ocupa toda la fila) */}
//               <div className="animate-fade-in lg:col-span-2">
//                 <h2 className="text-xl font-semibold text-gray-800 mb-2 border-b border-gray-200 pb-2">
//                   {fieldGroups[2].label}
//                 </h2>
//                 <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
//                   <p className="text-gray-700 leading-relaxed">
//                     {tipoTarjeta.descripcion || 'No hay descripción disponible para este tipo de tarjeta.'}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Estadísticas */}
//             <div className="mt-6">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
//                 Estadísticas del Tipo
//               </h2>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 {estadisticas.map((stat, index) => (
//                   <div
//                     key={index}
//                     className="bg-white rounded-lg border border-gray-200 p-4 text-center hover:shadow-md transition-shadow duration-200"
//                   >
//                     <div className="text-2xl mb-2">{stat.icon}</div>
//                     <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
//                     <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Indicador visual del tipo */}
//             <div className={`mt-6 p-4 rounded-lg border ${flotaInfo.bgColor} ${flotaInfo.borderColor}`}>
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center">
//                   <span className="text-2xl mr-3">{flotaInfo.icono}</span>
//                   <div>
//                     <span className="block text-sm font-medium text-gray-700">Categoría de Uso</span>
//                     <span className={`block text-lg font-semibold ${flotaInfo.textColor}`}>
//                       {tipoTarjeta.flota ? 'Tarjeta de Flota Vehicular' : 'Tarjeta de Uso Individual'}
//                     </span>
//                   </div>
//                 </div>
//                 <span className={`text-sm font-semibold ${flotaInfo.textColor}`}>
//                   {tipoTarjeta.flota ? 'Múltiples vehículos' : 'Uso personal'}
//                 </span>
//               </div>
//             </div>

//             {/* Botones de acción */}
//             <div className="flex justify-center gap-4 mt-6 flex-wrap">
//               <button
//                 type="button"
//                 onClick={() => router.push('/tipos-tarjeta')}
//                 className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-all duration-300
//                   shadow-md hover:shadow-lg font-semibold"
//               >
//                 ← Volver a la lista
//               </button>
              
//               <button
//                 type="button"
//                 onClick={() => router.push(`/tipos-tarjeta/editar/${tipoTarjeta.id}`)}
//                 className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-all duration-300
//                   shadow-md hover:shadow-lg font-semibold"
//               >
//                 ✏️ Editar Tipo
//               </button>
              
//               <button
//                 type="button"
//                 onClick={() => router.push(`/tarjetas?tipo_tarjeta_id=${tipoTarjeta.id}`)}
//                 className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-all duration-300
//                   shadow-md hover:shadow-lg font-semibold"
//               >
//                 💳 Ver Tarjetas de este Tipo
//               </button>
              
//               {tipoTarjeta.flota && (
//                 <button
//                   type="button"
//                   onClick={() => router.push(`/vehiculos?tipo_tarjeta=${tipoTarjeta.id}`)}
//                   className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all duration-300
//                     shadow-md hover:shadow-lg font-semibold"
//                 >
//                   🚗 Ver Vehículos Asociados
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }