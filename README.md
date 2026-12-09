# ALBOOM

Catálogo musical full stack desarrollado con React, Express y MongoDB.

El sitio permite registrar usuarios, iniciar sesión y administrar artistas y álbumes. Cada álbum pertenece a un artista.

## Frontend

React con Vite, React Router y SCSS. Las páginas consumen la API a través de services. La sesión se guarda en el navegador.

## Backend

Express con MongoDB Atlas. La base se llama `parcial2` y conserva las colecciones `users`, `artists` y `albums`. La contraseña se guarda con bcrypt y el acceso a las operaciones de escritura usa JWT.

## Requisitos

- Node.js
- pnpm
- Una connection string de MongoDB Atlas en `back/.env`

## Variables de entorno

Los archivos `.env` no se suben al repositorio. Hay un ejemplo en `back/.env.example` y otro en `front/.env.example`.

Backend, en `back/.env` para el entorno local:

- `MONGO_URI`: connection string de Atlas. El código no la incluye.
- `JWT_SECRET`: secreto para firmar el JWT.
- `PORT`: opcional. Si no está, el backend usa el puerto 3333. En Render el puerto lo define la plataforma.

Frontend, en `front/.env` para el entorno local:

- `VITE_API_URL`: dirección de la API. En local apunta al backend de esta máquina.

El frontend no usa `MONGO_URI` ni `JWT_SECRET`. Vite incorpora `VITE_API_URL` durante el build.

## Instalación

Backend:

```
cd back
pnpm install
```

Frontend:

```
cd front
pnpm install
```

## Ejecución

Backend:

```
cd back
pnpm dev
```

Frontend, en otra terminal:

```
cd front
pnpm dev
```

Abrir `http://localhost:5173`.

## Producción local

Backend, con Node y sin nodemon:

```
cd back
pnpm start
```

Frontend, genera la carpeta `dist`:

```
cd front
pnpm build
```

Para mirar ese build en la máquina: `pnpm preview` dentro de `front`.

## FrontOffice y BackOffice

FrontOffice: inicio, registro, ingreso, perfil, artistas y álbumes.

BackOffice: `/admin` y sus subrutas. Solo entra un usuario con rol `admin`. El registro público siempre guarda el rol `user`.

## Despliegue previsto

La aplicación todavía no está publicada. No hay URL de producción.

Frontend en Vercel:

- Framework Preset: Vite
- Root Directory: `front`
- Install Command: `pnpm install`
- Build Command: `pnpm build`
- Output Directory: `dist`
- Variable: `VITE_API_URL`, con la URL HTTPS del backend. Se completa después de crear el servicio en Render.
- Node.js: 22.x

`front/vercel.json` reescribe las rutas de React Router hacia `index.html`, para que una recarga o una URL directa no responda 404.

Backend en Render:

- Service Type: Web Service
- Runtime: Node
- Root Directory: `back`
- Build Command: `pnpm install`
- Start Command: `pnpm start`
- Instance Type: Free
- Variables: `MONGO_URI` y `JWT_SECRET`. No hace falta cargar `PORT`.
- Node.js: 22.x. En esta máquina es 22.16.0. MongoDB y Vite piden como mínimo Node 20.19; Vite, además, acepta 22.12 o superior.

La base sigue siendo Atlas, con el nombre `parcial2`. La misma `MONGO_URI` selecciona esa base desde el código.

## Rutas

- `/` inicio
- `/login` ingreso
- `/register` registro
- `/perfil` perfil personal, con sesión
- `/admin` inicio del BackOffice, con rol admin
- `/admin/usuarios` listado de usuarios
- `/admin/usuarios/:id` detalle y edición de un usuario
- `/admin/artistas` listado administrativo de artistas
- `/admin/albumes` listado administrativo de álbumes
- `/artistas` listado
- `/artistas/:id` detalle
- `/artistas/nuevo` alta, con sesión
- `/artistas/editar/:id` edición, con sesión
- `/albumes` listado
- `/albumes/:id` detalle
- `/albumes/nuevo` alta, con sesión
- `/albumes/editar/:id` edición, con sesión

## Endpoints

Usuarios:

- `POST /api/users` registra un usuario. El rol queda en `user`
- `POST /api/login` devuelve los datos del usuario y un JWT
- `GET /api/profile` y `PATCH /api/profile` piden token. El perfil edita nombre y email
- `GET /api/users`, `GET /api/users/:id`, `PATCH /api/users/:id` y `DELETE /api/users/:id` piden rol admin
- Las respuestas de usuarios no incluyen la contraseña

Artistas:

- `GET /api/artists` y `GET /api/artists/:id` son públicos
- `POST /api/artists`, `PATCH /api/artists/:id` y `DELETE /api/artists/:id` piden token

Álbumes:

- `GET /api/albums`, `GET /api/albums/:id` y `GET /api/artists/:id/albums` son públicos
- `POST /api/albums`, `PATCH /api/albums/:id` y `DELETE /api/albums/:id` piden token
- Cada álbum guarda `artistId` como ObjectId. El nombre del artista se lee de la colección `artists`
