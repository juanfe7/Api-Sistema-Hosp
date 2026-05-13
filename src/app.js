require('dotenv').config();
const express = require('express');
const authMiddleware = require('./application/middlewares/authMiddleware');
const { consultarHistoria } = require('./application/controllers/historiaController');

const app = express();
app.use(express.json());

// Ruta protegida: Solo Médicos y Admins pueden ver historias (RN2)
app.get('/api/v1/historias/:id', authMiddleware(['Medico', 'Admin']), consultarHistoria);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor de la API corriendo en puerto ${PORT}`);
});