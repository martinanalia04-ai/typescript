// 3. Función con Switch para estrechar el tipo (Type Guard)
export function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matrícula ACTIVA: El alumno cursa ${estado.asignaturas.length} asignatura(s).`;
        case "SUSPENDIDA":
            return `Matrícula SUSPENDIDA: Motivo -> ${estado.motivo}.`;
        case "FINALIZADA":
            return `Matrícula FINALIZADA: Nota media de ${estado.notaMedia}.`;
    }
}
