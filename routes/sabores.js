const express = require("express");
const router = express.Router();

// Importamos los datos desde el almacén
const sabores = require("../data/menu");

// ─────────────────────────────────────────────
// TICKET 1 — GET /sabores
// Cuando alguien llegue a esta ruta, debe recibir
// el array completo de sabores en formato JSON.
//
// 💡 Pista: usa res.json() y pásale el array sabores
// ─────────────────────────────────────────────
router.get("/", (req, res) => {
    // TODO: responde con el array completo de sabores

});

// ─────────────────────────────────────────────
// TICKET 2 — GET /sabores/info
// Esta ruta devuelve la información del local.
// El objeto ya está escrito — solo falta enviarlo.
//
// 💡 Pista: res.json() puede recibir un objeto directamente,
//    no solo arrays
// ─────────────────────────────────────────────
router.get("/info", (req, res) => {
    // TODO: responde con este objeto usando res.json()
    const infoLocal = {
        nombre:    "FrostyLab",
        direccion: "Calle 42 #18-30, Piso 2",
        horario:   "Lunes a Sábado 10am - 8pm",
        telefono:  "601 555 0192"
    };

});

// ─────────────────────────────────────────────
// 🔥 BONUS — GET /sabores/:id
// Esta ruta recibe un id en la URL y devuelve
// el sabor que tenga ese id.
//
// 💡 Pista 1: el id llega como texto en req.params.id
//    necesitas convertirlo a número con parseInt()
// 💡 Pista 2: usa .find() para buscar en el array sabores
// 💡 Pista 3: si no existe, responde con res.status(404).json(...)
// ─────────────────────────────────────────────
router.get("/:id", (req, res) => {
    // TODO: convierte req.params.id a número

    // TODO: busca el sabor en el array por id

    // TODO: si no existe, responde con status 404 y un mensaje de error

    // TODO: si existe, responde con el sabor encontrado

});

module.exports = router;