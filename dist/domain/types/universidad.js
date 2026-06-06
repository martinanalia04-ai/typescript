export function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matrícula ACTIVA: ${estado.asignaturas.length} asignatura(s).`;
        case "SUSPENDIDA":
            return `Matrícula SUSPENDIDA: ${estado.motivo}.`;
        case "FINALIZADA":
            return `Matrícula FINALIZADA: Nota media ${estado.notaMedia}.`;
        default:
            const _exhaustiveCheck = estado;
            return "Estado desconocido";
    }
}
