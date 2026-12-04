
// Captura dos elementos HTML
const formulario = document.getElementById('formConsulta');
const campoCep = document.getElementById('cep');
const botaoConsultar = document.getElementById('btnConsultar');
const carregamento = document.getElementById('carregamento');
const mensagemErro = document.getElementById('erro');
const resultado = document.getElementById('resultado');

// Evento de envio do formulário
formulario.addEventListener('submit', async (event) => {

    // Impede o recarregamento da página
    event.preventDefault();

    // Impede consultas simultâneas
    if (botaoConsultar.disabled) {
        return;
    }

    // Captura o CEP informado
    const cep = campoCep.value.trim();

    // Limpa os resultados anteriores
    mensagemErro.hidden = true;
    mensagemErro.textContent = '';
    resultado.hidden = true;

    // Validação do campo vazio
    if (!cep) {
        mensagemErro.textContent = 'Informe um CEP para realizar a consulta.';
        mensagemErro.hidden = false;
        campoCep.focus();
        return;
    }

    // Exibe o carregamento
    carregamento.hidden = false;

    // Desabilita o botão durante a consulta
    botaoConsultar.disabled = true;
    botaoConsultar.textContent = 'Consultando...';

    try {

        // Realiza a requisição ao backend
        const response = await fetch(
            `/api/cep/${encodeURIComponent(cep)}`
        );

        // Interpreta a resposta JSON
        const dados = await response.json();

        // Verifica o status HTTP
        if (!response.ok) {
            throw new Error(
                dados.erro || 'Não foi possível consultar o CEP.'
            );
        }

        // Apresenta as informações do endereço
        document.getElementById('resultadoCep').textContent =
            dados.cep || 'Não informado';

        document.getElementById('logradouro').textContent =
            dados.logradouro || 'Não informado';

        document.getElementById('bairro').textContent =
            dados.bairro || 'Não informado';

        document.getElementById('cidade').textContent =
            dados.cidade || 'Não informado';

        document.getElementById('estado').textContent =
            dados.estado || 'Não informado';

        // Exibe o resultado
        resultado.hidden = false;

    } catch (error) {

        // Trata falhas de conexão com o backend
        if (error instanceof TypeError) {
            mensagemErro.textContent =
                'Falha na conexão com o servidor. Tente novamente.';
        } else if (error instanceof SyntaxError) {
            mensagemErro.textContent =
                'O servidor retornou uma resposta inválida.';
        } else {
            mensagemErro.textContent = error.message;
        }

        // Exibe a mensagem de erro
        mensagemErro.hidden = false;

    } finally {

        // Oculta o carregamento
        carregamento.hidden = true;

        // Reabilita o botão de consulta
        botaoConsultar.disabled = false;

        // Restaura o texto original
        botaoConsultar.textContent = 'Consultar CEP';
    }
});
