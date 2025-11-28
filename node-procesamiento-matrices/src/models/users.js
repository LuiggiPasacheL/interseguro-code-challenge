
const users = [
  {
    id: 1,
    username: 'admin',
    password: '$2a$12$d8n8N1Dg5E2KyCYxDNSymOmP8qolniyr9UE6XSSy7.ZKJKUFKCv8W', // admin123 (hasheado)
    role: 'admin'
  },
  {
    id: 2,
    username: 'user',
    password: '$2a$12$XmBzaOvw8F5MsHeB6pUsh.OlG.gFfou9C2Z/M3ZoDtjyLx7cw5LuS', // user123 (hasheado)
    role: 'user'
  }
];

module.exports = {
    users,
}