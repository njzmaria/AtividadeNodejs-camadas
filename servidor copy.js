import express from 'express'
import conexao from './config/db.js'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

//Rotas
//busca por nome
app.get('/registros', async (req, res) => {
    const { atividade } = req.query

    try {
        if (atividade) {
            const sql = 'select * from tbregistrosdiarios where atividade like ?'
            const [linhas] = await conexao.query(sql, [`%${atividade}%`])

            if (linhas.length === 0) {
                return res.status(404).json({
                    mensagem: 'Nenhuma atividade foi encontrada.'
                })
            }
            return res.json(linhas)
        }
        //busca todas as atividades
        const [linhas] = await conexao.query('select * from tbregistrosdiarios')
        res.json(linhas)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados'
        })
    }
})
//busca por código
app.get('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params

    try {
        const [linhas] = await conexao.query(
            'select * from tbregistrosdiarios where codReg = ?', [codReg])
        if (linhas.length === 0) {
            return res.status(404).json({
                mensagem: 'Registro diário não encontrado.'
            })
        }
        res.json(linhas[0])

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar registros diários no banco de dados.'
        })
    }
})

//inserindo atividades nos registros diarios
app.post('/registros', async (req, res) => {

    const { atividade, status_atv } = req.body

    try {
        const sql = 'insert into tbRegistrosDiarios(atividade,status_atv)values(?,?)'
        const [resultado] = await conexao.query(sql, [atividade, status_atv])

        res.status(201).json({
            mensagem: 'Registro cadastrado com sucesso.',
            registro: {
                codReg: resultado.insertId,
                atividade,
                status_atv
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar registros diários.'
        })
    }
})
//alterando os registros diários
app.put('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params
    const { atividade, status_atv } = req.body

    try {
        const sql = 'update tbRegistrosDiarios set atividade=?, status_atv=? where codReg=?'
        const [resultado] = await conexao.query(sql, [atividade, status_atv, codReg])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registro diário não encontrado para ser alterado.'
            })
        }
        res.json({
            mensagem: 'Registro diário alterado com sucesso.',
            registro: {
                codReg: Number(codReg),
                atividade,
                status_atv
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar os registros diários.'
        })
    }

})
//Apaga os registros diários selecionados por código
app.delete('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params

    try {
        const sql = 'delete from tbRegistrosDiarios where codReg = ?'
        const [resultado] = await conexao.query(sql, [codReg])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registro diário não encontrado para exclusão.'
            })
        }
        res.json({
            mensagem: 'Registro diário excluído com sucesso.'
        })

    } catch (error) {
        res.json({
            mensagem: 'Erro ao excluir o registro diário.'
        })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})