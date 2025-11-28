# Refactorización QR - Go (Go Fiber)

Este repositorio contiene un servicio HTTP pequeño escrito en Go usando el framework Fiber que realiza una descomposición QR de una matriz enviada en formato JSON.

Contenido del README:
- Requisitos
- Generar documentación Swagger (teniendo en cuenta `generate/generate.go`)
- Ejecutar la aplicación
- Ejemplo de uso (curl)
- Notas sobre la estructura del proyecto

## Requisitos

- Go (>= 1.20 recomendado)
- Herramienta `swag` (opcional, para generar la documentación Swagger)

Instalar `swag` (si no está instalada):

```bash
go install github.com/swaggo/swag/cmd/swag@latest
```

Asegúrate de tener el `GOBIN`/`PATH` configurado para poder ejecutar `swag` desde la terminal.

También es buena idea descargar dependencias del módulo:

```bash
go mod tidy
```

## Generar documentación Swagger

El proyecto ya contiene una instrucción `go:generate` en `generate/generate.go`:

```go
//go: generate swag init -g main.go --parseDependency --parseInternal --parseDepth 3
```

Opciones para generar la documentación:

1) Usar `go generate` (rápido si las rutas están correctamente referenciadas):

```bash
# Ejecuta las directivas go:generate en el paquete `generate`
go generate ./generate
```

Nota: la directiva actual en `generate/generate.go` usa `-g main.go`. Dependiendo del directorio de trabajo, `swag init` puede necesitar la ruta relativa correcta al `main` (en este proyecto el `main` está en `cmd/main.go`). Si `go generate ./generate` falla por la ruta del `-g`, usa la opción 2.

2) Ejecutar `swag init` manualmente (recomendado si `go generate` falla):

```bash
# Desde la raíz del proyecto
swag init -g ./cmd/main.go --parseDependency --parseInternal --parseDepth 3
```

Esto generará/actualizará la carpeta `docs/` con `docs.go`, `swagger.json` y `swagger.yaml`.

## Ejecutar la aplicación

1) Ejecutar directamente con `go run` (modo desarrollo):

```bash
# Puerto por defecto 3000
PORT=3000 go run ./cmd/main.go
```

2) Compilar y ejecutar el binario:

```bash
go build -o bin/app ./cmd
PORT=3000 ./bin/app
```

Si no se define `PORT`, la aplicación usa `3000` por defecto.

## Endpoint principal y ejemplo de uso

La aplicación expone un endpoint POST (en el código actual el handler está registrado en `/`):

- Ruta: `POST /`
- Payload (JSON):

```json
{
  "matrix": [[1,2,3],[4,5,6]]
}
```

Ejemplo con curl (zsh / Linux):

```bash
curl -sS -X POST http://localhost:3000/ \
  -H "Content-Type: application/json" \
  -d '{"matrix":[[1,2,3],[4,5,6]]}' | jq
```

Respuesta (ejemplo):

```json
{
  "message": true,
  "result": {
    "Q": [[...]],
    "R": [[...]]
  }
}
```

Notas sobre la respuesta:

- El struct `QRResponse` en el proyecto serializa el campo `Success` con la etiqueta `json:"message"`, por lo que la clave booleana en la respuesta será `message`.
- En caso de error, la respuesta incluye la clave `error` con un mensaje.

## Estructura del proyecto (resumen)

- `cmd/main.go` - punto de entrada del servidor
- `internal/handler/handler.go` - handler del endpoint que parsea el JSON y llama al servicio de QR
- `internal/service/service.go` - (lógica de negocio: descomposición QR)
- `generate/generate.go` - directiva `go:generate` para `swag init`
- `docs/` - artefactos generados por swag (swagger.json, swagger.yaml y `docs.go`)
