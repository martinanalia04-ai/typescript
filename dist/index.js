import express from 'express';
import cors from 'cors'; // Importante para que el frontend pueda conectar
const app = express();
const port = 3000;
app.use(cors()); // Habilita la comunicación entre dominios (Frontend <-> Backend)
app.use(express.json());
// Tu ruta para el estudiante
app.get('/api/estudiantes/E-100', (req, res) => {
    res.json({ id: 100, nombreCompleto: "Tu Nombre", email: "tu@email.com" });
});
// Esto es lo que mantiene el servidor "vivo"
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
