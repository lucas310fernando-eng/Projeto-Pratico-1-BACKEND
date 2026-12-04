
# Consulta CEP

## Projeto Prático 1 – Consumo de APIs Externas

Projeto desenvolvido para a disciplina de Backend do curso de Análise e Desenvolvimento de Sistemas (ADS).

## 1. Objetivo

Desenvolver uma aplicação utilizando Node.js e Express.js capaz de receber um CEP, consultar a API externa ViaCEP, validar e tratar os dados recebidos e apresentar as informações relevantes ao usuário por meio de uma interface web.

## 2. Tecnologias utilizadas

- Node.js
- Express.js
- JavaScript
- HTML5
- CSS3
- Fetch API
- ViaCEP
- AbortController
- Nodemon
- Git
- GitHub

## 3. Estrutura do projeto

    consulta-cep/
    ├── app.js
    ├── router.js
    ├── package.json
    ├── package-lock.json
    ├── .gitignore
    ├── README.md
    └── public/
        ├── index.html
        └── script.js

### Responsabilidades dos arquivos

- app.js: configuração e inicialização do servidor Express.
- router.js: gerenciamento das rotas, validação do CEP, consumo da API externa e tratamento de erros.
- index.html: estrutura e estilização da interface.
- script.js: captura dos dados, comunicação com o backend e manipulação da interface.
- package.json: gerenciamento das dependências e scripts de execução.

## 4. Funcionalidades

### Backend

- Endpoint GET /api/cep/:cep.
- Recebimento de CEP como parâmetro de rota.
- Remoção de hífens.
- Validação de exatamente oito dígitos.
- Consumo da API ViaCEP utilizando Fetch API.
- Operações assíncronas com async e await.
- Verificação do status HTTP com response.ok.
- Interpretação dos dados utilizando response.json().
- Seleção das informações relevantes.
- Tratamento de exceções com try/catch/finally.
- Timeout de cinco segundos com AbortController.
- Retorno de códigos HTTP e mensagens adequadas.

### Frontend

- Interface responsiva utilizando HTML, CSS e JavaScript.
- Campo para entrada do CEP.
- Botão de consulta.
- Integração com o backend utilizando Fetch API.
- Apresentação organizada dos dados do endereço.
- Mensagem de carregamento durante a consulta.
- Desabilitação do botão durante o processamento.
- Exibição das mensagens de erro.
- Reabilitação do botão utilizando finally.

## 5. Arquitetura da aplicação

    Usuário
       |
    Frontend (HTML, CSS e JavaScript)
       |
    Servidor Express (app.js)
       |
    Roteamento e validação (router.js)
       |
    API externa ViaCEP
       |
    Tratamento e filtragem dos dados
       |
    Resposta JSON
       |
    Apresentação do endereço ao usuário

## 6. Documentação da API

### Consultar CEP

Método: GET

Endpoint: /api/cep/:cep

Exemplo de requisição:

    GET http://localhost:3000/api/cep/01001000

Exemplo de resposta:

```json
{
    "cep": "01001-000",
    "logradouro": "Praça da Sé",
    "bairro": "Sé",
    "cidade": "São Paulo",
    "estado": "SP"
}
```

### Códigos de status HTTP

| Código | Descrição |
|--------|-----------|
| 200 | Consulta realizada com sucesso |
| 400 | CEP inválido |
| 404 | CEP não encontrado |
| 502 | Falha na comunicação ou resposta da API externa |
| 504 | Tempo limite da requisição excedido |

### Exemplo de resposta de erro

```json
{
    "erro": "CEP inválido. Informe exatamente oito dígitos."
}
```

## 7. Instalação e execução

### Pré-requisitos

- Node.js 18 ou superior, preferencialmente uma versão LTS suportada.
- npm.
- Git.
- Conexão com a internet para consultar o ViaCEP.

### Clonar o repositório

```bash
git clone https://github.com/lucas310fernando-eng/Projeto-Pratico-1-BACKEND.git
```

### Acessar o diretório

```bash
cd Projeto-Pratico-1-BACKEND
```

### Instalar as dependências

```bash
npm install
```

### Executar em modo de desenvolvimento

```bash
npm run dev
```

### Executar normalmente

```bash
npm start
```

### Acessar a aplicação

http://localhost:3000

## 8. Testes da aplicação

Os testes foram realizados manualmente, verificando o comportamento do frontend e do backend.

| Cenário | Entrada | Resultado esperado | Situação |
|---------|---------|--------------------|----------|
| CEP válido | 01001000 | HTTP 200 | Aprovado |
| CEP com hífen | 01001-000 | HTTP 200 | Aprovado |
| CEP incompleto | 12345 | HTTP 400 | Aprovado |
| CEP com letras | 1234ABCD | HTTP 400 | Aprovado |
| CEP inexistente | 99999999 | HTTP 404 | Aprovado |
| Campo vazio | Sem valor | Validação local | Aprovado |
| Falha na conexão | 01001000 | Mensagem de erro adequada | Aprovado |
| Timeout | 01001000 | HTTP 504 | Aprovado |

Também foram verificados os mecanismos de carregamento, desabilitação e reabilitação do botão de consulta.

## 9. API externa utilizada

ViaCEP: https://viacep.com.br/

Formato da consulta:

    https://viacep.com.br/ws/{cep}/json/

## 10. Conceitos aplicados

- Consumo de APIs externas.
- Arquitetura cliente-servidor.
- Separação de responsabilidades.
- Programação assíncrona.
- Requisições HTTP.
- Manipulação de JSON.
- Expressões regulares.
- Tratamento de exceções.
- Controle de timeout.
- Manipulação do DOM.
- Integração entre frontend e backend.
- Controle de versionamento.

## 11. Autor

Lucas Martins Fernando

Curso: Análise e Desenvolvimento de Sistemas

Disciplina: Backend

## 12. Status do projeto

Concluído.
