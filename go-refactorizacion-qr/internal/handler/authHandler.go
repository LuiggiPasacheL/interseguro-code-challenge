package handler

import (
	"go-refactorizacion-qr/internal/service"
	"log/slog"

	"github.com/gofiber/fiber/v2"
)

type registerRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

type tokenResponse struct {
	Token string `json:"token"`
}

// HandleRegister godoc
// @Summary Registra un usuario (en memoria)
// @Description Registra un usuario usando username y password. La contraseña se guarda encriptada (bcrypt) en memoria.
// @Tags Auth
// @Accept json
// @Produce json
// @Param payload body registerRequest true "Datos de registro"
// @Success 201 {object} tokenResponse
// @Failure 400 {object} map[string]string
// @Router /auth/register [post]
func HandleRegister(c *fiber.Ctx) error {
	logger := slog.Default()

	var r registerRequest
	if err := c.BodyParser(&r); err != nil {
		logger.Debug("invalid body", "err", err)
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "cuerpo inválido"})
	}

	if r.Username == "" || r.Password == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "nombre de usuario y contraseña requeridos"})
	}

	_, err := service.RegisterUser(r.Username, r.Password)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": err.Error()})
	}

	// After registration issue a token
	token, err := service.AuthenticateUser(r.Username, r.Password)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "no se pudo crear el token"})
	}

	return c.Status(fiber.StatusCreated).JSON(tokenResponse{Token: token})
}

// HandleLogin godoc
// @Summary Login de usuario
// @Description Autentica al usuario y devuelve un JWT
// @Tags Auth
// @Accept json
// @Produce json
// @Param payload body registerRequest true "Credenciales"
// @Success 200 {object} tokenResponse
// @Failure 401 {object} map[string]string
// @Router /auth/login [post]
func HandleLogin(c *fiber.Ctx) error {
	logger := slog.Default()

	var r registerRequest
	if err := c.BodyParser(&r); err != nil {
		logger.Debug("invalid body", "err", err)
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "cuerpo inválido"})
	}

	token, err := service.AuthenticateUser(r.Username, r.Password)
	if err != nil {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{"error": "credenciales inválidas"})
	}

	return c.JSON(tokenResponse{Token: token})
}

// HandleVerify godoc
// @Summary Verifica un token JWT
// @Description Verifica que el token enviado en Authorization: Bearer <token> sea válido
// @Tags Auth
// @Produce json
// @Success 200 {object} map[string]string
// @Failure 401 {object} map[string]string
// @Security BearerAuth
// @Router /auth/verify [get]
func HandleVerify(c *fiber.Ctx) error {
	logger := slog.Default()
	// El middleware JWT debe haber validado el token y colocado el username en locals
	username := c.Locals("username")
	if username == nil {
		logger.Debug("username not found in locals; middleware probably not applied")
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{"error": "no autorizado"})
	}

	// Devuelve la información del usuario que ya fue validado por el middleware
	return c.JSON(fiber.Map{"username": username})
}
