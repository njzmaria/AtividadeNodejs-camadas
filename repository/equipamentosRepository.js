import conexao from '../config/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query('select * from tbequipamentos')
    return linhas
}

async function buscarPorNome(nome_equip) {
    const sql = 'select * from tbequipamentos where nome_equip like ?'
    const [linhas] = await conexao.query(sql, [`%${nome_equip}`])
    return linhas
}

async function buscarPorId(codEquip) {
    const [linhas] = await conexao.query('select * from tbequipamentos where codEquip = ?', {codEquip})
    return linhas[0]
}

async function inserir(nome_equip, quantidade, status_equip) {
    const sql = 'insert into tbequipamentos(nome_equip, quantidade, status_equip) values(?, ?, ?)'
    const [resultado] = await conexao.query(sql, [nome_equip, status_equip])

    return {
        codEquip: resultado.insertId,
        nome_equip,
        status_equip
    }
}

async function atualizar(codEquip, nome_equip, quantidade, status_equip) {
    const sql = 'update tbequipamentos set nome_equip = ? quantidade = ? status_equip = ? where codEquip = ?'
    const [resultado] = await conexao.query(sql, [nome_equip, status_equip, codEquip])
    return resultado.affectedRows > 0
}

async function  deletar(codEquip) {
    const sql = 'delete from tbequipamentos where codEquip = ?'
    const [resultado] = await conexao.query(sql, [codEquip])
    return resultado.affectedRows > 0
}

export default ( buscarTodos, buscarPorNome, buscarPorId, inserir, atualizar, deletar )