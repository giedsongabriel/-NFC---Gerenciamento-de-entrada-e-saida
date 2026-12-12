
const banco = require("../lib/banco");

module.exports = async (req, res) => {
    if (req.method !== "GET") {
        return res.status(405).json({
            erro: "Método não permitido"
        });
    }

    try {
        const resultado = await banco.execute(
            "SELECT COUNT(*) AS total FROM alunos"
        );

        const total = Number(resultado.rows[0].total);

        return res.status(200).json({
            totalAlunos: total
        });

    } catch (erro) {
        console.error("Erro ao consultar dashboard:", erro);

        return res.status(500).json({
            erro: "Erro ao consultar os dados do dashboard"
        });
    }
};
