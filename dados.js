/* ============================================================
   DADOS DO CLUBE — edite este arquivo sempre que quiser
   atualizar a história, os resultados ou o calendário.
   Não precisa mexer nos outros arquivos (style.css / script.js).
   ============================================================ */

const DADOS_CLUBE = {

  // Resumo mostrado no placar do topo do site
  resumo: {
    fundacao: "2023",
    profissionalizacao: "2026",
  },

  // ---------------------------------------------------------
  // HISTÓRIA DO CLUBE
  // Cada item vira um "card" na linha do tempo.
  // Para adicionar um novo capítulo, copie um bloco { ... }
  // e cole antes do fechamento do colchete ] abaixo.
  // ---------------------------------------------------------
  historia: [
    {
      ano: "2023",
      titulo: "Nasce o Audax Norte",
      texto: "O clube é fundado em São Mateus, no norte do Espírito Santo, com foco nas categorias de base. Poucos meses depois, em outubro, se filia à Federação de Futebol do Estado do Espírito Santo (FES)."
    },
    {
      ano: "2025",
      titulo: "Estreia nas competições oficiais",
      texto: "O clube passa a disputar as categorias sub-15 e sub-17 da Copa Espírito Santo, começando a revelar os primeiros talentos formados em casa."
    },
    {
      ano: "Fev/2026",
      titulo: "Profissionalização e novo nome",
      texto: "Movido pela necessidade de reestruturar o futebol mateense, o clube inicia sua trajetória no futebol profissional e passa a se chamar Audax São Mateus. O projeto nasce para devolver à população o orgulho de torcer por um clube da cidade e voltar a acompanhar partidas no Estádio Sernamby, marcando o início de uma nova era para o futebol de São Mateus."
    },
    {
      ano: "2026",
      titulo: "Categorias de base seguem em campo",
      texto: "Mesmo com a chegada do time profissional, as categorias de base do clube continuam ativas e passam a disputar o Campeonato Capixaba Sub-15 e Sub-17 também em 2026."
    },
    {
      ano: "Abr/2026",
      titulo: "Primeira vitória profissional",
      texto: "Na estreia da Copa Espírito Santo, o Audax São Mateus vence seu primeiro jogo como time profissional, abrindo uma nova fase na história do futebol da cidade."
    },
    // Adicione o próximo capítulo da história aqui embaixo 👇
  ],

  // ---------------------------------------------------------
  // JOGOS
  // status:
  //   "realizado"     -> mostra o placar
  //   "agendado"      -> mostra data/hora (jogo ainda vai acontecer)
  //   "nao_ocorrido"  -> jogo que estava marcado mas não aconteceu
  // categoria: "sub15" | "sub17" | "profissional"
  // mandante: true se o Audax jogou em casa
  // ---------------------------------------------------------
  jogos: [

    // ---------- SUB-15 ----------
    { data: "2025-09-07", competicao: "Copa ES Sub 15", categoria: "sub15", adversario: "A. Desportiva Ferroviária V.R.D.", mandante: false, golsAudax: 0, golsAdversario: 4, local: "Engenheiro Araripe, Cariacica", status: "realizado" },
    { data: "2025-09-20", competicao: "Copa ES Sub 15", categoria: "sub15", adversario: "Ibiraçu E.C.", mandante: false, golsAudax: 0, golsAdversario: 2, local: "Marcos José Campagnaro, Ibiraçu", status: "realizado" },
    { data: "2025-10-05", competicao: "Copa ES Sub 15", categoria: "sub15", adversario: "Linhares F.C.", mandante: true, golsAudax: 6, golsAdversario: 0, local: "Campo de Guriri, São Mateus", status: "realizado" },
    { data: "2025-10-18", competicao: "Copa ES Sub 15", categoria: "sub15", adversario: "A. Desportiva Ferroviária V.R.D.", mandante: true, golsAudax: 2, golsAdversario: 4, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2025-11-01", competicao: "Copa ES Sub 15", categoria: "sub15", adversario: "Ibiraçu E.C.", mandante: true, golsAudax: 0, golsAdversario: 4, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2025-11-08", horario: "15:00", competicao: "Copa ES Sub 15", categoria: "sub15", adversario: "Linhares F.C.", mandante: false, golsAudax: null, golsAdversario: null, local: "CT Ninho da Coruja, Linhares", status: "nao_ocorrido" },
    { data: "2026-03-29", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Linhares F.C.", mandante: true, golsAudax: 3, golsAdversario: 1, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-04-04", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Ibiraçu E.C.", mandante: true, golsAudax: 0, golsAdversario: 5, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-04-12", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Pinheiros F.C.", mandante: false, golsAudax: 1, golsAdversario: 1, local: "Campo do Democrata, Cariacica", status: "realizado" },
    { data: "2026-04-21", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Vilavelhense F.C.", mandante: true, golsAudax: 5, golsAdversario: 0, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-05-03", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Linhares F.C.", mandante: false, golsAudax: 5, golsAdversario: 2, local: "CT Ninho da Coruja, Linhares", status: "realizado" },
    { data: "2026-05-10", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Ibiraçu E.C.", mandante: false, golsAudax: 1, golsAdversario: 4, local: "Marcos José Campagnaro, Ibiraçu", status: "realizado" },
    { data: "2026-05-16", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Pinheiros F.C.", mandante: true, golsAudax: 3, golsAdversario: 1, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-05-24", competicao: "Estadual Sub 15", categoria: "sub15", adversario: "Vilavelhense F.C.", mandante: false, golsAudax: 2, golsAdversario: 1, local: "Estádio Benedito Pereira, Vila Velha", status: "realizado" },
    { data: "2026-06-04", competicao: "Estadual Sub 15 - Quartas de Final", categoria: "sub15", adversario: "Porto Vitória F.C.", mandante: true, golsAudax: 0, golsAdversario: 0, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-06-13", competicao: "Estadual Sub 15 - Quartas de Final", categoria: "sub15", adversario: "Porto Vitória F.C.", mandante: false, golsAudax: 0, golsAdversario: 3, local: "Campo do MEC, Serra", status: "realizado" },

    // ---------- SUB-17 ----------
    { data: "2025-09-07", competicao: "Copa ES Sub 17", categoria: "sub17", adversario: "A. Desportiva Ferroviária V.R.D.", mandante: false, golsAudax: 0, golsAdversario: 3, local: "Engenheiro Araripe, Cariacica", status: "realizado" },
    { data: "2025-09-20", competicao: "Copa ES Sub 17", categoria: "sub17", adversario: "Ibiraçu E.C.", mandante: false, golsAudax: 2, golsAdversario: 3, local: "Marcos José Campagnaro, Ibiraçu", status: "realizado" },
    { data: "2025-10-05", competicao: "Copa ES Sub 17", categoria: "sub17", adversario: "Linhares F.C.", mandante: true, golsAudax: 3, golsAdversario: 0, local: "Campo de Guriri, São Mateus", status: "realizado" },
    { data: "2025-10-18", competicao: "Copa ES Sub 17", categoria: "sub17", adversario: "A. Desportiva Ferroviária V.R.D.", mandante: true, golsAudax: 2, golsAdversario: 5, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2025-11-01", competicao: "Copa ES Sub 17", categoria: "sub17", adversario: "Ibiraçu E.C.", mandante: true, golsAudax: 2, golsAdversario: 3, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2025-11-08", horario: "13:00", competicao: "Copa ES Sub 17", categoria: "sub17", adversario: "Linhares F.C.", mandante: false, golsAudax: null, golsAdversario: null, local: "CT Ninho da Coruja, Linhares", status: "nao_ocorrido" },
    { data: "2026-03-29", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Linhares F.C.", mandante: true, golsAudax: 0, golsAdversario: 4, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-04-04", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Ibiraçu E.C.", mandante: true, golsAudax: 2, golsAdversario: 2, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-04-12", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Pinheiros F.C.", mandante: false, golsAudax: 0, golsAdversario: 2, local: "Campo do Democrata, Cariacica", status: "realizado" },
    { data: "2026-04-21", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Vilavelhense F.C.", mandante: true, golsAudax: 5, golsAdversario: 2, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-05-03", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Linhares F.C.", mandante: false, golsAudax: 2, golsAdversario: 3, local: "CT Ninho da Coruja, Linhares", status: "realizado" },
    { data: "2026-05-10", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Ibiraçu E.C.", mandante: false, golsAudax: 1, golsAdversario: 8, local: "Marcos José Campagnaro, Ibiraçu", status: "realizado" },
    { data: "2026-05-16", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Pinheiros F.C.", mandante: true, golsAudax: 0, golsAdversario: 4, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-05-24", competicao: "Estadual Sub 17", categoria: "sub17", adversario: "Vilavelhense F.C.", mandante: false, golsAudax: 2, golsAdversario: 3, local: "Estádio Benedito Pereira, Vila Velha", status: "realizado" },

    // ---------- PROFISSIONAL ----------
    { data: "2026-04-28", competicao: "Copa Espírito Santo", categoria: "profissional", adversario: "Serra F.C.", mandante: true, golsAudax: 1, golsAdversario: 0, local: "João Soares de Moura Filho, Pinheiros", status: "realizado", destaque: "Estreia do clube no futebol profissional" },
    { data: "2026-05-07", competicao: "Copa Espírito Santo", categoria: "profissional", adversario: "Vitória F.C.", mandante: false, golsAudax: 1, golsAdversario: 3, local: "Salvador Costa, Vitória", status: "realizado" },
    { data: "2026-05-10", competicao: "Copa Espírito Santo", categoria: "profissional", adversario: "S.C. Brasil Capixaba", mandante: false, golsAudax: 0, golsAdversario: 1, local: "Robertão, Serra", status: "realizado" },
    { data: "2026-05-17", competicao: "Copa Espírito Santo", categoria: "profissional", adversario: "Rio Branco F.C.", mandante: true, golsAudax: 0, golsAdversario: 0, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-05-22", competicao: "Copa Espírito Santo", categoria: "profissional", adversario: "Porto Vitória F.C.", mandante: false, golsAudax: 0, golsAdversario: 3, local: "Kleber Andrade, Cariacica", status: "realizado" },
    { data: "2026-06-03", competicao: "Copa Espírito Santo", categoria: "profissional", adversario: "Rio Branco A.C. SAF", mandante: true, golsAudax: 0, golsAdversario: 4, local: "Sernamby, São Mateus", status: "realizado" },
    { data: "2026-06-06", competicao: "Copa Espírito Santo", categoria: "profissional", adversario: "Vilavelhense F.C.", mandante: false, golsAudax: 0, golsAdversario: 2, local: "Marcos José Campagnaro, Ibiraçu", status: "realizado" },

    // ---------- PRÓXIMOS JOGOS (Campeonato Capixaba Série B 2026) ----------
    { data: "2026-07-12", horario: "16:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "Linhares F.C.", mandante: false, golsAudax: null, golsAdversario: null, local: "João Soares de Moura Filho, Pinheiros", status: "agendado" },
    { data: "2026-07-22", horario: "15:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "CTE Colatina ES", mandante: true, golsAudax: null, golsAdversario: null, local: "Sernamby, São Mateus", status: "agendado" },
    { data: "2026-07-26", horario: "15:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "Doze F.C.", mandante: false, golsAudax: null, golsAdversario: null, local: "Gil Bernardes, Vila Velha", status: "agendado" },
    { data: "2026-08-01", horario: "15:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "G.E.L.", mandante: true, golsAudax: null, golsAdversario: null, local: "Sernamby, São Mateus", status: "agendado" },
    { data: "2026-08-08", horario: "15:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "Linhares F.C.", mandante: true, golsAudax: null, golsAdversario: null, local: "Sernamby, São Mateus", status: "agendado" },
    { data: "2026-08-19", horario: "15:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "CTE Colatina ES", mandante: false, golsAudax: null, golsAdversario: null, local: "Justiniano de Mello e Silva, Colatina", status: "agendado" },
    { data: "2026-08-22", horario: "15:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "Doze F.C.", mandante: true, golsAudax: null, golsAdversario: null, local: "Sernamby, São Mateus", status: "agendado" },
    { data: "2026-08-29", horario: "15:00", competicao: "Campeonato Capixaba Série B", categoria: "profissional", adversario: "G.E.L.", mandante: false, golsAudax: null, golsAdversario: null, local: "Sernamby, São Mateus", status: "agendado" },

    // Adicione o próximo jogo aqui embaixo 👇
    // {
    //   data: "AAAA-MM-DD",
    //   horario: "15:00",
    //   competicao: "Nome do campeonato",
    //   categoria: "sub15" | "sub17" | "profissional",
    //   adversario: "Nome do time",
    //   mandante: true,
    //   golsAudax: null,
    //   golsAdversario: null,
    //   local: "Nome do estádio",
    //   status: "agendado"
    // },
  ],
};
