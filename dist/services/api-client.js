import { Estudiante, Asignatura } from '../domain/types/universidad.js';

export async function obtenerRecurso<T>(url: string): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (url.includes('estudiante')) {
        // Creamos la estructura exacta que tu index.ts está esperando recibir
        const respuestaMock = {
          codigoEstado: 200,
          datos: {
            id: "E-100",
            nombreCompleto: "Ana García",
            email: "ana@uni.es",
            asignaturas: [],
            estadoMatricula: { 
              tipo: "ACTIVA", 
              fechaInicio: "2026-03-01" 
            }
          }
        };
        resolve(respuestaMock as T);
      } else {
        // Respuesta por defecto para otras URLs
        const respuestaVacia = {
          codigoEstado: 404,
          datos: null
        };
        resolve(respuestaVacia as T);
      }
    }, 1000);
  });
}