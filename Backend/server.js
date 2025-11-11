// server.js - API simples em Node.js + Express (dados em memória)
// Explicação geral: este servidor expõe 3 endpoints:
// GET  /times     -> retorna lista de times (dados reais da Premier League)
// GET  /partidas  -> retorna lista de partidas (com placares)
// PUT  /partidas/:id -> atualiza placar de uma partida (body { gols_casa, gols_visitante })

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// ---------- Middlewares ----------
// cors -> permite o frontend (localhost) acessar a API
// express.json -> interpreta JSON no corpo das requisições
app.use(cors());
app.use(express.json());

// ---------- Dados em memória (inicial) ----------
// Lista simples com times reais da Premier League (exemplo)
let times = [
  { id: 1, nome: 'Arsenal' },
  { id: 2, nome: 'Aston Villa' },
  { id: 3, nome: 'Bournemouth' },
  { id: 4, nome: 'Brentford' },
  { id: 5, nome: 'Brighton' },
  { id: 6, nome: 'Chelsea' },
  { id: 7, nome: 'Crystal Palace' },
  { id: 8, nome: 'Everton' },
  { id: 9, nome: 'Fulham' },
  { id: 10, nome: 'Ipswich Town' },
  { id: 11, nome: 'Leicester City' },
  { id: 12, nome: 'Liverpool' },
  { id: 13, nome: 'Manchester City' },
  { id: 14, nome: 'Manchester United' },
  { id: 15, nome: 'Newcastle United' },
  { id: 16, nome: 'Nottingham Forest' },
  { id: 17, nome: 'Tottenham Hotspur' },
  { id: 18, nome: 'West Ham United' },
  { id: 19, nome: 'Wolverhampton' },
  { id: 20, nome: 'Southampton' }
];

// Exemplo de partidas iniciais (usar IDs de times acima)
// Cada partida tem id, time_casa, time_visitante, gols_casa, gols_visitante, data (opcional)
let partidas = [
  { id: 1, time_casa: 1, time_visitante: 6, gols_casa: 2, gols_visitante: 1, data: '2025-11-01' }, // Arsenal x Chelsea
  { id: 2, time_casa: 12, time_visitante: 13, gols_casa: 3, gols_visitante: 3, data: '2025-11-02' }, // Liverpool x Man City
  { id: 3, time_casa: 14, time_visitante: 15, gols_casa: 1, gols_visitante: 2, data: '2025-11-03' }, // Man Utd x Newcastle
  // Você pode adicionar mais partidas aqui...
];

// ---------- Endpoints ----------

// GET /times
// Retorna todos os times cadastrados (id e nome)
app.get('/times', (req, res) => {
  res.json(times);
});

// GET /partidas
// Retorna todas as partidas com seus placares
app.get('/partidas', (req, res) => {
  res.json(partidas);
});

// PUT /partidas/:id
// Atualiza o placar de uma partida específica.
// Corpo esperado (JSON): { gols_casa: number, gols_visitante: number }
// Retorna a partida atualizada.
app.put('/partidas/:id', (req, res) => {
  const id = Number(req.params.id);
  const { gols_casa, gols_visitante } = req.body;

  // Validação básica
  if (gols_casa == null || gols_visitante == null) {
    return res.status(400).json({ error: 'É necessário informar gols_casa e gols_visitante' });
  }
  if (!Number.isInteger(gols_casa) || !Number.isInteger(gols_visitante) || gols_casa < 0 || gols_visitante < 0) {
    return res.status(400).json({ error: 'gols devem ser números inteiros >= 0' });
  }

  // Procurar partida
  const idx = partidas.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Partida não encontrada' });

  // Atualiza os valores na partida em memória
  partidas[idx].gols_casa = gols_casa;
  partidas[idx].gols_visitante = gols_visitante;

  // Retorna a partida atualizada
  return res.json(partidas[idx]);
});

// Rota simples de saúde
app.get('/', (req, res) => {
  res.send('API Premier League (em memória) - OK');
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
