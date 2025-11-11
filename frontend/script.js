// Lista dos times da Premier League 2024/25
const times = [
  "Arsenal", "Aston Villa", "Bournemouth", "Brentford", "Brighton",
  "Chelsea", "Crystal Palace", "Everton", "Fulham", "Ipswich Town",
  "Leicester City", "Liverpool", "Manchester City", "Manchester United",
  "Newcastle", "Nottingham Forest", "Southampton", "Tottenham",
  "West Ham", "Wolverhampton"
];

// Estrutura inicial de dados (simulada - trocaremos por API depois)
let tabela = times.map(time => ({
  time,
  pontos: 0,
  vitorias: 0,
  empates: 0,
  derrotas: 0,
  golsPro: 0,
  golsContra: 0,
}));

// Referências aos elementos HTML
const corpoTabela = document.querySelector("tbody");
const selectA = document.getElementById("timeA");
const selectB = document.getElementById("timeB");
const btn = document.getElementById("btnAtualizar");
const golsA = document.getElementById("golsA");
const golsB = document.getElementById("golsB");

// Preenche os selects (dropdowns) com os times
times.forEach(t => {
  const optionA = new Option(t, t);
  const optionB = new Option(t, t);
  selectA.add(optionA);
  selectB.add(optionB);
});

// ----------------------------------------------------------------------
// FUNÇÕES DE LÓGICA E RENDERIZAÇÃO
// ----------------------------------------------------------------------

function getCorPosicao(posicao) {
    // Retorna a classe CSS para o indicador ao lado da posição
    // 1º ao 4º: Champions League (champions)
    // 5º ao 6º: Liga Europa (europa)
    // 18º ao 20º: Rebaixamento (rebaixamento)
    if (posicao <= 4) return 'champions';
    if (posicao <= 6) return 'europa';
    if (posicao >= 18) return 'rebaixamento';
    return ''; // Posição neutra
}

function gerarUltimosJogos() {
    // Simula 5 resultados (V/E/D) para a coluna "ÚLT. JOGOS"
    const resultados = ['vitoria', 'empate', 'derrota'];
    let html = '<div class="ultimos-jogos">';
    for (let i = 0; i < 5; i++) {
        const resultado = resultados[Math.floor(Math.random() * 3)];
        html += `<span class="resultado ${resultado}"></span>`;
    }
    html += '</div>';
    return html;
}

function atualizarTabela() {
  corpoTabela.innerHTML = "";

  // 1. Ordena a tabela pelos critérios (Pontos > Saldo > Gols Pró)
  const ordenada = [...tabela].sort((a, b) => 
    b.pontos - a.pontos || 
    (b.golsPro - b.golsContra) - (a.golsPro - a.golsContra) || 
    b.golsPro - a.golsPro
  );

  // 2. Cria as linhas da tabela
  ordenada.forEach((t, i) => {
    const saldo = t.golsPro - t.golsContra;
    const posicao = i + 1;
    
    // Pega a classe de cor (aqui que estava o erro visual anterior)
    const corClassificacao = getCorPosicao(posicao); 
    
    // Gera o indicador visual (a bolinha colorida)
    const indicadorPosicao = `<span class="cor-indicador ${corClassificacao}"></span>`;

    // Gera os pontinhos de Últimos Jogos (V/E/D)
    const ultimosJogosHtml = gerarUltimosJogos(); 

    const row = `
      <tr>
        <td>${indicadorPosicao}${posicao}</td> <td style="text-align: left; font-weight: 600;">${t.time}</td>
        <td>${t.pontos}</td>
        <td>${t.vitorias}</td>
        <td>${t.empates}</td>
        <td>${t.derrotas}</td>
        <td>${t.golsPro}</td>
        <td>${t.golsContra}</td>
        <td>${saldo}</td>
        <td>${ultimosJogosHtml}</td>
      </tr>`;
    corpoTabela.innerHTML += row;
  });
}

function registrarPartida() {
  const time1 = selectA.value;
  const time2 = selectB.value;
  const g1 = parseInt(golsA.value);
  const g2 = parseInt(golsB.value);

  if (time1 === time2) return alert("Escolha dois times diferentes!");

  const t1 = tabela.find(t => t.time === time1);
  const t2 = tabela.find(t => t.time === time2);
  
  // Atualiza estatísticas (Gols, V/E/D, Pontos)
  t1.golsPro += g1;
  t1.golsContra += g2;
  t2.golsPro += g2;
  t2.golsContra += g1;

  if (g1 > g2) {
    t1.vitorias++;
    t1.pontos += 3;
    t2.derrotas++;
  } else if (g1 < g2) {
    t2.vitorias++;
    t2.pontos += 3;
    t1.derrotas++;
  } else { // Empate
    t1.empates++;
    t2.empates++;
    t1.pontos++;
    t2.pontos++;
  }

  // Renderiza a tabela novamente com os novos dados
  atualizarTabela();
}

// ----------------------------------------------------------------------
// INICIALIZAÇÃO E EVENTOS
// ----------------------------------------------------------------------

// Evento do botão "Registrar Partida"
btn.addEventListener("click", registrarPartida);

// Render inicial (mostra a tabela zerada ao carregar a página)
atualizarTabela();