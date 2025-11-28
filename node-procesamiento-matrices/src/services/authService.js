const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const {users} = require('../models/users')

/**
 * Genera un token JWT para un usuario
 * @param {Object} user - Datos del usuario
 * @returns {string} Token JWT
 */
const generateToken = (user) => {
  const payload = {
    userId: user.id,
    username: user.username,
    role: user.role,
    sub: user.username // Homologación con Go
  };

  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );

  return token;
};


// const generateToken = (user) => {
//   const payload = {
//     userId: user.id,
//     username: user.username,
//     role: user.role
//   };
//
//   const token = jwt.sign(
//     payload,
//     process.env.JWT_SECRET,
//     { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
//   );
//
//   return token;
// };

/**
 * Busca un usuario por nombre de usuario
 * @param {string} username - Nombre de usuario
 * @returns {Object|null} Usuario encontrado o null
 */
const findUserByUsername = (username) => {
  return users.find(u => u.username === username) || null;
};

/**
 * Autentica un usuario con username y password
 * @param {string} username - Nombre de usuario
 * @param {string} password - Contraseña
 * @returns {Object|null} Usuario autenticado o null
 */
const authenticateUser = async (username, password) => {
  const user = findUserByUsername(username);
  
  if (!user) {
    return null;
  }

  const isValidPassword = await bcrypt.compare(password, user.password);
  
  if (!isValidPassword) {
    return null;
  }

  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

/**
 * Genera hash de contraseña (útil para crear nuevos usuarios)
 * @param {string} password - Contraseña en texto plano
 * @returns {Promise<string>} Hash de la contraseña
 */
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

/**
 * Registra un nuevo usuario (simulado - en producción usar BD)
 * @param {string} username - Nombre de usuario
 * @param {string} password - Contraseña
 * @param {string} role - Rol del usuario
 * @returns {Object} Usuario creado (sin password)
 */
const registerUser = async (username, password, role = 'user') => {

  if (findUserByUsername(username)) {
    throw new Error('El usuario ya existe');
  }

  const hashedPassword = await hashPassword(password);
  
  const newUser = {
    id: users.length + 1,
    username,
    password: hashedPassword,
    role
  };

  users.push(newUser);

  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
};

module.exports = {
  generateToken,
  authenticateUser,
  registerUser,
  hashPassword,
  findUserByUsername
};
