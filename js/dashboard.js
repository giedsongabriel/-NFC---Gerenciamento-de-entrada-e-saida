
const API_DASHBOARD = "/api/dashboard";

// Elementos do Dashboard
const totalAlunos = document.getElementById("total-alunos");

// Carregar quantidade de alunos
async function carregarDashboard() {
    try {
        const resposta = await fetch(API_DASHBOARD);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar dados do Dashboard");
        }

        const dados = await resposta.json();

        totalAlunos.textContent = dados.totalAlunos;

    } catch (erro) {
        console.error("Erro ao carregar Dashboard:", erro);

        totalAlunos.textContent = "—";
    }
}

// Inicializar Dashboard
carregarDashboard();
