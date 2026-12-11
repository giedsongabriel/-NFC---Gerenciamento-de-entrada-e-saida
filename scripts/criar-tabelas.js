
const banco = require("../api/banco");

async function criarTabelas() {
    try {
        // Tabela de alunos
        await banco.execute(`
            CREATE TABLE IF NOT EXISTS alunos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome_completo TEXT NOT NULL,
                turma TEXT NOT NULL,
                codigo_acesso TEXT NOT NULL UNIQUE
            )
        `);

        // Tabela de movimentações
        await banco.execute(`
            CREATE TABLE IF NOT EXISTS movimentacoes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                aluno_id INTEGER NOT NULL,
                data_hora TEXT NOT NULL DEFAULT (
                    strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
                ),
                acao TEXT NOT NULL CHECK (
                    acao IN ('saida', 'entrada')
                ),
                FOREIGN KEY (aluno_id) REFERENCES alunos(id)
            )
        `);

        // Índices para facilitar as consultas
        await banco.execute(`
            CREATE INDEX IF NOT EXISTS idx_movimentacoes_aluno
            ON movimentacoes(aluno_id)
        `);

        await banco.execute(`
            CREATE INDEX IF NOT EXISTS idx_movimentacoes_data
            ON movimentacoes(data_hora)
        `);

        console.log("Tabelas criadas com sucesso!");

    } catch (erro) {
        console.error("Erro ao criar tabelas:", erro);
        process.exitCode = 1;
    } finally {
        banco.close();
    }
}

criarTabelas();
