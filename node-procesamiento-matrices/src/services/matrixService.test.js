const matrixService = require('./matrixService');

describe('Matrix Service - Operaciones Estadísticas', () => {
  
  describe('getMaxValue', () => {
    test('debe retornar el valor máximo entre dos matrices', () => {
      const Q = [[1, 2], [3, 4]];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.getMaxValue(Q, R)).toBe(8);
    });

    test('debe manejar valores negativos', () => {
      const Q = [[-5, -2], [-8, -1]];
      const R = [[-10, -3], [-7, -9]];
      expect(matrixService.getMaxValue(Q, R)).toBe(-1);
    });

    test('debe manejar valores decimales', () => {
      const Q = [[1.5, 2.7], [3.2, 4.9]];
      const R = [[5.1, 6.8], [7.3, 8.4]];
      expect(matrixService.getMaxValue(Q, R)).toBe(8.4);
    });

    test('debe manejar matriz con un solo elemento', () => {
      const Q = [[42]];
      const R = [[17]];
      expect(matrixService.getMaxValue(Q, R)).toBe(42);
    });
  });

  describe('getMinValue', () => {
    test('debe retornar el valor mínimo entre dos matrices', () => {
      const Q = [[1, 2], [3, 4]];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.getMinValue(Q, R)).toBe(1);
    });

    test('debe manejar valores negativos', () => {
      const Q = [[5, 2], [8, 1]];
      const R = [[10, 3], [-7, 9]];
      expect(matrixService.getMinValue(Q, R)).toBe(-7);
    });

    test('debe manejar ceros', () => {
      const Q = [[1, 0], [2, 3]];
      const R = [[4, 5], [6, 7]];
      expect(matrixService.getMinValue(Q, R)).toBe(0);
    });
  });

  describe('getAverage', () => {
    test('debe calcular el promedio correctamente', () => {
      const Q = [[1, 2], [3, 4]];
      const R = [[5, 6], [7, 8]];
      // Suma: 36, Cantidad: 8, Promedio: 4.5
      expect(matrixService.getAverage(Q, R)).toBe(4.5);
    });

    test('debe manejar matrices con valores decimales', () => {
      const Q = [[1.5, 2.5]];
      const R = [[3.5, 4.5]];
      // Suma: 12, Cantidad: 4, Promedio: 3
      expect(matrixService.getAverage(Q, R)).toBe(3);
    });

    test('debe manejar valores negativos', () => {
      const Q = [[-2, -4]];
      const R = [[2, 4]];
      // Suma: 0, Cantidad: 4, Promedio: 0
      expect(matrixService.getAverage(Q, R)).toBe(0);
    });
  });

  describe('getTotalSum', () => {
    test('debe sumar todos los valores correctamente', () => {
      const Q = [[1, 2], [3, 4]];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.getTotalSum(Q, R)).toBe(36);
    });

    test('debe manejar valores negativos', () => {
      const Q = [[1, -2], [3, -4]];
      const R = [[5, -6], [7, -8]];
      expect(matrixService.getTotalSum(Q, R)).toBe(-4);
    });

    test('debe retornar cero cuando los valores se cancelan', () => {
      const Q = [[10, -5]];
      const R = [[-5]];
      expect(matrixService.getTotalSum(Q, R)).toBe(0);
    });
  });
});

