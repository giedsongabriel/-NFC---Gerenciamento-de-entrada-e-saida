# Registro de movimentação NFC 

Sistema de gerenciamento de entrada e saída de alunos utilizando tecnologia NFC/RFID.

O projeto tem como objetivo automatizar o registro das movimentações dos estudantes por meio de cartões de identificação, permitindo acompanhar as entradas e saídas pela plataforma.

## Tecnologias utilizadas

| Tecnologia | Função no projeto |
|---|---|
| HTML5 | Estrutura das páginas do sistema. |
| CSS3 | Estilização e organização visual da interface. |
| JavaScript | Funcionalidades e comunicação entre o site e as APIs. |
| Node.js | Execução do JavaScript no servidor. |
| Express | Criação do servidor local e gerenciamento das rotas. |
| Turso | Banco de dados utilizado para armazenar alunos e movimentações. |
| SQLite/libSQL | Tecnologia utilizada na estrutura e consulta do banco de dados. |
| ESP32 | Microcontrolador planejado para realizar a leitura dos cartões NFC/RFID. |

## Funcionalidades

- Cadastro de alunos.
- Listagem e edição de alunos.
- Armazenamento dos dados no Turso.
- Dashboard para acompanhamento do sistema.
- Consulta da quantidade de alunos cadastrados.
- Integração com leitor NFC/RFID em desenvolvimento.

## Estrutura do projeto

```text
projeto/
├── api/        Rotas da aplicação
├── css/        Arquivos de estilo
├── js/         Scripts do frontend
├── lib/        Conexão com o banco de dados
├── scripts/    Scripts auxiliares
├── index.html  Página principal
├── alunos.html Página de alunos
└── server.js   Servidor local
```

## Como executar

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd NOME_DO_PROJETO
```

Instale as dependências: (Requer Node.js instalado)

```bash
npm install
```

Configure o arquivo `.env.local` na raiz do projeto:

```env
TURSO_DATABASE_URL=sua_url
TURSO_AUTH_TOKEN=seu_token
```

Inicie o servidor:

```bash
npm start
```

Acesse:

```text
http://localhost:3000
```

## Desenvolvimento

O projeto está em desenvolvimento. As próximas etapas incluem a implementação do histórico de movimentações, o controle de entradas e saídas e a integração com o ESP32 para realizar as leituras dos cartões NFC/RFID.

---
