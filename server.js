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
        { id: 3, nombre: "Carlos Ruiz", cargo: "UX Designer" },
        { id: 4, nombre: "María López", cargo: "Project Manager" },
            { id: 5, nombre: "Luis Fernández", cargo: "Frontend Developer" },
                { id: 6, nombre: "Sofía Martínez", cargo: "QA Engineer" },
                { id: 7, nombre: "Diego Sánchez", cargo: "DevOps Engineer" },
                { id: 8, nombre: "Laura Torres", cargo: "Data Scientist" },
                { id: 9, nombre: "Miguel Ramírez", cargo: "Mobile Developer" },
                { id: 10, nombre: "Elena García", cargo: "HR Specialist" }
    ]);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
