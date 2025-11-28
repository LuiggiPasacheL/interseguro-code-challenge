require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const matrixController = require('./src/controllers/matrixController');
const authMiddleware = require('./src/middlewares/authMiddleware')
const authController = require('./src/controllers/authController')
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Análisis de Matrices QR',
            version: '1.0.0',
            description: 'API para analizar matrices Q y R resultantes de la descomposición QR. Calcula estadísticas como máximo, mínimo, promedio, suma total y verifica si las matrices son diagonales.',
            contact: {
                name: 'API Support',
                email: 'support@example.com'
            },
            license: {
                name: 'MIT',
                url: 'https://opensource.org/licenses/MIT'
            }
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
                description: 'Servidor de desarrollo'
            }
        ],
        tags: [
            {
                name: 'Análisis',
                description: 'Operaciones de análisis de matrices'
            }
        ]
    },
    apis: ['./src/controllers/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'API Matrices QR - Documentación'
}));

app.post('/auth/login', authController.login);
app.post('/auth/register', authController.register);

app.get('/auth/verify', authMiddleware.verifyToken, authController.verifyToken);
app.post('/analyze', authMiddleware.verifyToken, matrixController.analyzeMatrices);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint no encontrado',
    });
});
app.use((err, req, res, next) => {
    console.error('Error interno no manejado:', err);
    res.status(500).json({
        success: false,
        error: 'Error interno del servidor',
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose correctamente en puerto ${PORT}`);
});

module.exports = app;
