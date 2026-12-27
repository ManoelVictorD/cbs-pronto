/**
 * cbs-pronto — interface do diagnóstico (navegador).
 *
 * - Respostas e nome da empresa vivem só no localStorage deste navegador.
 * - Nenhum dado sai da máquina; nenhuma requisição de rede é feita.
 * - Todo texto vindo do usuário é inserido com textContent (nunca innerHTML).
 */
import { AREAS, FONTES, ITENS, MARCOS, SIMULADOR } from "./data.js";
import { faixaDaNota, notaArea, notaGeral, resumoRespostas } from "./lib/score.mjs";
import { gerarPlano, resumoPlano } from "./lib/plan.mjs";
import { margemSePrecoFixo, simularPreco } from "./lib/simulator.mjs";
import { dataValida, parseNumero, sanitizarTexto, validarRespostas } from "./lib/validate.mjs";
import { cifrarTexto, decifrarTexto, ehCifrado } from "./lib/cofre.mjs";

const CHAVE_RESPOSTAS = "cbs-pronto:respostas:v1";
const CHAVE_EMPRESA = "cbs-pronto:empresa:v1";
const DATA_ALVO = "2027-01-01";

const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => [...document.querySelectorAll(seletor)];

function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}

function diasAte(dataISO) {
  const alvo = new Date(`${dataISO}T00:00:00-03:00`);
  const hoje = new Date(`${hojeISO()}T00:00:00-03:00`);
  return Math.round((alvo.getTime() - hoje.getTime()) / 86400000);
}

function formatarData(iso) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/* ---------- estado ---------- */

function carregarRespostas() {
  try {
    const bruto = localStorage.getItem(CHAVE_RESPOSTAS);
    if (!bruto) return {};
    // A21 11/12/2026: só ids de ITENS entram — "constructor"/"prototype"
    // vindos do localStorage são rejeitados.
    const { valido, respostas } = validarRespostas(JSON.parse(bruto), ITENS.map((i) => i.id));
    if (!valido) return respostas;
    return respostas;
  } catch {
    return {};
  }
}

let respostas = carregarRespostas();

function salvarRespostas() {
  // Cofre (ESP-13): só texto cifrado AES-GCM vai ao localStorage.
  // Armazenamento indisponível (modo privado, cota): o app continua
  // funcionando na sessão; nada é enviado a lugar nenhum.
  void cifrarTexto(JSON.stringify(respostas), "cofre-cbs-pronto").then((cifrado) => {
    try { localStorage.setItem(CHAVE_RESPOSTAS, cifrado); } catch { /* idem */ }
  });
}

/* ---------- abas ---------- */

