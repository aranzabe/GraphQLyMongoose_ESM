# Apuntes: ejemplo Node.js + GraphQL + Mongoose

## 1. Objetivo
Proyecto de ejemplo que expone la misma información de usuarios/comentarios de MongoDB por **dos interfaces**:
- **API REST** (Express, rutas por recurso).
- **API GraphQL** (Apollo Server sobre Express, un único endpoint).

Incluye un cliente web simple en `public/index.html` para probar GraphQL.

## 2. Estructura principal
- `app/app.js`: arranque de la aplicación.
- `app/server.js`: configura Express, CORS, JSON, estáticos, conexión MongoDB, rutas REST y Apollo Server.
- `routes/`: rutas REST (`/api/usuarios`, `/api/comentarios`).
- `controllers/`: lógica REST (`req/res`) y lógica GraphQL (`*_GQL.js`, devuelve datos/lanza errores).
- `models/`: modelos Mongoose (`usuarioMongoose.js`, `comentarioMongoose.js`).
- `typeDefs/typeDefs.js`: esquema GraphQL (tipos, queries y mutations).
- `resolvers/resolvers.js`: asocia operaciones GraphQL con los controladores.
- `public/index.html`: cliente de prueba GraphQL.
- `.env.example`: variables de entorno necesarias.

## 3. Configuración
**Requisitos:** Node.js y MongoDB (local o Atlas).

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear el archivo de entorno a partir del ejemplo:
   ```bash
   cp .env.example .env
   ```
3. Revisar `.env`:
   ```env
   PORT="9090"
   DB_DATABASE="ejemplo"
   DB_URL_GRAPHQL="http://localhost"
   DB_URL="mongodb://localhost:27017/"   # o URI de Atlas
   ```
4. Asegurar que MongoDB está en ejecución y que la base de datos/colecciones existen (el proyecto incluye `dump/` de ejemplo).
5. Iniciar el servidor:
   ```bash
   node ./app/app.js
   ```
   (También puede usarse `npx nodemon ./app/app.js` en desarrollo).

Al arrancar, la consola muestra:
- GraphQL: `http://localhost:9090/graphql`
- REST usuarios: `http://localhost:9090/api/usuarios`
- REST comentarios: `http://localhost:9090/api/comentarios`
- Cliente web: `http://localhost:9090/`

## 4. Uso
### A) Cliente web (GraphQL)
Abrir `http://localhost:9090/`. El cliente envía peticiones `POST` a `/graphql` con `query`/`variables` y muestra la respuesta formateada (personas, persona por ID, alta/baja/modificación, comentarios agrupados).

### B) GraphQL (endpoint único)
- Endpoint: `POST /graphql`
- Ejemplo de consulta:
  ```graphql
  query {
    personas { nombre edad }
  }
  ```
- Ejemplo de mutation:
  ```graphql
  mutation($id:Int!, $nombre:String!, $edad:Int!) {
    agregarPersona(id:$id, nombre:$nombre, edad:$edad) { id nombre edad }
  }
  ```

### C) API REST (varios endpoints)
- `GET /api/usuarios` / `GET /api/usuarios/:id`
- `POST /api/usuarios` / `PUT /api/usuarios/:id` / `DELETE /api/usuarios/:id`
- `GET /api/comentarios` / `POST /api/comentarios`
- `GET /api/comentarios/asignados` / `GET /api/comentarios/asignados/:id`

Se puede probar con el navegador/Postman (el repo incluye `GraphQL y Mongoose.postman_collection.json`).

## 5. Convivencia REST y GraphQL
Este ejemplo muestra que **no son excluyentes**: pueden convivir en el mismo servidor.

- **Mismo backend y datos:** ambos usan Express + Mongoose + MongoDB.
- **Distinta interfaz de acceso:**
  - REST: varios endpoints orientados a recursos (`/api/usuarios`, `/api/usuarios/:id`) y uso semántico de HTTP (GET/POST/PUT/DELETE).
  - GraphQL: un solo endpoint (`/graphql`) donde el cliente define qué datos necesita en la consulta.
- **Distinta capa de control:** REST responde con `req/res`; GraphQL resuelve mediante `typeDefs` + `resolvers`.
- **Ventaja didáctica:** permite comparar estilos. REST es simple y estándar para CRUD; GraphQL evita sobre/subconsulta de datos y agrupa consultas en una petición.
- **Caso real:** es habitual mantener REST por compatibilidad o servicios existentes e incorporar GraphQL para clientes que necesitan flexibilidad, o migrar progresivamente de uno a otro.
