import conexao from "../config/db.js"

async function buscarTodos() {
    const [linhas] = await conexao.query('select * from tbinstrutores')
    return linhas
}

async function buscarPorNome(nome_inst) {
    const sql = 'select * from tbinstrutores where atividade like ?'
    const [linhas] = await conexao.query(sql, [`%${nome_inst}`])
    return linhas
}

async function buscarPorId(codInst) {
    const [linhas] = await conexao.query('select * from tbinstrutores where codInst = ?', {codInst})
}

async function inserir(nome_inst, especialidade, telefone) {
    const sql = 'insert into tbinstrutores(nome_inst, especialidade, telefone) values(?, ?, ?,)'
    const [resultado] = await conexao.query(sql, [nome_inst, especialidade, telefone])

    return {
        codInst: resultado.insertId,
        nome_inst,
        especialidade,
        telefone
    }
}

async function atualizar(codInst, nome_inst, especialidade, telefone) {
    const sql = 'update tbinstrutores set nome_inst = ? especialidade = ? telefone = ? where codInst = ?'
    const [resultado] = await conexao.query(sql, [nome_inst, especialidade, telefone])
    return resultado.affectedRows > 0
}

async function deletar(codInst) {
    const sql = 'delete from tbinstrutores where codInst = ?'
    const [resultado] = await conexao(sql, [codInst])
    return resultado.affectedRows > 0
}

export default ( buscarTodos, buscarPorNome, buscarPorId, inserir, atualizar, deletar)