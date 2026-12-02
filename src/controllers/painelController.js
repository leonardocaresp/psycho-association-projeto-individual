var painelModel = require("../models/painelModel");

function montarRespostaPadrao(resultadoOcorrencias, resultadoPercentuais, resultadoOcorrenciasMensais) {
    let ocorrencias = {
        total: 0,
        em_investigacao: 0,
        resolvido: 0,
        sem_explicacao: 0,
        poderes_psiquicos: 0,
        espiritos_possessoes: 0,
        organizacoes_psiquicas: 0,
        fenomenos_anomalos: 0
    };

    let percentuais = {
        resolvidos: 0,
        em_investigacao: 0,
        sem_explicacao: 0
    };

    let ocorrenciasMensais = {
        janeiro: 0, 
        fevereiro: 0, 
        marco: 0, 
        abril: 0, 
        maio: 0, 
        junho: 0, 
        julho: 0, 
        agosto: 0, 
        setembro: 0, 
        outubro: 0, 
        novembro: 0, 
        dezembro: 0
    };

    if (resultadoOcorrencias.length > 0) {
        ocorrencias = resultadoOcorrencias[0];
    }

    if (resultadoPercentuais.length > 0) {
        percentuais = resultadoPercentuais[0];
    }

    if (resultadoOcorrenciasMensais.length > 0) {
        ocorrenciasMensais = resultadoOcorrenciasMensais[0];
    }

    return {
        ocorrencias,
        percentuais,
        ocorrenciasMensais
    };
}

function buscarDadosGerais(req, res) {
    painelModel.buscarOcorrenciasGerais().then(function (resultadoOcorrencias) {
        painelModel.buscarPercentuaisGerais().then(function (resultadoPercentuais) {
             painelModel.buscarOcorrenciasMensaisGeral().then(function (resultadoOcorrenciasMensais) {

                var resposta = montarRespostaPadrao(resultadoOcorrencias, resultadoPercentuais, resultadoOcorrenciasMensais);
                res.status(200).json(resposta);

            }).catch(function (erro) {
                console.log(erro);
                console.log("Houve um erro ao buscar os dados individuais do painel.", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
        }).catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao buscar os percentuais gerais do painel.", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os dados gerais do painel.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarDadosIndividuais(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    painelModel.buscarOcorrenciasIndividuais(idUsuario).then(function (resultadoOcorrencias) {
        painelModel.buscarPercentuaisIndividuais(idUsuario).then(function (resultadoPercentuais) {
            painelModel.buscarOcorrenciasMensaisIndividuais(idUsuario).then(function (resultadoOcorrenciasMensais) {

                var resposta = montarRespostaPadrao(resultadoOcorrencias, resultadoPercentuais, resultadoOcorrenciasMensais);
                res.status(200).json(resposta);

            }).catch(function (erro) {
                console.log(erro);
                console.log("Houve um erro ao buscar os dados individuais do painel.", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
        }).catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao buscar os percentuais individuais do painel.", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os dados individuais do painel.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
    buscarDadosGerais,
    buscarDadosIndividuais
};
