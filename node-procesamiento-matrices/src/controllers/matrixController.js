const matrixService = require('../services/matrixService');

/**
 * @swagger
 * components:
 *   schemas:
 *     MatrixInput:
 *       type: object
 *       required:
 *         - Q
 *         - R
 *       properties:
 *         Q:
 *           type: array
 *           items:
 *             type: array
 *             items:
 *               type: number
 *           example: [[0.169, 0.897], [0.507, 0.276], [0.845, -0.345]]
 *           description: Matriz Q ortogonal de la descomposición QR
 *         R:
 *           type: array
 *           items:
 *             type: array
 *             items:
 *               type: number
 *           example: [[5.916, 7.437], [0, 0.828]]
 *           description: Matriz R triangular superior de la descomposición QR
 *     
 *     AnalysisResult:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: true
 *           description: Indica si la operación fue exitosa
 *         data:
 *           type: object
 *           properties:
 *             maxValue:
 *               type: number
 *               example: 7.437
 *               description: Valor máximo encontrado en ambas matrices
 *             minValue:
 *               type: number
 *               example: -0.345
 *               description: Valor mínimo encontrado en ambas matrices
 *             average:
 *               type: number
 *               example: 2.156
 *               description: Promedio de todos los valores de ambas matrices
 *             totalSum:
 *               type: number
 *               example: 21.56
 *               description: Suma total de todos los valores
 *             isDiagonal:
 *               type: object
 *               properties:
 *                 Q:
 *                   type: boolean
 *                   example: false
 *                   description: Indica si la matriz Q es diagonal
 *                 R:
 *                   type: boolean
 *                   example: true
 *                   description: Indica si la matriz R es diagonal
 *             matrices:
 *               type: object
 *               properties:
 *                 Q:
 *                   type: array
 *                   items:
 *                     type: array
 *                     items:
 *                       type: number
 *                   description: Matriz Q recibida
 *                 R:
 *                   type: array
 *                   items:
 *                     type: array
 *                     items:
 *                       type: number
 *                   description: Matriz R recibida
 *     
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         error:
 *           type: string
 *           example: "Las matrices Q y R son requeridas"
 *     
 */

/**
 * @swagger
 * /analyze:
 *   post:
 *     summary: Analizar matrices Q y R
 *     description: |
 *       Recibe las matrices Q y R de la descomposición QR y calcula las siguientes estadísticas:
 *       - **Valor máximo**: El valor más alto encontrado en ambas matrices
 *       - **Valor mínimo**: El valor más bajo encontrado en ambas matrices
 *       - **Promedio**: El promedio de todos los valores
 *       - **Suma total**: La suma de todos los valores
 *       - **Matriz diagonal**: Verifica si Q o R son matrices diagonales (cuadradas con ceros fuera de la diagonal principal)
 *     tags: [Análisis]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MatrixInput'
 *           examples:
 *             ejemplo1:
 *               summary: Matrices de ejemplo estándar
 *               value:
 *                 Q: [[0.169, 0.897], [0.507, 0.276], [0.845, -0.345]]
 *                 R: [[5.916, 7.437], [0, 0.828]]
 *             ejemplo2:
 *               summary: Matriz R diagonal
 *               value:
 *                 Q: [[0.6, 0.8], [0.8, -0.6]]
 *                 R: [[5, 0], [0, 3]]
 *             ejemplo3:
 *               summary: Matrices con valores negativos
 *               value:
 *                 Q: [[-0.5, 0.866], [0.866, 0.5]]
 *                 R: [[2, -3], [0, 1.5]]
 *     responses:
 *       200:
 *         description: Análisis exitoso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AnalysisResult'
 *             examples:
 *               ejemplo:
 *                 summary: Respuesta exitosa
 *                 value:
 *                   success: true
 *                   data:
 *                     maxValue: 7.437
 *                     minValue: -0.345
 *                     average: 2.156
 *                     totalSum: 21.56
 *                     isDiagonal:
 *                       Q: false
 *                       R: false
 *                     matrices:
 *                       Q: [[0.169, 0.897], [0.507, 0.276], [0.845, -0.345]]
 *                       R: [[5.916, 7.437], [0, 0.828]]
 *       400:
 *         description: Datos de entrada inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             examples:
 *               matrizFaltante:
 *                 summary: Falta matriz Q o R
 *                 value:
 *                   success: false
 *                   error: "Las matrices Q y R son requeridas"
 *               matrizVacia:
 *                 summary: Matriz vacía
 *                 value:
 *                   success: false
 *                   error: "Las matrices no pueden estar vacías"
 *               noRectangular:
 *                 summary: Matriz no rectangular
 *                 value:
 *                   success: false
 *                   error: "La matriz Q debe ser rectangular (todas las filas deben tener la misma longitud)"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
const analyzeMatrices = (req, res) => {
    try {
        const { Q, R } = req.body;

        const validationError = matrixService.validateInput(Q, R);
        if (validationError) {
            console.log(`Error de validación: ${validationError}`);
            return res.status(400).json({
                success: false,
                error: validationError
            });
        }

        console.log(`Analizando matrices - Q: ${Q.length}x${Q[0].length}, R: ${R.length}x${R[0].length}`);

        const analysis = matrixService.analyzeMatrices(Q, R);

        console.log(`Análisis completado - Max: ${analysis.maxValue}, Min: ${analysis.minValue}`);

        res.json({
            success: true,
            data: analysis
        });

    } catch (error) {
        console.error('Error en analyzeMatrices:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno al procesar las matrices',
        });
    }
};

module.exports = {
    analyzeMatrices,
};
