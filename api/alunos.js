
const banco = require("../lib/banco");

module.exports = async function (req, res) {
    try {

        // CONSULTAR ALUNOS
        if (req.method === "GET") {

            const resultado = await banco.execute(`
                SELECT
                    id,
                    nome_completo,
                    turma,
                    codigo_acesso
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

            const {
                nome_completo,
                turma,
                codigo_acesso
            } = req.body || {};

            if (
                typeof nome_completo !== "string" ||
                typeof turma !== "string" ||
                typeof codigo_acesso !== "string" ||
                !nome_completo.trim() ||
                !turma.trim() ||
                !codigo_acesso.trim()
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

        // EDITAR ALUNO
        if (req.method === "PUT") {

            const {
                id,
                nome_completo,
                turma,
                codigo_acesso
            } = req.body || {};

            if (
                !Number.isInteger(Number(id)) ||
                Number(id) <= 0 ||
                typeof nome_completo !== "string" ||
                typeof turma !== "string" ||
                typeof codigo_acesso !== "string" ||
                !nome_completo.trim() ||
                !turma.trim() ||
                !codigo_acesso.trim()
            ) {
                return res.status(400).json({
                    erro: "Informe um ID válido e preencha todos os campos."
                });
            }

            const resultado = await banco.execute({
                sql: `
                    UPDATE alunos
                    SET
                        nome_completo = ?,
                        turma = ?,
                        codigo_acesso = ?
                    WHERE id = ?
                `,
                args: [
                    nome_completo.trim(),
                    turma.trim(),
                    codigo_acesso.trim(),
                    Number(id)
                ]
            });

            if (resultado.rowsAffected === 0) {
                return res.status(404).json({
                    erro: "Aluno não encontrado."
                });
            }

            return res.status(200).json({
                mensagem: "Aluno atualizado com sucesso!"
            });
        }

        return res.status(405).json({
            erro: "Método não permitido."
        });

    } catch (erro) {

        console.error("Erro na API de alunos:", erro);

        if (erro.message?.includes("UNIQUE constraint failed")) {
            return res.status(409).json({
                erro: "Esse código RFID já está cadastrado."
            });
        }

        return res.status(500).json({
            erro: "Erro interno ao processar a solicitação."
        });
    }
};
