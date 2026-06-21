# 🍦 FrostyLab API

Hoy vas a construir tu primer servidor real con Express.
La estructura ya está lista. Tu trabajo está en `routes/sabores.js`.

---

## Paso 1 — Prepara el entorno

Abre la terminal en VS Code y corre estos comandos **uno por uno**:

```
pnpm init -y
```
```
pnpm add express
```
```
pnpm add -D nodemon
```

Ahora abre el archivo `package.json` que se creó y reemplaza todo su contenido con esto:

```json
{
  "name": "frostylab-api",
  "version": "1.0.0",
  "scripts": {
    "dev": "nodemon server.js"
  }
}
```

> Las secciones `dependencies` y `devDependencies` las dejamos fuera aquí —
> pnpm ya las agregó automáticamente con las versiones correctas para tu máquina.

---

## Paso 2 — Arranca el servidor

```
pnpm dev
```

Si en la terminal ves esto, todo está listo:

```
FrostyLab API corriendo en http://localhost:3000
```

> Para detener el servidor en cualquier momento: `Ctrl + C` en la terminal.

---

## Paso 3 — Tus tickets

Todo lo que tienes que completar está en `routes/sabores.js`.
Cada ticket tiene un comentario que explica qué debe hacer la ruta y una pista de cómo lograrlo.

| Ticket | Ruta | Qué debe devolver |
|--------|------|-------------------|
| 1 | `GET /sabores` | El array completo de sabores |
| 2 | `GET /sabores/info` | Nombre, dirección y horario del local |
| 🔥 Bonus | `GET /sabores/:id` | El sabor que tenga ese id |

---

## Paso 4 — Prueba cada ticket

Después de completar cada ticket, abre `test.http` y presiona **Send Request**
encima de la petición correspondiente.

Si la ruta está bien hecha, verás el JSON en el panel de la derecha.
Si algo falla, verás un error — léelo con calma, casi siempre el mensaje dice exactamente qué pasó.

---

## Estructura del proyecto

```
frostylab-api/
├── server.js          → levanta el servidor (no tocar)
├── routes/
│   └── sabores.js     → aquí están tus tickets ✏️
├── data/
│   └── menu.js        → los datos del menú (no tocar)
├── test.http          → peticiones para probar
└── package.json
```

> Solo necesitas editar `routes/sabores.js`. El resto ya está listo.