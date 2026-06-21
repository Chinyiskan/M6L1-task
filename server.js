const express = require("express");
const app = express();
const PORT = 3000;

// Importamos el router de sabores
// Un router es como un "mini servidor" que agrupa rutas relacionadas
const saboresRouter = require("./routes/sabores");

// Le decimos a Express: todo lo que llegue a /sabores,
// mándaselo al router de sabores
app.use("/sabores", saboresRouter);

// Arrancamos el servidor en el puerto 3000
app.listen(PORT, () => {
    console.log(`FrostyLab API corriendo en http://localhost:${PORT}`);
});
