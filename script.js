/* ============================================================
   COMPORTAMENTO DO SITE
   Lê os dados de dados.js e monta a página. Normalmente você
   não precisa mexer aqui — só em dados.js.
   ============================================================ */

const NOMES_CATEGORIA = {
  sub15: "Sub-15",
  sub17: "Sub-17",
  profissional: "Profissional",
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("anoAtual").textContent = new Date().getFullYear();

  montarMenuMobile();
  montarHistoria();
  montarFiltros();
});

// ---------- Menu mobile ----------
function montarMenuMobile() {
  const botao = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => nav.classList.remove("aberto"))
  );
}

// ---------- História ----------
function montarHistoria() {
  const container = document.getElementById("linhaHistoria");
  const itens = DADOS_CLUBE.historia || [];

  if (itens.length === 0) {
    container.innerHTML = '<p class="vazio">A história do clube ainda será escrita aqui.</p>';
    return;
  }

  container.innerHTML = itens.map(item => `
    <div class="item-historia">
      <span class="item-ano">${escapar(item.ano)}</span>
      <h3>${escapar(item.titulo)}</h3>
      <p>${escapar(item.texto)}</p>
    </div>
  `).join("");
}

// ---------- Abas de filtro por categoria + montagem dos jogos ----------
function montarFiltros() {
  const jogosOrdenados = [...(DADOS_CLUBE.jogos || [])].sort((a, b) => new Date(a.data) - new Date(b.data));
  const listasBase = {
    listaResultados: jogosOrdenados.filter(j => j.status === "realizado" || j.status === "nao_ocorrido").reverse(),
    listaCalendario: jogosOrdenados.filter(j => j.status === "agendado"),
  };

  // Renderização inicial (Profissional aberta por padrão)
  renderizarLista("listaResultados", listasBase.listaResultados, true, "profissional");
  renderizarLista("listaCalendario", listasBase.listaCalendario, false, "profissional");

  document.querySelectorAll(".filtro-categorias").forEach(grupo => {
    const alvo = grupo.getAttribute("data-alvo");
    const finalizados = alvo === "listaResultados";

    grupo.querySelectorAll(".filtro-botao").forEach(botao => {
      botao.addEventListener("click", () => {
        grupo.querySelectorAll(".filtro-botao").forEach(b => b.classList.remove("ativo"));
        botao.classList.add("ativo");
        const categoria = botao.getAttribute("data-categoria");
        renderizarLista(alvo, listasBase[alvo], finalizados, categoria);
      });
    });
  });
}

function renderizarLista(idContainer, listaCompleta, finalizados, categoriaAtiva) {
  const container = document.getElementById(idContainer);
  const lista = categoriaAtiva === "todas"
    ? listaCompleta
    : listaCompleta.filter(j => j.categoria === categoriaAtiva);

  if (lista.length === 0) {
    container.innerHTML = `<p class="vazio">${finalizados ? "Nenhum resultado registrado nessa categoria ainda." : "Nenhum jogo agendado nessa categoria no momento."}</p>`;
    return;
  }

  container.innerHTML = lista.map(jogo => criarCartaoJogo(jogo, finalizados)).join("");
}

function criarCartaoJogo(jogo, finalizado) {
  const dataFormatada = formatarData(jogo.data);
  const [mandanteNome, visitanteNome] = jogo.mandante
    ? ["Audax São Mateus", jogo.adversario]
    : [jogo.adversario, "Audax São Mateus"];

  let placarHtml;
  if (jogo.status === "nao_ocorrido") {
    placarHtml = `<span class="jogo-placar nao-ocorrido">Não ocorreu</span>`;
  } else if (jogo.status === "realizado") {
    const [golsMandante, golsVisitante] = jogo.mandante
      ? [jogo.golsAudax, jogo.golsAdversario]
      : [jogo.golsAdversario, jogo.golsAudax];
    const venceu = jogo.golsAudax > jogo.golsAdversario;
    const perdeu = jogo.golsAudax < jogo.golsAdversario;
    const classeResultado = venceu ? " venceu" : perdeu ? " perdeu" : "";
    placarHtml = `<span class="jogo-placar${classeResultado}">${golsMandante} – ${golsVisitante}</span>`;
  } else {
    const dataHora = jogo.horario ? `${dataFormatada} · ${jogo.horario}` : dataFormatada;
    placarHtml = `<span class="jogo-placar agendado">${dataHora}</span>`;
  }

  const categoriaLabel = NOMES_CATEGORIA[jogo.categoria] ? ` · ${NOMES_CATEGORIA[jogo.categoria]}` : "";
  const destaqueHtml = jogo.destaque ? `<span class="jogo-destaque">${escapar(jogo.destaque)}</span>` : "";

  return `
    <div class="cartao-jogo">
      <div class="jogo-info">
        <span class="jogo-competicao">${escapar(jogo.competicao)}${categoriaLabel}</span>
        <span class="jogo-confronto">${escapar(mandanteNome)} x ${escapar(visitanteNome)}</span>
        <span class="jogo-detalhe">${finalizado ? dataFormatada + " · " : ""}${escapar(jogo.local || "")}</span>
        ${destaqueHtml}
      </div>
      ${placarHtml}
    </div>
  `;
}

function formatarData(dataISO) {
  const data = new Date(dataISO + "T12:00:00");
  return data.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
}

// Evita que texto digitado em dados.js quebre o HTML
function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto ?? "";
  return div.innerHTML;
}
