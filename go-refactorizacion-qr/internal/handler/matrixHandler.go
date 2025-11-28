package handler

import (
	"go-refactorizacion-qr/internal/service"
	"log/slog"

	"github.com/gofiber/fiber/v2"
)

type MatrixRequest struct {
	Matrix [][]float64 `json:"matrix"`
}

// MatrixRequest representa el payload esperado en la petición JSON
// Ejemplo:
// {
//   "matrix": [[1,2,3],[4,5,6]]
// }

type QRResponse struct {
	Success bool              `json:"success"`
	Error   string            `json:"error,omitempty"`
	Result  *QRResponseResult `json:"result,omitempty"`
}

// QRResponse representa la respuesta general del endpoint de QR
// Success: indica si la operación fue exitosa.
// Error: mensaje de error si Success == false.
// Result: contiene las matrices Q y R cuando Success == true.

type QRResponseResult struct {
	Q [][]float64 `json:"Q"`
	R [][]float64 `json:"R"`
}

// QRResponseResult contiene las matrices Q y R resultantes de la
// descomposición QR.

type RotateResponse struct {
	Success bool                  `json:"success"`
	Error   string                `json:"error,omitempty"`
	Result  *RotateResponseResult `json:"result,omitempty"`
}

// RotateResponse representa la respuesta general del endpoint `/rotate`.
//
// swagger:model RotateResponse
//
// Campos:
//   - Success: indica si la operación fue exitosa (true) o no (false).
//   - Error: mensaje de error cuando Success == false.
//   - Result: contiene la matriz rotada cuando Success == true.

type RotateResponseResult struct {
	RotatedMatrix [][]float64 `json:"rotatedMatrix"`
}

// RotateResponseResult contiene la matriz resultante de la operación de rotación.
//
// swagger:model RotateResponseResult

func isRectangularValidator(matrix [][]float64) bool {
	cols := len(matrix[0])
	for _, row := range matrix {
		if len(row) != cols {
			return false
		}
	}
	return true
}

// HandleQRRefactoring godoc
// @Summary Refactoriza una matriz usando descomposición QR
// @Description Recibe una matriz (array de arrays) y devuelve las matrices Q y R resultantes de la descomposición QR.
// @Tags QR
// @Accept json
// @Produce json
// @Param matrix body MatrixRequest true "Matriz de entrada"
// @Success 201 {object} QRResponse "Operación exitosa"
// @Failure 400 {object} QRResponse "Solicitud inválida"
// @Failure 500 {object} QRResponse "Error interno"
// @Security BearerAuth
// @Router /qr [post]
func HandleQRRefactoring(c *fiber.Ctx) error {

	logger := slog.Default()

	request := new(MatrixRequest)

	if err := c.BodyParser(request); err != nil {
		logger.Debug("Error al parser el JSON de la solicitud", "error", err.Error())
		return c.Status(fiber.StatusBadRequest).JSON(QRResponse{
			Success: false,
			Error:   "Invalid JSON format",
		})
	}

	if len(request.Matrix) == 0 || len(request.Matrix[0]) == 0 {
		slog.Info("Error matrix is empty")
		return c.Status(fiber.StatusBadRequest).JSON(QRResponse{
			Success: false,
			Error:   "Matrix cannot be empty",
		})
	}
	if !isRectangularValidator(request.Matrix) {
		slog.Info("Error matrix is rectangular")
		return c.Status(fiber.StatusBadRequest).JSON(QRResponse{
			Success: false,
			Error:   "Matrix must be rectangular (all rows must have same length)",
		})
	}

	Q, R, err := service.QRRefactoring(request.Matrix)
	if err != nil {
		logger.Error("Error al ejecutar QRRefactoring", "error", err.Error())

		fiberErr, ok := err.(*fiber.Error)
		if !ok {
			fiberErr = fiber.NewError(500, "Internal Error")
		}

		return c.Status(fiberErr.Code).JSON(QRResponse{
			Success: false,
			Error:   err.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(QRResponse{
		Success: true,
		Result: &QRResponseResult{
			Q: Q,
			R: R,
		},
	})
}

// HandleRotate godoc
// @Summary Rota una matriz 90 grados en sentido horario
// @Description Recibe una matriz (array de arrays) y devuelve la matriz rotada 90 grados en sentido horario.
// @Tags QR
// @Accept json
// @Produce json
// @Param matrix body MatrixRequest true "Matriz de entrada"
// @Success 201 {object} QRResponse "Operación exitosa"
// @Failure 400 {object} QRResponse "Solicitud inválida"
// @Failure 500 {object} QRResponse "Error interno"
// @Security BearerAuth
// @Router /rotate [post]
func HandleRotate(c *fiber.Ctx) error {

	logger := slog.Default()

	request := new(MatrixRequest)

	if err := c.BodyParser(request); err != nil {
		logger.Debug("Error al parser el JSON de la solicitud", "error", err.Error())
		return c.Status(fiber.StatusBadRequest).JSON(RotateResponse{
			Success: false,
			Error:   "Invalid JSON format",
		})
	}

	if len(request.Matrix) == 0 || len(request.Matrix[0]) == 0 {
		return c.Status(fiber.StatusBadRequest).JSON(RotateResponse{
			Success: false,
			Error:   "Matrix cannot be empty",
		})
	}
	if !isRectangularValidator(request.Matrix) {
		return c.Status(fiber.StatusBadRequest).JSON(RotateResponse{
			Success: false,
			Error:   "Matrix must be rectangular (all rows must have same length)",
		})
	}

	rotatedMatrix, err := service.RotateMatrix(request.Matrix)
	if err != nil {
		logger.Error("Error al ejecutar RotateMatrix", "error", err.Error())

		fiberErr, ok := err.(*fiber.Error)
		if !ok {
			fiberErr = fiber.NewError(500, "Internal Error")
		}

		return c.Status(fiberErr.Code).JSON(RotateResponse{
			Success: false,
			Error:   err.Error(),
		})
	}

	return c.Status(fiber.StatusCreated).JSON(RotateResponse{
		Success: true,
		Result: &RotateResponseResult{
			RotatedMatrix: rotatedMatrix,
		},
	})
}
