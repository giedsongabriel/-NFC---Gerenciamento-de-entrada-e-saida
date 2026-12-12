
const API_ALUNOS = "/api/alunos";

// ELEMENTOS DA PÁGINA
const tabela = document.getElementById("tabela-alunos");
const contador = document.getElementById("total-registros");

const modal = document.getElementById("modal-cadastro");
const botaoCadastrar = document.getElementById("btn-cadastrar-aluno");
const botaoFechar = document.getElementById("btn-fechar-modal");
const botaoCancelar = document.getElementById("btn-cancelar-cadastro");

const formulario = document.getElementById("form-cadastro-aluno");

const tituloModal = document.getElementById("titulo-modal");
const descricaoModal = document.getElementById("descricao-modal");

const campoNome = document.getElementById("nome-completo");
const campoTurma = document.getElementById("turma");
const campoCodigo = document.getElementById("codigo-acesso");

const botaoSalvar = document.getElementById("btn-salvar-aluno");

let alunoEditandoId = null;

// MENSAGEM DE STATUS
const mensagem = document.createElement("p");
mensagem.style.fontSize = "12px";
mensagem.style.marginTop = "12px";
formulario.appendChild(mensagem);


// PROTEGER TEXTO HTML
function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}


// GERAR INICIAIS
function iniciais(nome) {
    return nome
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(parte => parte[0])
        .join("")
        .toUpperCase();
}


// CARREGAR ALUNOS
async function carregarAlunos() {
    tabela.innerHTML = `
        <tr>
            <td colspan="5" style="text-align:center;">
                Carregando alunos...
            </td>
        </tr>
    `;

    try {
        const resposta = await fetch(API_ALUNOS);

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar os alunos.");
        }

        const alunos = await resposta.json();

        contador.textContent = `${alunos.length} aluno(s)`;

        if (alunos.length === 0) {
            tabela.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center;">
                        Nenhum aluno cadastrado.
                    </td>
                </tr>
            `;
            return;
        }

        tabela.innerHTML = alunos.map(aluno => `
            <tr>
                <td>${Number(aluno.id)}</td>

                <td>
                    <div class="student">
                        <div class="avatar">
                            ${escaparHTML(iniciais(aluno.nome_completo))}
                        </div>
                        ${escaparHTML(aluno.nome_completo)}
                    </div>
                </td>

                <td>
                    <span class="class-badge">
                        ${escaparHTML(aluno.turma)}
                    </span>
                </td>

                <td>${escaparHTML(aluno.codigo_acesso)}</td>

                <td>
                    <button
                        type="button"
                        class="btn-editar-aluno"
                        data-id="${Number(aluno.id)}"
                        title="Editar aluno"
                        aria-label="Editar aluno"
                    >
                        <i class="fa-solid fa-pen"></i>
                    </button>
                </td>
            </tr>
        `).join("");

    } catch (erro) {
        console.error(erro);

        contador.textContent = "Erro";

        tabela.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">
                    Não foi possível carregar os alunos.
                </td>
            </tr>
        `;
    }
}


// ABRIR MODAL DE CADASTRO
function abrirCadastro() {
    alunoEditandoId = null;
    formulario.reset();

    tituloModal.textContent = "Cadastrar aluno";
    descricaoModal.textContent = "Preencha os dados do novo aluno.";

    botaoSalvar.innerHTML = `
        <i class="fa-solid fa-floppy-disk"></i>
        Salvar aluno
    `;

    mensagem.textContent = "";
    modal.classList.add("active");
}


// ABRIR MODAL DE EDIÇÃO
function abrirEdicao(aluno) {
    alunoEditandoId = Number(aluno.id);

    campoNome.value = aluno.nome_completo;
    campoTurma.value = aluno.turma;
    campoCodigo.value = aluno.codigo_acesso;

    tituloModal.textContent = "Editar aluno";
    descricaoModal.textContent = "Atualize os dados do aluno.";

    botaoSalvar.innerHTML = `
        <i class="fa-solid fa-floppy-disk"></i>
        Salvar alterações
    `;

    mensagem.textContent = "";
    modal.classList.add("active");
}


// BOTÃO CADASTRAR
botaoCadastrar.addEventListener("click", abrirCadastro);


// BOTÃO EDITAR
tabela.addEventListener("click", async evento => {
    const botao = evento.target.closest(".btn-editar-aluno");

    if (!botao) return;

    const id = Number(botao.dataset.id);

    try {
        const resposta = await fetch(API_ALUNOS);

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar os alunos.");
        }

        const alunos = await resposta.json();
        const aluno = alunos.find(item => Number(item.id) === id);

        if (!aluno) {
            throw new Error("Aluno não encontrado.");
        }

        abrirEdicao(aluno);

    } catch (erro) {
        alert(erro.message);
    }
});


// FECHAR MODAL
function fecharModal() {
    modal.classList.remove("active");
    alunoEditandoId = null;
    formulario.reset();
    mensagem.textContent = "";
}

botaoFechar.addEventListener("click", fecharModal);
botaoCancelar.addEventListener("click", fecharModal);

modal.addEventListener("click", evento => {
    if (evento.target === modal) {
        fecharModal();
    }
});


// SALVAR CADASTRO OU EDIÇÃO
formulario.addEventListener("submit", async evento => {
    evento.preventDefault();

    const editando = alunoEditandoId !== null;

    const dados = {
        nome_completo: campoNome.value.trim(),
        turma: campoTurma.value.trim(),
        codigo_acesso: campoCodigo.value.trim()
    };

    if (editando) {
        dados.id = alunoEditandoId;
    }

    botaoSalvar.disabled = true;
    botaoSalvar.textContent = editando ? "Salvando..." : "Cadastrando...";
    mensagem.textContent = "";

    try {
        const resposta = await fetch(API_ALUNOS, {
            method: editando ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.erro || "Não foi possível salvar o aluno."
            );
        }

        mensagem.textContent = editando
            ? "Aluno atualizado com sucesso!"
            : "Aluno cadastrado com sucesso!";

        mensagem.style.color = "green";

        await carregarAlunos();

        setTimeout(fecharModal, 1000);

    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.style.color = "#c5221f";

    } finally {
        botaoSalvar.disabled = false;

        botaoSalvar.innerHTML = editando
            ? `<i class="fa-solid fa-floppy-disk"></i> Salvar alterações`
            : `<i class="fa-solid fa-floppy-disk"></i> Salvar aluno`;
    }
});


// INICIALIZAÇÃO
carregarAlunos();
