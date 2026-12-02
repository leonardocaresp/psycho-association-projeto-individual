var examesModel = require("../models/examesModel");

function enviar(req, res) {
  var idUsuario = req.body.idUsuarioServer;
  var poderesPsiquicos = req.body.poderesPsiquicosServer;
  var espiritos = req.body.espiritosServer;
  var organizacoes = req.body.organizacoesServer;
  var personagens = req.body.personagensServer;

  examesModel.enviar(idUsuario, poderesPsiquicos, espiritos, organizacoes, personagens)
    .then(function (resultado) {
      res.json(resultado);
    })
    .catch(function (erro) {
      console.log(erro);
      console.log(
        "\nHouve um erro ao enviar o resultado! Erro: ",
        erro.sqlMessage,
      );
      res.status(500).json(erro.sqlMessage);
    });
}

function buscarDadosQuiz(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    if (Number.isNaN(idUsuario) || idUsuario <= 0) {
        res.status(400).json("Id de usuário inválido.");
        return;
    }

    examesModel.buscarResumoIndividual(idUsuario).then(function (resultadoResumoIndividual) {
        examesModel.buscarUltimaTentativa(idUsuario).then(function (resultadoUltimaTentativa) {
            examesModel.buscarRanking().then(function (resultadoRanking) {
                examesModel.buscarResumoGeral().then(function (resultadoResumoGeral) {

                    let resumoIndividual = null;
                    let ultimaTentativa = null;
                    let ranking = [];
                    let resumoGeral = null;

                    if (resultadoResumoIndividual.length > 0) {
                        resumoIndividual = resultadoResumoIndividual[0];
                    }

                    if (resultadoUltimaTentativa.length > 0) {
                        ultimaTentativa = resultadoUltimaTentativa[0];
                    }

                    if (resultadoRanking.length > 0) {
                        ranking = resultadoRanking;
                    }

                    if (resultadoResumoGeral.length > 0) {
                        resumoGeral = resultadoResumoGeral[0];
                    }

                    res.status(200).json({
                        resumoIndividual: resumoIndividual,
                        ultimaTentativa: ultimaTentativa,
                        ranking: ranking,
                        resumoGeral: resumoGeral
                    });

                }).catch(function (erro) {
                    console.log(erro);
                    console.log("Houve um erro ao buscar o resumo geral do exame.", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                });
            }).catch(function (erro) {
                console.log(erro);
                console.log("Houve um erro ao buscar o ranking do exame.", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
        }).catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao buscar a última tentativa do exame.", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar o resumo individual do exame.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarDadosQuizUltimaTentativa(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    if (Number.isNaN(idUsuario) || idUsuario <= 0) {
        res.status(400).json("Id de usuário inválido.");
        return;
    }

    examesModel.buscarUltimaTentativa(idUsuario).then(function (resultado) {
        if (resultado.length === 0) {
            res.status(204).send("Nenhum resultado encontrado!");
            return;
        }

        var ultimaTentativa = resultado[0];
        var percentual = Number(ultimaTentativa.perc_acerto);

        if (Number.isNaN(percentual)) {
            percentual = 0;
        }

        res.status(200).json({
            pontuacaoFinal: Number(ultimaTentativa.acertos_totais),
            percentual: Math.round(percentual),
            acertosPorCategoria: {
                poderesPsiquicos: Number(ultimaTentativa.acertos_poderes_psiquicos),
                espiritos: Number(ultimaTentativa.acertos_espiritos),
                organizacoes: Number(ultimaTentativa.acertos_organizacoes),
                personagens: Number(ultimaTentativa.acertos_personagens)
            }
        });

    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os dados da última tentativa do exame.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
  enviar,
  buscarDadosQuiz,
  buscarDadosQuizUltimaTentativa
};
