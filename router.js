
const express = require('express');

const router = express.Router();

// Endpoint para consulta de CEP
router.get('/cep/:cep', async (req, res) => {

    // Recebe o CEP e remove os hífens
    const cep = req.params.cep.replace(/-/g, '');

    // Valida se o CEP possui exatamente oito dígitos
    if (!/^\d{8}$/.test(cep)) {
        return res.status(400).json({
            erro: 'CEP inválido. Informe exatamente oito dígitos.'
        });
    }

    try {

        // Realiza a requisição à API externa
        const response = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`
        );

        // Verifica o status HTTP da resposta
        if (!response.ok) {
            return res.status(502).json({
                erro: 'Falha na comunicação com a API ViaCEP.'
            });
        }

        // Converte a resposta para JSON
        const dados = await response.json();

        // Verifica se o CEP existe
        if (dados.erro === true || dados.erro === 'true') {
            return res.status(404).json({
                erro: 'CEP não encontrado.'
            });
        }

        // Retorna apenas as informações relevantes
        return res.status(200).json({
            cep: dados.cep,
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            localidade: dados.localidade,
            uf: dados.uf
        });

    } catch (error) {

        console.error('Erro ao consultar o ViaCEP:', error);

        return res.status(502).json({
            erro: 'Não foi possível consultar o CEP.'
        });
    }
});

module.exports = router;
