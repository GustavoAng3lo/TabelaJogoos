// Backend simples da Premier League
// Tecnologias: Node.js + Express + MySQL


const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;


app.use(express.json());


// Conexão com o banco de dados
const db = mysql.createConnection({
host: 'localhost',
user: 'root',
password: '', // sua senha do MySQL
database: 'premier_league'
});


db.connect(err => {
if (err) {
console.error('Erro ao conectar no banco:', err);
} else {
console.log('Conectado ao MySQL!');
}
});


// =================== TIMES ===================
app.get('/times', (req, res) => {
db.query('SELECT * FROM times', (err, result) => {
if (err) return res.status(500).send(err);
res.json(result);
});
});


app.post('/times', (req, res) => {
const { nome, cidade, escudo } = req.body;
db.query('INSERT INTO times (nome, cidade, escudo) VALUES (?, ?, ?)', [nome, cidade, escudo], (err, result) => {
if (err) return res.status(500).send(err);
res.send('Time cadastrado com sucesso!');
});
});


app.put('/times/:id', (req, res) => {
const { nome, cidade, escudo } = req.body;
db.query('UPDATE times SET nome=?, cidade=?, escudo=? WHERE id=?', [nome, cidade, escudo, req.params.id], (err) => {
if (err) return res.status(500).send(err);
res.send('Time atualizado com sucesso!');
});
});


app.delete('/times/:id', (req, res) => {
db.query('DELETE FROM times WHERE id=?', [req.params.id], (err) => {
if (err) return res.status(500).send(err);
res.send('Time excluído!');
});
});


// =================== JOGADORES ===================
app.get('/jogadores', (req, res) => {
db.query('SELECT * FROM jogadores', (err, result) => {
if (err) return res.status(500).send(err);
res.json(result);
});
});


app.post('/jogadores', (req, res) => {
const { nome, posicao, id_time } = req.body;
db.query('INSERT INTO jogadores (nome, posicao, id_time) VALUES (?, ?, ?)', [nome, posicao, id_time], (err) => {
if (err) return res.status(500).send(err);
res.send('Jogador cadastrado!');
});
});


// =================== PARTIDAS ===================
app.get('/partidas', (req, res) => {
db.query('SELECT * FROM partidas', (err, result) => {
if (err) return res.status(500).send(err);
res.json(result);
});
});


app.post('/partidas', (req, res) => {
const { time_casa, time_visitante, gols_casa, gols_visitante, data } = req.body;
db.query('INSERT INTO partidas (time_casa, time_visitante, gols_casa, gols_visitante, data) VALUES (?, ?, ?, ?, ?)', [time_casa, time_visitante, gols_casa, gols_visitante, data], (err) => {
if (err) return res.status(500).send(err);
res.send('Partida registrada!');
});
});


// Iniciar servidor
app.listen(port, () => {
console.log(`Servidor rodando em http://localhost:${port}`);
});
