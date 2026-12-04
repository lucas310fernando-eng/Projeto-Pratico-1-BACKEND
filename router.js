
const express = require('express');

const router = express.Router();

router.get('/cep/:cep', async (req, res) => {

    // Recebe o CEP e remove os hífens
    const cep = req.params.cep.replace(/-/g, '');

    // Validação do CEP
    if (!/^\d{8}$/.test(cep)) {
        return res.status(400).json({
            erro: 'CEP inválido. Informe exatamente oito dígitos.'
        });
    }

    // Configuração do limite de cinco segundos
    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 5000);

    try {

        // Requisição à API externa ViaCEP
        const response = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`,
            {
                signal: controller.signal
            }
        );

        // Verifica o status HTTP da API externa
        if (!response.ok) {
            return res.status(502).json({
                erro: 'Falha na comunicação com a API ViaCEP.'
            });
        }

        // Interpreta a resposta JSON
        const dados = await response.json();

        // Verifica se o CEP existe
        if (dados.erro === true || dados.erro === 'true') {
            return res.status(404).json({
                erro: 'CEP não encontrado.'
            });
        }

        // Seleciona apenas as informações solicitadas
        const endereco = {
            cep: dados.cep,
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf
        };

        // Retorna os dados ao cliente
        return res.status(200).json(endereco);

    } catch (error) {

        // Trata o tempo limite da requisição
        if (controller.signal.aborted) {
            return res.status(504).json({
                erro: 'Tempo limite de cinco segundos excedido.'
            });
        }

        // Trata outras falhas na consulta externa
        console.error('Erro ao consultar o ViaCEP:', error);

        return res.status(502).json({
            erro: 'Não foi possível consultar a API ViaCEP.'
        });

    } finally {

        // Encerra o temporizador
        clearTimeout(timeout);
    }
});

module.exports = router;
