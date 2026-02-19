## Integración con HubSpot — Practicum

Esta aplicación mínima en Node.js permite listar y crear registros en un Custom Object de HubSpot.

Estructura requerida del proyecto

- public/css/style.css
- views/
  - homepage.pug
  - updates.pug
- .gitignore
- index.js
- package.json
- README.md

Configuración inicial

1. Completa las variables: `HUBSPOT_TOKEN`, `HUBSPOT_OBJECT_TYPE` y `HUBSPOT_ACCOUNT_ID`.

2. Instala dependencias:

```bash
npm install
```

3. Ejecuta la app en desarrollo:

```bash
node index.js
```

Accede en el navegador a `http://localhost:3000`.

Enlace al listado en HubSpot

en mi caso monté https://app.hubspot.com/contacts/51096623/objects/2-57868437/views/all/list


Docker

Se ha incluido soporte para Docker. El contenedor utiliza el archivo `.env` para las variables sensibles.

Construir la imagen:

```bash
docker build -t hubspot-practicum .
```

Ejecutar el contenedor (mapea el puerto 3000):

```bash
docker run --env-file .env -p 3000:3000 --rm hubspot-practicum
```

O usar `docker compose`:

```bash
docker compose up --build
```

Docker

Build and run with Docker (uses `.env` for sensitive values):

Build image:

```bash
docker build -t hubspot-practicum .
```

Run container (maps port 3000):

```bash
docker run --env-file .env -p 3000:3000 --rm hubspot-practicum
```

Or with docker-compose:

```bash
docker compose up --build
```

