# DNC Materia13 API (NestJS + MySQL + JWT)

Projeto de curso: API RESTful em NestJS para CRUD de usuarios e autenticação JWT.

## Setup rapido

1. Instale dependencias:
   npm install
2. Configure o MySQL e variaveis no .env
3. Inicie a API usando o script de start (aponta para src/main.ts):
   npm run start

## Endpoints

- POST /auth/register ou POST /users  criar usuario
- POST /auth/login  autenticar e receber token
- Rotas de usuario (GET, PUT, DELETE) protegidas por JWT

