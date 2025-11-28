package models

import (
	"errors"
	"sync"

	"golang.org/x/crypto/bcrypt"
)

// User representa un usuario en memoria
type User struct {
	UserID       int `json:"userId"`
	Role         string `json:"role"`
	Username     string `json:"username"`
	PasswordHash string `json:"-"`
}

var (
	usersMu sync.RWMutex
	users   = make(map[string]*User)
)

func init() {
	users["user"] = &User{
		UserID: 2,
		Role: "user",
		Username:     "user",
		PasswordHash: "$2a$12$Odao7sdxEqfFRjaIe6xRXuRP1JQCKKVYzOEOfUACKHJdK2qTzPpn6", // user123 (hasheado)
	}
	users["admin"] = &User{
		UserID: 1,
		Role: "admin",
		Username:     "admin",
		PasswordHash: "$2a$12$XmBzaOvw8F5MsHeB6pUsh.OlG.gFfou9C2Z/M3ZoDtjyLx7cw5LuS", //admin123 (hasheado)
	}
}

// CreateUser crea un usuario y lo guarda en memoria. Retorna error si ya existe.
func CreateUser(username, password string) (*User, error) {
	usersMu.Lock()
	defer usersMu.Unlock()

	if username == "" || password == "" {
		return nil, errors.New("username and password are required")
	}

	if _, ok := users[username]; ok {
		return nil, errors.New("user already exists")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	u := &User{
		Username:     username,
		PasswordHash: string(hash),
	}
	users[username] = u
	return u, nil
}

// GetUser retorna un usuario por username, nil si no existe
func GetUser(username string) *User {
	usersMu.RLock()
	defer usersMu.RUnlock()
	return users[username]
}

// Authenticate verifica la contraseña y retorna el usuario si coincide
func Authenticate(username, password string) (*User, error) {
	u := GetUser(username)
	if u == nil {
		return nil, errors.New("invalid credentials")
	}

	if err := bcrypt.CompareHashAndPassword([]byte(u.PasswordHash), []byte(password)); err != nil {
		return nil, errors.New("invalid credentials")
	}

	return u, nil
}
