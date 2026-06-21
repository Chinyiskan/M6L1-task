// Este archivo es el "almacén" de datos.
// Por ahora los guardamos en memoria — más adelante usaremos una base de datos real.
const sabores = [
    { id: 1, nombre: "Fresa Salvaje",    precio: 4500, disponible: true  },
    { id: 2, nombre: "Mango Explosivo",  precio: 4500, disponible: true  },
    { id: 3, nombre: "Chocolate Oscuro", precio: 5000, disponible: true  },
    { id: 4, nombre: "Limón Glacial",    precio: 4000, disponible: false },
    { id: 5, nombre: "Vainilla Cósmica", precio: 4000, disponible: true  }
];

// Exportamos el array para que otros archivos puedan usarlo
module.exports = sabores;