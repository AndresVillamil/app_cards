# Esta aplicación utiliza una API Fake desde el archivo server

// Simulación de API de empleados
app.get("/api/empleados", (req, res) => {
    res.json([
        { id: 1, nombre: "Juan Pérez", cargo: "Backend Developer" },
        { id: 2, nombre: "Ana Gómez", cargo: "Data Analyst" },
        { id: 3, nombre: "Carlos Ruiz", cargo: "UX Designer" }
    ]);
});

Se ejecuta con nodemon server.js

para compartir localhost:

npx tunnelmole "puerto" 

![alt text](image.png)

o

Instalación global Node.js:

npm install -g tunnelmole

Ejecutar:

![alt text](image-1.png)


URL: https://tunnelmole.com/#
