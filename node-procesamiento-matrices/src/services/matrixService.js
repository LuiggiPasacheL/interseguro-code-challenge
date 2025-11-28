/**
 * Servicio para operaciones de análisis de matrices
 * Contiene toda la lógica de negocio para procesar matrices Q y R
 */

/**
 * Obtiene todos los valores de una matriz en un array plano
 * @param {number[][]} matrix - Matriz de números
 * @returns {number[]} Array con todos los valores
 * @example
 * getAllValues([[1, 2], [3, 4]]) // returns [1, 2, 3, 4]
 */
const getAllValues = (matrix) => {
    return matrix.flat();
};

/**
 * Encuentra el valor máximo en ambas matrices Q y R
 * @param {number[][]} Q - Matriz Q
 * @param {number[][]} R - Matriz R
 * @returns {number} Valor máximo encontrado
 * @example
 * getMaxValue([[1, 2]], [[3, 4]]) // returns 4
 */
const getMaxValue = (Q, R) => {
    const allValues = [...getAllValues(Q), ...getAllValues(R)];
    return Math.max(...allValues);
};

/**
 * Encuentra el valor mínimo en ambas matrices Q y R
 * @param {number[][]} Q - Matriz Q
 * @param {number[][]} R - Matriz R
 * @returns {number} Valor mínimo encontrado
 * @example
 * getMinValue([[1, 2]], [[3, 4]]) // returns 1
 */
const getMinValue = (Q, R) => {
    const allValues = [...getAllValues(Q), ...getAllValues(R)];
    return Math.min(...allValues);
};

/**
 * Calcula el promedio de todos los valores en ambas matrices
 * @param {number[][]} Q - Matriz Q
 * @param {number[][]} R - Matriz R
 * @returns {number} Promedio de todos los valores
 * @example
 * getAverage([[1, 2]], [[3, 4]]) // returns 2.5
 */
const getAverage = (Q, R) => {
    const allValues = [...getAllValues(Q), ...getAllValues(R)];
    const sum = allValues.reduce((acc, val) => acc + val, 0);
    return sum / allValues.length;
};

/**
 * Calcula la suma total de todos los valores en ambas matrices
 * @param {number[][]} Q - Matriz Q
 * @param {number[][]} R - Matriz R
 * @returns {number} Suma total de todos los valores
 * @example
 * getTotalSum([[1, 2]], [[3, 4]]) // returns 10
 */
const getTotalSum = (Q, R) => {
    const allValues = [...getAllValues(Q), ...getAllValues(R)];
    return allValues.reduce((acc, val) => acc + val, 0);
};

/**
 * Verifica si una matriz es diagonal
 * Una matriz diagonal cumple con:
 * - Ser cuadrada (mismo número de filas y columnas)
 * - Todos los elementos fuera de la diagonal principal son cero (o muy cercanos a cero)
 * 
 * @param {number[][]} matrix - Matriz a verificar
 * @returns {boolean} true si es diagonal, false en caso contrario
 * @example
 * // Matriz diagonal:
 * isDiagonalMatrix([[5, 0], [0, 3]]) // returns true
 * 
 * // Matriz NO diagonal:
 * isDiagonalMatrix([[5, 2], [0, 3]]) // returns false
 * 
 * // No cuadrada:
 * isDiagonalMatrix([[1, 2, 3], [4, 5, 6]]) // returns false
 */
const isDiagonalMatrix = (matrix) => {
    if (!matrix || matrix.length === 0) {
        return false;
    }

    const rows = matrix.length;
    const cols = matrix[0].length;

    if (rows !== cols) {
        return false;
    }

    const tolerance = 1e-10;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (i !== j) {
                if (Math.abs(matrix[i][j]) > tolerance) {
                    return false;
                }
            }
        }
    }

    return true;
};

/**
 * Verifica si una matriz es rectangular
 * Una matriz rectangular tiene todas las filas con el mismo número de columnas
 * @param {number[][]} matrix - Matriz a verificar
 * @returns {boolean} true si es rectangular, false en caso contrario
 * @example
 * isRectangular([[1, 2], [3, 4]]) // returns true
 * isRectangular([[1, 2], [3]]) // returns false
 */
