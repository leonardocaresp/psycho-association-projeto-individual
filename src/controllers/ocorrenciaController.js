var ocorrenciaModel = require("../models/ocorrenciaModel");

function classificacaoValida(classificacao) {
    var classificacoesPermitidas = [
        "Poderes Psíquicos",
        "Espíritos e Possessões",
        "Organizações Psíquicas",
        "Fenômenos Anômalos"
    ];

    return classificacoesPermitidas.includes(classificacao);
}

function listar(req, res) {
    var idUsuario = req.params.idUsuario;

    ocorrenciaModel.listar()
        .then(function (resultado) {
            if (resultado.length > 0) {
                res.status(200).json(resultado);
            } else {
                res.status(204).send("Nenhum resultado encontrado!");
            }
        })
        .catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao buscar as ocorrências: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function listarJogo(req, res) {
    var idUsuario = req.params.idUsuario;

    ocorrenciaModel.listarJogo(idUsuario)
        .then(function (resultado) {
            if (resultado.length > 0) {
                res.status(200).json(resultado);
            } else {
                res.status(204).send("Nenhum resultado encontrado!");
            }
        })
        .catch(function (erro) {
            console.log(erro);
            console.log("Houve um erro ao buscar as ocorrências: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function publicar(req, res) {
    var titulo = req.body.titulo;
    var classificacao = req.body.classificacao;
    var status = req.body.status;
    var local = req.body.local;
    var descricao = req.body.descricao;
    var idUsuario = req.params.idUsuario;

    if (titulo == undefined) {
        res.status(400).send("O título está indefinido!");
    } else if (classificacao == undefined) {
        res.status(400).send("A classificação está indefinida!");
    } else if (status == undefined) {
        res.status(400).send("O status está indefinido!");
    } else if (local == undefined) {
        res.status(400).send("O local está indefinido!");
    } else if (descricao == undefined) {
        res.status(400).send("A descrição está indefinida!");
    } else if (idUsuario == undefined) {
        res.status(403).send("O id do usuário está indefinido!");
    } else if (!classificacaoValida(classificacao)) {
        res.status(400).send("Classificação inválida!");
    } else {
        ocorrenciaModel.publicar(titulo, classificacao, status, local, descricao, idUsuario)
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                console.log(erro);
                console.log("Houve um erro ao realizar o post: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

function editar(req, res) {
    var idOcorrencia = req.params.idOcorrencia;
    var idUsuario = req.body.idUsuario;
    var titulo = req.body.titulo;
    var classificacao = req.body.classificacao;
    var status = req.body.status;
    var local = req.body.local;
    var descricao = req.body.descricao;

    if (idOcorrencia == undefined) {
        res.status(403).send("O id da ocorrência está indefinido!");
    } else if (idUsuario == undefined) {
        res.status(403).send("O id do usuário está indefinido!");
    } else if (titulo == undefined) {
        res.status(400).send("O título está indefinido!");
    } else if (classificacao == undefined) {
        res.status(400).send("A classificação está indefinida!");
    } else if (status == undefined) {
        res.status(400).send("O status está indefinido!");
    } else if (local == undefined) {
        res.status(400).send("O local está indefinido!");
    } else if (descricao == undefined) {
        res.status(400).send("A descrição está indefinida!");
    } else if (!classificacaoValida(classificacao)) {
        res.status(400).send("Classificação inválida!");
    } else {
        ocorrenciaModel.buscarPorId(idOcorrencia)
            .then(function (resultadoOcorrencia) {
                if (resultadoOcorrencia.length === 0) {
                    return res.status(404).send("Ocorrência não encontrada.");
                }

                var idCriadorOcorrencia = resultadoOcorrencia[0].fk_usuario;

                if (String(idCriadorOcorrencia) !== String(idUsuario)) {
                    return res.status(403).send("Apenas o usuário criador pode editar esta ocorrência.");
                }

                ocorrenciaModel.editar(idOcorrencia, titulo, classificacao, status, local, descricao)
                    .then(function (resultado) {
                        res.json(resultado);
                    })
                    .catch(function (erro) {
                        console.log(erro);
                        console.log("Houve um erro ao editar a ocorrência: ", erro.sqlMessage);
                        res.status(500).json(erro.sqlMessage);
                    });
            })
            .catch(function (erro) {
                console.log(erro);
                console.log("Houve um erro ao validar o dono da ocorrência: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

function resolverOcorrencia(req, res) {
    var idOcorrencia = req.params.idOcorrencia;

    if (idOcorrencia == undefined) {
        res.status(403).send("O id da ocorrência está indefinido!");
    } else {
        
                ocorrenciaModel.resolverOcorrencia(idOcorrencia)
                    .then(function (resultado) {
                        res.json(resultado);
                    })
                    .catch(function (erro) {
                        console.log(erro);
                        console.log("Houve um erro ao resolver a ocorrência: ", erro.sqlMessage);
                        res.status(500).json(erro.sqlMessage);
                    });
           
    }
}

function deletar(req, res) {
    var idOcorrencia = req.params.idOcorrencia;
    var idUsuario = req.params.idUsuario;

    if (idOcorrencia == undefined) {
        res.status(403).send("O id da ocorrência está indefinido!");
    } else if (idUsuario == undefined) {
        res.status(403).send("O id do usuário está indefinido!");
    } else {
        ocorrenciaModel.buscarPorId(idOcorrencia)
            .then(function (resultadoOcorrencia) {
                if (resultadoOcorrencia.length === 0) {
                    return res.status(404).send("Ocorrência não encontrada.");
                }

                var idCriadorOcorrencia = resultadoOcorrencia[0].fk_usuario;

                if (String(idCriadorOcorrencia) !== String(idUsuario)) {
                    return res.status(403).send("Apenas o usuário criador pode excluir esta ocorrência.");
                }

                ocorrenciaModel.deletar(idOcorrencia)
                    .then(function (resultado) {
                        res.json(resultado);
                    })
                    .catch(function (erro) {
                        console.log(erro);
                        console.log("Houve um erro ao deletar a ocorrência: ", erro.sqlMessage);
                        res.status(500).json(erro.sqlMessage);
                    });
            })
            .catch(function (erro) {
                console.log(erro);
                console.log("Houve um erro ao validar o dono da ocorrência: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

module.exports = {
    listar,
    publicar,
    editar,
    deletar,
    listarJogo,
    resolverOcorrencia
};