$$(".aba").forEach((botao) => {
  botao.addEventListener("click", () => {
    $$(".aba").forEach((b) => {
      b.classList.toggle("ativa", b === botao);
      if (b === botao) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    $$(".painel").forEach((painel) => {
      const mostrar = painel.id === `aba-${botao.dataset.aba}`;
      painel.classList.toggle("ativo", mostrar);
      painel.hidden = !mostrar;
    });
    document.title = `${botao.textContent.trim()} | CBS Pronto`;
    if (botao.dataset.aba === "plano") renderizarPlano();
  });
});

/* ---------- contagem ---------- */

$("#dias-restantes").textContent = String(Math.max(0, diasAte(DATA_ALVO)));

/* ---------- empresa ---------- */

const inputEmpresa = $("#nome-empresa");
try {
  inputEmpresa.value = localStorage.getItem(CHAVE_EMPRESA) ?? "";
} catch {
  inputEmpresa.value = "";
}
inputEmpresa.addEventListener("input", () => {
  const limpo = sanitizarTexto(inputEmpresa.value);
  void cifrarTexto(limpo, "cofre-cbs-pronto").then((cifrado) => {
    try { localStorage.setItem(CHAVE_EMPRESA, cifrado); } catch { /* idem */ }
  });
});

/* ---------- diagnóstico ---------- */

function rotuloFonte(chave) {
  const fonte = FONTES[chave];
  return fonte ? `${fonte.norma}, ${fonte.status}` : chave;
}

function criarBotaoStatus(item, status, rotulo) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = rotulo;
  botao.setAttribute("aria-pressed", String((respostas[item.id] ?? "pendente") === status));
  botao.addEventListener("click", () => {
    respostas[item.id] = status;
    salvarRespostas();
    renderizarDiagnostico();
  });
  return botao;
}

function renderizarDiagnostico() {
  const nota = notaGeral(respostas);
  const resumo = resumoRespostas(respostas);
  $("#nota-numero").textContent = nota === null ? "-" : String(nota).replace(".", ",");
  $("#barra-preenchimento").style.width = `${nota ?? 0}%`;
  const respondidos = resumo.feito + resumo.andamento + resumo.na;
  $("#placar-resumo").textContent =
    `${respondidos} de ${resumo.total} itens respondidos · ${resumo.feito} feitos · ${resumo.andamento} em andamento · ${resumo.pendente} não iniciados · ${resumo.na} não se aplicam`;
  if (nota === null) {
    $("#nota-faixa").textContent = "Sem itens aplicáveis";
    $("#nota-descricao").textContent = "Todos os itens foram marcados como 'não se aplica'. Revise o checklist: ao menos um item precisa se aplicar à empresa para haver nota.";
  } else {
    const faixa = faixaDaNota(nota);
    $("#nota-faixa").textContent = faixa.rotulo;
    $("#nota-faixa").style.background = faixa.min >= 80 ? "#dcfce7" : faixa.min >= 60 ? "#fdf3d7" : "#fee2e2";
    $("#nota-descricao").textContent = faixa.descricao;
  }

  const container = $("#areas");
  container.textContent = "";
  for (const area of AREAS) {
    const secao = document.createElement("section");
    secao.className = "area";
    const cabecalho = document.createElement("div");
    cabecalho.className = "area-cabecalho";
    const titulo = document.createElement("h2");
    titulo.textContent = `${area.nome}, peso ${area.peso}%`;
    const notaEl = document.createElement("span");
    notaEl.className = "area-nota";
    const notaAreaValor = notaArea(area.id, respostas);
    notaEl.textContent = notaAreaValor === null ? "não se aplica" : `nota ${String(notaAreaValor).replace(".", ",")}`;
    cabecalho.append(titulo, notaEl);
    const descricao = document.createElement("p");
    descricao.className = "area-descricao";
    descricao.textContent = area.descricao;
    secao.append(cabecalho, descricao);

    for (const item of ITENS.filter((i) => i.area === area.id)) {
      const artigo = document.createElement("article");
      artigo.className = "item";
      const topo = document.createElement("div");
      topo.className = "item-topo";
      const h3 = document.createElement("h3");
      h3.textContent = item.titulo;
      const prazo = document.createElement("span");
      prazo.className = "item-prazo";
      const dias = diasAte(item.prazo);
      prazo.textContent = `prazo ${formatarData(item.prazo)}${dias < 0 ? " (vencido)" : dias === 0 ? " (hoje)" : ` (faltam ${dias} dias)`}`;
      if (dias < 0) prazo.classList.add("vencido");
      topo.append(h3, prazo);
      const desc = document.createElement("p");
      desc.textContent = item.descricao;
      const opcoes = document.createElement("div");
      opcoes.className = "status-opcoes";
      opcoes.setAttribute("role", "group");
      opcoes.setAttribute("aria-label", `Status de: ${item.titulo}`);
      opcoes.append(
        criarBotaoStatus(item, "feito", "Feito"),
        criarBotaoStatus(item, "andamento", "Em andamento"),
        criarBotaoStatus(item, "pendente", "Não iniciado"),
        criarBotaoStatus(item, "na", "Não se aplica"),
      );
      const fonte = document.createElement("p");
      fonte.className = "item-fonte";
      const fonteRotulo = document.createElement("strong");
      fonteRotulo.textContent = "Fonte: ";
      fonte.append(fonteRotulo, document.createTextNode(rotuloFonte(item.fonte)));
      if (item.fonteExtra) {
        fonte.append(document.createTextNode(" · também: "), document.createTextNode(rotuloFonte(item.fonteExtra)));
      }
      const responsavel = document.createElement("p");
      responsavel.className = "item-fonte";
      const respRotulo = document.createElement("strong");
      respRotulo.textContent = "Responsável sugerido: ";
      responsavel.append(respRotulo, document.createTextNode(item.responsavel));
      artigo.append(topo, desc, opcoes, fonte, responsavel);
      secao.append(artigo);
    }
    container.append(secao);
  }
}

$("#btn-marcar-tudo").addEventListener("click", () => {
  for (const item of ITENS) respostas[item.id] = "feito";
  salvarRespostas();
  renderizarDiagnostico();
});

$("#btn-limpar").addEventListener("click", () => {
  respostas = {};
  salvarRespostas();
  renderizarDiagnostico();
});

/* ---------- plano ---------- */

function renderizarPlano() {
  const plano = gerarPlano(respostas, hojeISO());
  const resumo = resumoPlano(plano);
  const lista = $("#plano-lista");
  lista.textContent = "";
  $("#plano-vazio").hidden = plano.length !== 0;
  if (plano.length === 0) {
    $("#plano-resumo").textContent = "";
    return;
  }
  $("#plano-resumo").textContent =
    `${resumo.total} ${resumo.total === 1 ? "item" : "itens"} no plano` +
    (resumo.vencidos > 0 ? `, ${resumo.vencidos} com prazo vencido` : "") +
    `, próximo prazo: ${formatarData(resumo.proximoPrazo)}.`;
  for (const item of plano) {
    const li = document.createElement("li");
    if (item.vencido) li.classList.add("vencido");
    const h3 = document.createElement("h3");
    h3.textContent = item.titulo;
    const meta = document.createElement("p");
    meta.className = "plano-meta";
    meta.textContent =
      `Prazo: ${formatarData(item.prazo)}${item.vencido ? `, vencido há ${-item.diasParaPrazo} ${-item.diasParaPrazo === 1 ? "dia" : "dias"}` : `, faltam ${item.diasParaPrazo} ${item.diasParaPrazo === 1 ? "dia" : "dias"}`} · ` +
      `Responsável sugerido: ${item.responsavel} · Status: ${item.status === "andamento" ? "em andamento" : "não iniciado"}`;
    const desc = document.createElement("p");
    desc.textContent = item.descricao;
    const fonte = document.createElement("p");
    fonte.className = "plano-meta";
    fonte.textContent = `Fonte: ${rotuloFonte(item.fonte)}`;
    li.append(h3, meta, desc, fonte);
    lista.append(li);
  }
}

$("#btn-exportar").addEventListener("click", () => {
  const plano = gerarPlano(respostas, hojeISO());
  const nota = notaGeral(respostas);
  const empresa = sanitizarTexto(inputEmpresa.value);
  const linhas = [
    "CBS PRONTO, PLANO DE AÇÃO CBS/IBS",
    empresa ? `Empresa: ${empresa}` : "Empresa: (não informada)",
    `Data: ${formatarData(hojeISO())}`,
    nota === null ? "Nota de prontidão: sem itens aplicáveis" : `Nota de prontidão: ${String(nota).replace(".", ",")} de 100 (${faixaDaNota(nota).rotulo})`,
    "",
  ];
  if (plano.length === 0) {
    linhas.push("Nenhum item pendente.");
  } else {
    plano.forEach((item, i) => {
      linhas.push(
        `${i + 1}. ${item.titulo}`,
        `   Prazo: ${formatarData(item.prazo)}${item.vencido ? " (VENCIDO)" : ""} · Responsável sugerido: ${item.responsavel}`,
        `   ${item.descricao}`,
        `   Fonte: ${rotuloFonte(item.fonte)}`,
        "",
      );
    });
  }
  linhas.push("Gerado por CBS Pronto (https://github.com/ManoelVictorD/cbs-pronto). Não é consultoria tributária, leve o plano ao seu contador.");
  const blob = new Blob([linhas.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "plano-cbs-pronto.txt";
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

$("#btn-imprimir").addEventListener("click", () => window.print());

/* ---------- simulador ---------- */

const selectReducao = $("#sim-reducao");
selectReducao.replaceChildren(); // estado inicial pré-renderizado (CLS AUD-04)
for (const reducao of SIMULADOR.reducoes) {
  const opcao = document.createElement("option");
  opcao.value = String(reducao.fator);
  opcao.textContent = reducao.rotulo;
  selectReducao.append(opcao);
}

$("#form-simulador").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const erroEl = $("#sim-erro");
  const entrada = {
    preco: parseNumero($("#sim-preco").value, { min: 0.01, max: 100000000 }),
    pisCofins: parseNumero($("#sim-pis").value, { min: 0, max: 90 }),
    icmsIss: parseNumero($("#sim-icms").value, { min: 0, max: 90 }),
    cbs: parseNumero($("#sim-cbs").value, { min: 0, max: 30 }),
    ibs: parseNumero($("#sim-ibs").value, { min: 0, max: 90 }),
    reducaoFator: Number(selectReducao.value),
    impostoSeletivo: parseNumero($("#sim-is").value, { min: 0, max: 90 }),
  };
  const invalidos = Object.entries(entrada).filter(([, v]) => v === null || Number.isNaN(v)).map(([k]) => k);
  if (invalidos.length > 0 || (entrada.pisCofins ?? 0) + (entrada.icmsIss ?? 0) >= 100) {
    erroEl.hidden = false;
    erroEl.textContent = "Confira os valores: use só números (vírgula decimal vale), dentro dos limites, e carga atual abaixo de 100%.";
    $("#sim-resultado").hidden = true;
    return;
  }
  erroEl.hidden = true;
  const resultado = simularPreco(entrada);
  const margem = margemSePrecoFixo(entrada);
  $("#res-preco").textContent = formatarMoeda(resultado.precoAtual);
  $("#res-base").textContent = formatarMoeda(resultado.baseLiquida);
  $("#res-carga-atual").textContent = `${String(resultado.cargaAtual).replace(".", ",")}%`;
  $("#res-carga-nova").textContent = `${String(resultado.cargaNova).replace(".", ",")}%`;
  $("#res-preco-novo").textContent = formatarMoeda(resultado.precoNovo);
  $("#res-variacao").textContent = `${resultado.variacao >= 0 ? "+" : ""}${String(resultado.variacao).replace(".", ",")}% (${resultado.diferenca >= 0 ? "+" : ""}${formatarMoeda(resultado.diferenca)})`;
  $("#res-frase").textContent =
    resultado.variacao > 0.05
      ? `Para manter a mesma base líquida, o preço precisa subir ${String(resultado.variacao).replace(".", ",")}%.`
      : resultado.variacao < -0.05
        ? `Com a carga nova menor, dá para baixar o preço ${String(Math.abs(resultado.variacao)).replace(".", ",")}% mantendo a mesma base líquida, ou manter o preço e ganhar margem.`
        : "A carga nova é praticamente igual à atual: o preço pode ficar onde está.";
  $("#res-base-fixa").textContent = formatarMoeda(margem.baseLiquidaNova);
  $("#res-perda").textContent = formatarMoeda(margem.perdaDeBase);
  $("#sim-resultado").hidden = false;
});

/* ---------- calendário ---------- */

{
  const lista = $("#calendario-lista");
  lista.replaceChildren();
  for (const marco of MARCOS) {
    const li = document.createElement("li");
    const tempo = document.createElement("time");
    tempo.dateTime = marco.data;
    tempo.textContent = dataValida(marco.data) ? formatarData(marco.data) : marco.data;
    const corpo = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = marco.titulo;
    const p = document.createElement("p");
    p.textContent = marco.detalhe;
    const fonte = document.createElement("p");
    fonte.textContent = `Fonte: ${rotuloFonte(marco.fonte)}`;
    const selo = document.createElement("span");
    selo.className = `selo ${marco.status.replace(" ", "-")}`;
    selo.textContent = marco.status;
    corpo.append(h3, p, fonte, selo);
    li.append(tempo, corpo);
    lista.append(li);
  }
}

/* ---------- fontes ---------- */

{
  const lista = $("#fontes-lista");
  lista.replaceChildren();
  for (const fonte of Object.values(FONTES)) {
    const li = document.createElement("li");
    const h3 = document.createElement("h3");
    h3.textContent = fonte.norma;
    const p = document.createElement("p");
    p.textContent = fonte.descricao;
    const selo = document.createElement("span");
    selo.className = `selo ${fonte.status.replace(" ", "-")}`;
    selo.textContent = fonte.status;
    li.append(h3, p, selo);
    lista.append(li);
  }
}

renderizarDiagnostico();

// Sem skeleton inicial (CLS AUD-04, 20/12/2026): o estado inicial já
// vem pré-renderizado no HTML e a inicialização só o substitui.

// Cofre (ESP-13): respostas/empresa cifrados carregam async; legado migra.
void (async () => {
  try {
    const bruto = localStorage.getItem(CHAVE_RESPOSTAS);
    if (bruto && ehCifrado(bruto)) {
      const claro = await decifrarTexto(bruto, "cofre-cbs-pronto");
      if (claro) {
        respostas = validarRespostas(JSON.parse(claro), ITENS.map((i) => i.id)).respostas;
        renderizarDiagnostico();
      }
    } else if (bruto) salvarRespostas();
    const empresa = localStorage.getItem(CHAVE_EMPRESA);
    if (empresa && ehCifrado(empresa)) {
      const claro = await decifrarTexto(empresa, "cofre-cbs-pronto");
      if (claro !== null) inputEmpresa.value = claro;
    }
  } catch { /* segue com o estado em memória */ }
})();
