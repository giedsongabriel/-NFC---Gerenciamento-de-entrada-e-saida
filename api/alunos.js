
const banco = require("./banco");

module.exports = async function (req, res) {
    try {
        // CONSULTAR ALUNOS
        if (req.method === "GET") {
            const resultado = await banco.execute(`
                SELECT id, nome_completo, turma, codigo_acesso
                FROM alunos
                ORDER BY nome_completo
            `);

            const alunos = resultado.rows.map(aluno => ({
                id: Number(aluno.id),
                nome_completo: aluno.nome_completo,
                turma: aluno.turma,
                codigo_acesso: aluno.codigo_acesso
            }));

            return res.status(200).json(alunos);
        }

        // CADASTRAR ALUNO
        if (req.method === "POST") {
            const { nome_completo, turma, codigo_acesso } = req.body || {};

            if (
                !nome_completo?.trim() ||
                !turma?.trim() ||
                !codigo_acesso?.trim()
            ) {
                return res.status(400).json({
                    erro: "Preencha todos os campos."
                });
            }

            await banco.execute({
                sql: `
                    INSERT INTO alunos (
                        nome_completo,
                        turma,
                        codigo_acesso
                    )
                    VALUES (?, ?, ?)
                `,
                args: [
                    nome_completo.trim(),
                    turma.trim(),
                    codigo_acesso.trim()
                ]
            });

            return res.status(201).json({
                mensagem: "Aluno cadastrado com sucesso!"
            });
        }

        return res.status(405).json({
            erro: "Método não permitido."
        });

    } catch (erro) {
        console.error("Erro na API de alunos:", erro);

        if (erro.message?.includes("UNIQUE constraint failed")) {
            return res.status(409).json({
                erro: "Esse código NFC já está cadastrado."
            });
        }

        return res.status(500).json({
            erro: "Erro interno ao processar a solicitação."
        });
    }
};
