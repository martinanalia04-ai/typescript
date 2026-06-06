export interface Asignatura {
  id: number;
  nombre: string;
  creditos: number;
}

export interface Estudiante {
  id: number;
  nombreCompleto: string;
  email: string;
  estadoMatricula: EstadoMatricula;
}

export type EstadoMatricula =
  | { tipo: "ACTIVA"; asignaturas: Asignatura[] }
  | { tipo: "SUSPENDIDA"; motivo: string }
  | { tipo: "FINALIZADA"; notaMedia: number };

export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Matrícula ACTIVA: ${estado.asignaturas.length} asignatura(s).`;
    case "SUSPENDIDA":
      return `Matrícula SUSPENDIDA: ${estado.motivo}.`;
    case "FINALIZADA":
      return `Matrícula FINALIZADA: Nota media ${estado.notaMedia}.`;
    default:
      const _exhaustiveCheck: never = estado;
      return "Estado desconocido";
  }
}