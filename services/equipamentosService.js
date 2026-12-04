import repository from '../repository/equipamentosRepository.js'

async function listar(nome_equip) {
    if (nome_equip) {
        const linhas = await repository.buscarPorNome(nome_equip)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum nome foi encontrado.'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}

async function listarPorId(codEquip) {
    const registro = await repository.buscarPorId(codEquip)

    if (registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro não encontrado.'
        }
    }
    return { dados: registro }
}

async function cadastrar(nome_equip, quantidade, status_equip) {
    if (!quantidade) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Erro ao cadastrar.'
        }
    }
    const novoRegistro = await repository.inserir(quantidade, status_equip)
    return { dados: novoRegistro }
}

async function alterar(codEquip, nome_equip, quantidade, status_equip) {
    const atualizado = await repository.atualizar(codEquip, quantidade, status_equip)

    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro não encontrado para ser alterado.'
        }
        return {
            dados: {
                codEquip: Number(codEquip),
                quantidade,
                status_equip
            }
        }
    }
}

async function excluir(codEquip) {
    const excluido = await repository.deletar(codEquip)

    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro não encontrado para ser excluido.'
        }
    }
    return {
        erro: false
    }
}
    export default (listar, listarPorId, cadastrar, alterar, excluir)