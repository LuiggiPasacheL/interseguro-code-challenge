# API de Análisis de Matrices QR

Proyecto Node.js pequeño para analizar matrices resultantes de una descomposición (factorización) QR. Recibe las matrices Q y R y calcula estadísticas (máximo, mínimo, promedio, suma total) y verifica si cada matriz es diagonal.

Nota: las matrices Q y R mostradas en los ejemplos son matrices generadas por la factorización QR de una matriz original (por ejemplo, A = Q * R). Es decir, Q y R no son matrices arbitrarias sino el resultado de descomponer otra matriz mediante el algoritmo QR.

## Contenido

- `index.js` - Punto de entrada del servidor Express.
- `src/controllers/matrixController.js` - Controlador que expone el endpoint principal y la documentación Swagger.
- `src/services/matrixService.js` - Lógica de negocio para validar y analizar matrices.

## Características

- Validación de entrada (Q y R deben existir, ser arrays rectangulares y contener números válidos).
- Cálculo de: valor máximo, valor mínimo, promedio, suma total.
- Detección de matrices diagonales (con tolerancia para errores de punto flotante).
- Documentación Swagger disponible en `/swagger`.

## Requisitos

- Node.js 22+ (o versión LTS moderna)
- npm 10+

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

## Variables de entorno

Opcionalmente crea un archivo `.env` en la raíz con los datos de `.env.example`, por ejemplo:

```
PORT=3001
```

Si no se especifica, el puerto por defecto será `3001`.

## Ejecutar localmente

```bash
# iniciar servidor
npm start
```

Al arrancar verás el servidor en el puerto definido y la URL de Swagger en `http://localhost:<PORT>/swagger`.

## Endpoints

### GET /swagger 

Muestra la documentación de este proyecto en swagger.

### POST /

#### Solicitud (ejemplo)

Analiza las matrices Q y R y devuelve las estadísticas.

- URL: `/` (POST) — esta es la ruta que registra actualmente el servidor.
- Content-Type: `application/json`
- Body (ejemplo):

```json
{
  "Q": [[0.169, 0.897], [0.507, 0.276], [0.845, -0.345]],
  "R": [[5.916, 7.437], [0, 0.828]]
}
```

> Nota: en este ejemplo `Q` y `R` representan las matrices resultantes de la factorización QR de una matriz original (por ejemplo A). La API no calcula la factorización QR; espera recibir `Q` y `R` ya calculadas.

#### Respuesta (ejemplo)

```json
{
  "success": true,
  "data": {
    "maxValue": 7.437,
    "minValue": -0.345,
    "average": 2.156,
    "totalSum": 21.56,
    "isDiagonal": {
      "Q": false,
      "R": false
    },
    "matrices": {
      "Q": [[0.169, 0.897], [0.507, 0.276], [0.845, -0.345]],
      "R": [[5.916, 7.437], [0, 0.828]]
    }
  }
}
```

En caso de datos inválidos se devuelve un 400 con un cuerpo como:

```json
{
  "success": false,
  "error": "Mensaje de error descriptivo"
}
```

## Ejemplos curl

Usando la ruta actual (`/`):

```bash
curl -X POST http://localhost:3001/ \
  -H "Content-Type: application/json" \
  -d '{"Q":[[0.6,0.8],[0.8,-0.6]],"R":[[5,0],[0,3]]}'
```

Usando la ruta documentada en Swagger (`/analyze`) — solo si actualizas `index.js` como se muestra arriba:

```bash
curl -X POST http://localhost:3001/analyze \
  -H "Content-Type: application/json" \
  -d '{"Q":[[0.6,0.8],[0.8,-0.6]],"R":[[5,0],[0,3]]}'
```

## Validaciones principales

La función `validateInput` en `src/services/matrixService.js` realiza estas comprobaciones:

- Q y R existen y son arrays.
- No están vacías y sus filas no están vacías.
- Son matrices rectangulares (todas las filas tienen la misma longitud).
- Todos los elementos son números finitos válidos.

Errores típicos:

- "Las matrices Q y R son requeridas"
- "Las matrices no pueden estar vacías"
- "La matriz Q debe ser rectangular (todas las filas deben tener la misma longitud)"
- "Todos los elementos de la matriz Q deben ser números válidos"

## Ejemplo con curl

```bash
curl -X POST http://localhost:3001/ \
  -H "Content-Type: application/json" \
  -d '{"Q":[[0.6,0.8],[0.8,-0.6]],"R":[[5,0],[0,3]]}'
```