describe('Matrix Service - Verificación de Matrices', () => {
  
  describe('isDiagonalMatrix', () => {
    test('debe identificar una matriz diagonal 2x2', () => {
      const matrix = [[5, 0], [0, 3]];
      expect(matrixService.isDiagonalMatrix(matrix)).toBe(true);
    });

    test('debe identificar una matriz diagonal 3x3', () => {
      const matrix = [
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 3]
      ];
      expect(matrixService.isDiagonalMatrix(matrix)).toBe(true);
    });

    test('debe identificar una matriz NO diagonal', () => {
      const matrix = [[5, 2], [0, 3]];
      expect(matrixService.isDiagonalMatrix(matrix)).toBe(false);
    });

    test('debe identificar que una matriz no cuadrada NO es diagonal', () => {
      const matrix = [[1, 0], [0, 2], [0, 0]];
      expect(matrixService.isDiagonalMatrix(matrix)).toBe(false);
    });

    test('debe manejar matriz identidad', () => {
      const matrix = [[1, 0], [0, 1]];
      expect(matrixService.isDiagonalMatrix(matrix)).toBe(true);
    });

    test('debe tolerar errores de punto flotante', () => {
      const matrix = [
        [5, 0.0000000001],
        [0.0000000001, 3]
      ];
      expect(matrixService.isDiagonalMatrix(matrix)).toBe(true);
    });

    test('debe retornar false para matriz vacía', () => {
      expect(matrixService.isDiagonalMatrix([])).toBe(false);
    });

    test('debe retornar false para null', () => {
      expect(matrixService.isDiagonalMatrix(null)).toBe(false);
    });

    test('debe retornar false para undefined', () => {
      expect(matrixService.isDiagonalMatrix(undefined)).toBe(false);
    });
  });

  describe('isRectangular', () => {
    test('debe identificar una matriz rectangular', () => {
      const matrix = [[1, 2, 3], [4, 5, 6]];
      expect(matrixService.isRectangular(matrix)).toBe(true);
    });

    test('debe identificar una matriz cuadrada como rectangular', () => {
      const matrix = [[1, 2], [3, 4]];
      expect(matrixService.isRectangular(matrix)).toBe(true);
    });

    test('debe identificar una matriz NO rectangular', () => {
      const matrix = [[1, 2], [3]];
      expect(matrixService.isRectangular(matrix)).toBe(false);
    });

    test('debe retornar false para matriz vacía', () => {
      expect(matrixService.isRectangular([])).toBe(false);
    });

    test('debe retornar false si las filas no son arrays', () => {
      const matrix = [1, 2, 3];
      expect(matrixService.isRectangular(matrix)).toBe(false);
    });
  });

  describe('areAllValidNumbers', () => {
    test('debe validar todos números válidos', () => {
      const matrix = [[1, 2], [3, 4]];
      expect(matrixService.areAllValidNumbers(matrix)).toBe(true);
    });

    test('debe rechazar NaN', () => {
      const matrix = [[1, NaN], [3, 4]];
      expect(matrixService.areAllValidNumbers(matrix)).toBe(false);
    });

    test('debe rechazar Infinity', () => {
      const matrix = [[1, 2], [Infinity, 4]];
      expect(matrixService.areAllValidNumbers(matrix)).toBe(false);
    });

    test('debe rechazar strings', () => {
      const matrix = [[1, "2"], [3, 4]];
      expect(matrixService.areAllValidNumbers(matrix)).toBe(false);
    });

    test('debe aceptar números negativos', () => {
      const matrix = [[-1, -2], [-3, -4]];
      expect(matrixService.areAllValidNumbers(matrix)).toBe(true);
    });

    test('debe aceptar ceros', () => {
      const matrix = [[0, 0], [0, 0]];
      expect(matrixService.areAllValidNumbers(matrix)).toBe(true);
    });
  });
});

