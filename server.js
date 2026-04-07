const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Simulación de API de empleados
app.get("/api/empleados", (req, res) => {
    res.json([
        { id: 1, nombre: "Juan Pérez", cargo: "Backend Developer" },
        { id: 2, nombre: "Ana Gómez", cargo: "Data Analyst" },
        { id: 3, nombre: "Carlos Ruiz", cargo: "UX Designer" }
    ]);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
