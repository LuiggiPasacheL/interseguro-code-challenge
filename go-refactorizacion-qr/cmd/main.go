package main

import (
	_ "go-refactorizacion-qr/docs"
	"go-refactorizacion-qr/internal/handler"
	"go-refactorizacion-qr/internal/middleware"
	"log/slog"
	"os"
	"strconv"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	middlewareLogger "github.com/gofiber/fiber/v2/middleware/logger"
)

// @title Go Fiber Calculador de Refactorizacion QR de Matriz
// @version 1.0
// @description Este es un servidor simple en go fiber
// @termsOfService http://swagger.io/terms/
// @license.url http://www.apache.org/licenses/LICENSE-2.0.html
// @host localhost:3000
// @BasePath /
// @securityDefinitions.apikey BearerAuth
// @in header
// @name Authorization
// @description Probar con: "Bearer <token>"
func main() {

	port, exists := os.LookupEnv("PORT")
	if !exists {
		port = "3000"
	}

	logger := slog.Default().With("port", port)

	if _, err := strconv.Atoi(port); err != nil {
		logger.Error("Puerto inválido, debe ser un número entero")
		os.Exit(1)
	}

	logger.Info("Inicializando proyecto de refactorización QR en Go")

	app := fiber.New()

	app.Use(middlewareLogger.New())

	// Servir el swagger.json generado como archivo estático bajo /swagger
	// para que esté disponible en /swagger/.swaggerjson
	app.Static("/swagger", "./docs")

	// Cargar la documentación swagger previamente generada en la URL estática. Acceder en: /swagger
	app.Get("/swagger", func(c *fiber.Ctx) error {
		html := `<!DOCTYPE html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<title>Swagger UI</title>
		<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@4/swagger-ui.css" />
	</head>
	<body>
		<div id="swagger-ui"></div>
		<script src="https://unpkg.com/swagger-ui-dist@4/swagger-ui-bundle.js"></script>
		<script>
			window.onload = function() {
				const ui = SwaggerUIBundle({
					url: '/swagger/swagger.json',
					dom_id: '#swagger-ui',
					// Interceptor para asegurar que el encabezado Authorization tenga el prefijo 'Bearer '
					requestInterceptor: (req) => {
						// manejar diferentes capitalizaciones de la clave del encabezado
						const header = req.headers['Authorization'] || req.headers['authorization'] || req.headers.Authorization || req.headers.authorization;
						if (header && typeof header === 'string' && !header.startsWith('Bearer ')) {
							req.headers['Authorization'] = 'Bearer ' + header;
						}
						return req;
					},
				});
			};
		</script>
	</body>
</html>`

		c.Type("html", "utf-8")
		return c.SendString(html)
	})

	// Middleware JWT (lee el secreto de la variable de entorno JWT_SECRET)
	jwtMiddleware := middleware.NewJWTMiddleware()

	app.Use(cors.New())

	// Endpoints de autenticación
	app.Post("/auth/register", handler.HandleRegister)
	app.Post("/auth/login", handler.HandleLogin)

	app.Get("/auth/verify", jwtMiddleware, handler.HandleVerify)

	// Proteger rutas /qr y /rotate
	app.Use("/qr", jwtMiddleware)
	app.Use("/rotate", jwtMiddleware)

	app.Post("/qr", handler.HandleQRRefactoring)
	app.Post("/rotate", handler.HandleRotate)

	logger.Info("Escuchando en puerto")

	if err := app.Listen(":" + port); err != nil {
		logger.Error("Error ejecutando en puerto")
		os.Exit(1)
	}
}