const isRectangular = (matrix) => {
    if (!matrix || matrix.length === 0) {
        return false;
    }

    const cols = matrix[0].length;

    return matrix.every(row => {
        return Array.isArray(row) && row.length === cols;
    });
};

/**
 * Valida que todos los elementos de una matriz sean números válidos
 * @param {number[][]} matrix - Matriz a validar
 * @returns {boolean} true si todos son números válidos, false en caso contrario
 */
const areAllValidNumbers = (matrix) => {
    const allValues = getAllValues(matrix);
    return allValues.every(val => {
        return typeof val === 'number' && !isNaN(val) && isFinite(val);
    });
};

/**
 * Valida la entrada de matrices Q y R
 * Verifica que:
 * - Q y R existan
 * - Sean arrays
 * - No estén vacíos
 * - Sean rectangulares
 * - Todos los elementos sean números válidos
 * 
 * @param {number[][]} Q - Matriz Q
 * @param {number[][]} R - Matriz R
 * @returns {string|null} Mensaje de error o null si la validación es exitosa
 */
const validateInput = (Q, R) => {

    if (!Q || !R) {
        return 'Las matrices Q y R son requeridas';
    }

    if (!Array.isArray(Q) || !Array.isArray(R)) {
        return 'Q y R deben ser arrays';
    }

    if (Q.length === 0 || R.length === 0) {
        return 'Las matrices no pueden estar vacías';
    }

    if (!Array.isArray(Q[0]) || !Array.isArray(R[0])) {
        return 'Las matrices deben contener arrays (filas)';
    }

    if (Q[0].length === 0 || R[0].length === 0) {
        return 'Las matrices no pueden tener filas vacías';
    }

    if (!isRectangular(Q)) {
        return 'La matriz Q debe ser rectangular (todas las filas deben tener la misma longitud)';
    }

    if (!isRectangular(R)) {
        return 'La matriz R debe ser rectangular (todas las filas deben tener la misma longitud)';
    }

    if (!areAllValidNumbers(Q)) {
        return 'Todos los elementos de la matriz Q deben ser números válidos';
    }

    if (!areAllValidNumbers(R)) {
        return 'Todos los elementos de la matriz R deben ser números válidos';
    }

    return null;
};

/**
 * Realiza el análisis completo de las matrices Q y R
 * Calcula todas las estadísticas requeridas:
 * - Valor máximo
 * - Valor mínimo
 * - Promedio
 * - Suma total
 * - Verificación de matriz diagonal para Q y R
 * 
 * @param {number[][]} Q - Matriz Q
 * @param {number[][]} R - Matriz R
 * @returns {Object} Objeto con los resultados del análisis
 * @returns {number} return.maxValue - Valor máximo encontrado
 * @returns {number} return.minValue - Valor mínimo encontrado
 * @returns {number} return.average - Promedio de todos los valores
 * @returns {number} return.totalSum - Suma total de todos los valores
 * @returns {Object} return.isDiagonal - Objeto con resultados de verificación diagonal
 * @returns {boolean} return.isDiagonal.Q - true si Q es diagonal
 * @returns {boolean} return.isDiagonal.R - true si R es diagonal
 * @returns {Object} return.matrices - Matrices originales
 * @returns {number[][]} return.matrices.Q - Matriz Q
 * @returns {number[][]} return.matrices.R - Matriz R
 * 
 * @example
 * const result = analyzeMatrices(
 *   [[0.6, 0.8], [0.8, -0.6]],
 *   [[5, 0], [0, 3]]
 * );
 * // result.maxValue = 5
 * // result.minValue = -0.6
 * // result.isDiagonal.R = true
 */
const analyzeMatrices = (Q, R) => {
    return {
        maxValue: getMaxValue(Q, R),
        minValue: getMinValue(Q, R),
        average: getAverage(Q, R),
        totalSum: getTotalSum(Q, R),
        isDiagonal: {
            Q: isDiagonalMatrix(Q),
            R: isDiagonalMatrix(R)
        },
        matrices: {
            Q,
            R
        }
    };
};

module.exports = {
    analyzeMatrices,

    validateInput,

    getMaxValue,
    getMinValue,
    getAverage,
    getTotalSum,

    isDiagonalMatrix,
    isRectangular,

    getAllValues,
    areAllValidNumbers
};
