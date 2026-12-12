
const express = require("express");
const path = require("path");
const alunosApi = require("./api/alunos");
const dashboardApi = require("./api/dashboard");

const app = express();
const PORT = 3000;

app.use(express.json());

// API de alunos
app.all("/api/alunos", alunosApi);

//API da DAshboard
app.all("/api/dashboard", dashboardApi);

// Páginas HTML
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/index.html", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});
app.get("/alunos.html", (req, res) => {
    res.sendFile(path.join(__dirname, "alunos.html"));
});

// Arquivos CSS e JavaScript
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/js", express.static(path.join(__dirname, "js")));

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Servidor iniciado: http://localhost:${PORT}`);
});
