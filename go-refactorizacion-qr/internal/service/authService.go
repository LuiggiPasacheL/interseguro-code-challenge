package service

import (
	"time"

	"go-refactorizacion-qr/internal/middleware"
	"go-refactorizacion-qr/internal/models"

	"github.com/golang-jwt/jwt/v4"
)

type CustomClaims struct {
	UserID   int    `json:"userId"`
	Username string `json:"username"`
	Role     string `json:"role"`
	jwt.RegisteredClaims
}

// GenerateToken genera un JWT simple con subject = username
func GenerateToken(userID int, username, role string) (string, error) {
	claims := CustomClaims{
		UserID:   userID,
		Username: username,
		Role:     role,
		RegisteredClaims: jwt.RegisteredClaims{
			Subject:   username,
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(middleware.JwtSecret))
}

// func GenerateToken(username string) (string, error) {
// 	claims := jwt.RegisteredClaims{
// 		Subject:   username,
// 		ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)),
// 		IssuedAt:  jwt.NewNumericDate(time.Now()),
// 	}
//
// 	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
// 	return token.SignedString([]byte(middleware.JwtSecret))
// }

// RegisterUser registra un usuario en memoria usando el package models
func RegisterUser(username, password string) (*models.User, error) {
	return models.CreateUser(username, password)
}

// AuthenticateUser autentica y retorna token si ok
func AuthenticateUser(username, password string) (string, error) {
	u, err := models.Authenticate(username, password)
	if err != nil {
		return "", err
	}

	return GenerateToken(u.UserID, u.Username, u.Role)
}
