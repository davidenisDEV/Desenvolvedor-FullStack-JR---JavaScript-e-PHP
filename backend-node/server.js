const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors()); 
app.use(express.json()); 

app.get('/api/v1/pacientes', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM pacientes');
        
        
        const pacientesFormatados = rows.map(paciente => ({
            ...paciente,
            dataNascimento: paciente.dataNascimento 
                ? paciente.dataNascimento.toISOString().split('T')[0] 
                : null
        }));

        res.json(pacientesFormatados);
    } catch (error) {
        console.error("Erro ao buscar pacientes:", error);
        res.status(500).json({ erro: "Erro interno do servidor ao buscar pacientes." });
    }
});

app.post('/api/v1/pacientes', async (req, res) => {
    const { nome, dataNascimento, carteirinha, cpf } = req.body;
    
    try {
        const query = 'INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)';
        await db.execute(query, [nome, dataNascimento, carteirinha, cpf]);
        
        
        res.status(201).json({ mensagem: "Paciente criado com sucesso" });
    } catch (error) {
        console.error("Erro ao criar paciente:", error);
        
       
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ erro: "Este CPF já está cadastrado." });
        }
        
        res.status(500).json({ erro: "Erro ao criar paciente no banco de dados." });
    }
});

app.put('/api/v1/pacientes/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, dataNascimento, carteirinha, cpf } = req.body;
    
    try {
        const query = 'UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?';
        await db.execute(query, [nome, dataNascimento, carteirinha, cpf, id]);
        res.json({ mensagem: "Paciente atualizado com sucesso" });
    } catch (error) {
        console.error("Erro ao atualizar paciente:", error);
        res.status(500).json({ erro: "Erro interno ao atualizar paciente." });
    }
});

app.delete('/api/v1/pacientes/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
        await db.execute('DELETE FROM pacientes WHERE id = ?', [id]);
        res.json({ mensagem: "Paciente excluído com sucesso" });
    } catch (error) {
        console.error("Erro ao excluir paciente:", error);
        res.status(500).json({ erro: "Erro interno ao excluir paciente." });
    }
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor Node.js rodando na porta ${PORT}`);
});