describe('Matrix Service - Validación de Entrada', () => {
  
  describe('validateInput', () => {
    test('debe retornar null para entrada válida', () => {
      const Q = [[1, 2], [3, 4]];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBeNull();
    });

    test('debe rechazar cuando Q es undefined', () => {
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(undefined, R)).toBe('Las matrices Q y R son requeridas');
    });

    test('debe rechazar cuando R es null', () => {
      const Q = [[1, 2], [3, 4]];
      expect(matrixService.validateInput(Q, null)).toBe('Las matrices Q y R son requeridas');
    });

    test('debe rechazar cuando Q no es array', () => {
      const Q = "not an array";
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBe('Q y R deben ser arrays');
    });

    test('debe rechazar matrices vacías', () => {
      const Q = [];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBe('Las matrices no pueden estar vacías');
    });

    test('debe rechazar filas que no son arrays', () => {
      const Q = [1, 2, 3];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBe('Las matrices deben contener arrays (filas)');
    });

    test('debe rechazar filas vacías', () => {
      const Q = [[]];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBe('Las matrices no pueden tener filas vacías');
    });

    test('debe rechazar matriz no rectangular', () => {
      const Q = [[1, 2], [3]];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBe('La matriz Q debe ser rectangular (todas las filas deben tener la misma longitud)');
    });

    test('debe rechazar elementos no numéricos en Q', () => {
      const Q = [[1, "2"], [3, 4]];
      const R = [[5, 6], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBe('Todos los elementos de la matriz Q deben ser números válidos');
    });

    test('debe rechazar NaN en R', () => {
      const Q = [[1, 2], [3, 4]];
      const R = [[5, NaN], [7, 8]];
      expect(matrixService.validateInput(Q, R)).toBe('Todos los elementos de la matriz R deben ser números válidos');
    });
  });
});

describe('Matrix Service - Función Principal', () => {
  
  describe('analyzeMatrices', () => {
    test('debe analizar matrices correctamente', () => {
      const Q = [[0.6, 0.8], [0.8, -0.6]];
      const R = [[5, 0], [0, 3]];
      
      const result = matrixService.analyzeMatrices(Q, R);
      
      expect(result).toHaveProperty('maxValue');
      expect(result).toHaveProperty('minValue');
      expect(result).toHaveProperty('average');
      expect(result).toHaveProperty('totalSum');
      expect(result).toHaveProperty('isDiagonal');
      expect(result).toHaveProperty('matrices');
      
      expect(result.maxValue).toBe(5);
      expect(result.minValue).toBe(-0.6);
      expect(result.isDiagonal.R).toBe(true);
      expect(result.isDiagonal.Q).toBe(false);
    });

    test('debe retornar las matrices originales', () => {
      const Q = [[1, 2]];
      const R = [[3, 4]];
      
      const result = matrixService.analyzeMatrices(Q, R);
      
      expect(result.matrices.Q).toEqual(Q);
      expect(result.matrices.R).toEqual(R);
    });

    test('debe calcular correctamente con matrices grandes', () => {
      const Q = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
      ];
      const R = [
        [10, 11, 12],
        [13, 14, 15],
        [16, 17, 18]
      ];
      
      const result = matrixService.analyzeMatrices(Q, R);
      
      expect(result.maxValue).toBe(18);
      expect(result.minValue).toBe(1);
      expect(result.totalSum).toBe(171);
      expect(result.average).toBe(9.5);
    });

    test('debe identificar matriz identidad como diagonal', () => {
      const Q = [[1, 0], [0, 1]];
      const R = [[2, 0], [0, 3]];
      
      const result = matrixService.analyzeMatrices(Q, R);
      
      expect(result.isDiagonal.Q).toBe(true);
      expect(result.isDiagonal.R).toBe(true);
    });
  });
});

describe('Matrix Service - Utilidades', () => {
  
  describe('getAllValues', () => {
    test('debe aplanar matriz 2x2', () => {
      const matrix = [[1, 2], [3, 4]];
      expect(matrixService.getAllValues(matrix)).toEqual([1, 2, 3, 4]);
    });

    test('debe aplanar matriz 3x3', () => {
      const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
      expect(matrixService.getAllValues(matrix)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test('debe manejar matriz de una fila', () => {
      const matrix = [[1, 2, 3]];
      expect(matrixService.getAllValues(matrix)).toEqual([1, 2, 3]);
    });

    test('debe manejar matriz de una columna', () => {
      const matrix = [[1], [2], [3]];
      expect(matrixService.getAllValues(matrix)).toEqual([1, 2, 3]);
    });
  });
});