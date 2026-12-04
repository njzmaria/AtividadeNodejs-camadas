import service from '../services/equipamentosService'

async function listar(req, res) {
    try {
        const { nome_equip } = req.query
        const resultado = await service.listar(nome_equip)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados.'
        })
    }
}

async function listarPorId(req, res) {
    try {
        const { codEquip } = req.params
        const resultado = await service.listarPorId(codEquip)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json.resultado(todos)

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados.'
        })
    }
}

async function cadastrar(req, res) {
    try {
        const { nome_equip, quantidade, status_equip } = req.body
        const resultado = await service.cadastrar(nome_equip, quantidade, status_equip)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.status(201).json({
            mensagem: 'Registro cadastrado com sucesso.'
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados.'
        })

    }
}

async function alterar(req, res) {
    try {
        const { codEquip } = req.params
        const { nome_equip, quantidade, status_equip } = req.body
        const resultado = await service.alterar(codEquip, nome_equip, quantidade, status_equip)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: 'Registro alterado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados.'
        })
    }
}

async function excluir(req, res) {
    try {
        const { codEquip } = req.params
        const resultado = await service.excluir(codEquip)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: 'Registro excluido com sucesso.'
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados.'
        })

    }
}


export default {
    listar, listarPorId, cadastrar, alterar, excluir
}
