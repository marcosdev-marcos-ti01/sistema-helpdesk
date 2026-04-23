const express = require('express');
const sqlite3 = require('sqlite3'). verbose();
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(__dirname));

// Criar banco
const db = new sqlite3.Database('./banco.db');

// Criar tabela
db.run(`
CREATE TABLE IF NOT EXISTS CHAMADOS (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT,
    descricao TEXT,
    status TEXT
)
`);

// Criar chamado
app.post('/chamado', (req, res) =>{
    const { titulo, descricao } = req.body;

    db.run(
        `INSERT INTO CHAMADOS (titulo, descricao, status) VALUES (?, ?, ?)`,
    [titulo, descricao, "aberto"],
    function(err) {
        if (err) return res.status(500).send(err);
        res.send({ id: this.lastID });
      }

    );
});

//Listar chamados
app.get('/chamados', (req, res) =>{
    db.all(`SELECT * FROM chamados`, [], (err, rows) =>{
        if (err) return res.status(500).send(err);
        res.send(rows);    
    });
});

// Atualizar status
app.put('/chamado/:id', (req, res) => {
    const { status } = req.body;
    const id = req.params.id;

    db.run(
        `UPDATE chamados SET status = ? WHERE id = ?`,
        [status, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Atualizado");
        }
    );
});

app.listen(3000, () => {
    console.log("servidor rodando na porta 3000");
});