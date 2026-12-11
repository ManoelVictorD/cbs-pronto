/**
 * cbs-pronto — base de conhecimento do diagnóstico.
 *
 * Cada regra traz fonte e data. Status da fonte:
 * - "confirmado": verificado em fonte pública antes de 11/12/2026.
 * - "a confirmar": número/ato ainda depende de decisão (ex.: Senado).
 * - "a verificar": pendência sem norma publicada até a data de verificação.
 *
 * Fontes consultadas em 11/12/2026 (ver README.md, seção Fontes).
 */

export const FONTES = {
  lc214: {
    norma: "Lei Complementar 214/2025 (16/01/2025)",
    descricao: "Institui o IBS, a CBS e o Imposto Seletivo e disciplina a transição.",
    status: "confirmado",
  },
  ec132: {
    norma: "Emenda Constitucional 132/2023 (20/12/2023)",
    descricao: "Cria o IVA dual (CBS federal + IBS estadual/municipal) e o cronograma de transição (arts. 125 a 129 do ADCT).",
    status: "confirmado",
  },
  lc227: {
    norma: "Lei Complementar 227/2026",
    descricao: "Institui o Comitê Gestor do IBS (CGIBS) e disciplina o processo administrativo do IBS.",
    status: "confirmado",
  },
  dec12955: {
    norma: "Decreto 12.955/2026",
    descricao: "Regulamento da CBS.",
    status: "confirmado",
  },
  dec13194: {
    norma: "Decreto 13.194/2026 (DOU extra 02/12/2026)",
    descricao: "Altera o Decreto 12.955/2026 (regulamento da CBS). Vigência na publicação, salvo arts. 528 a 536 (Zona Franca e Áreas de Livre Comércio), a partir de 01/01/2027.",
    status: "confirmado",
  },
  ato13: {
    norma: "Ato Técnico Conjunto RFB/SUFIS/CGIBS nº 13, de 30/11/2026 (publicado 02/12/2026)",
    descricao: "Põe em produção em 14/12/2026 as NTs 2026.005 v1.01, 2026.006 v1.02, 2026.008 v1.02 (NF-e/NFC-e), 2026.004 v1.02 (CT-e, NFCom, BP-e, NF3e) e NT SE/CGNFS-e 009 v1.02 (NFS-e).",
    status: "confirmado",
  },
  ato4: {
    norma: "Ato Conjunto RFB/CGIBS nº 4, de 30/07/2026",
    descricao: "Calendário de obrigatoriedade dos documentos fiscais da reforma: NF-e/NFC-e com IBS/CBS desde 03/08/2026 (regime regular); NFS-e desde 01/10/2026.",
    status: "confirmado",
  },
  nt2025002: {
    norma: "Nota Técnica 2025.002-RTC (Portal Nacional da NF-e)",
    descricao: "Acrescenta à NF-e e à NFC-e o grupo de IBS e CBS por item (base, alíquotas, valores, reduções, diferimento), o CST próprio e o cClassTrib, e o grupo do Imposto Seletivo.",
    status: "confirmado",
  },
  nt2026010: {
    norma: "Nota Técnica 2026.010 v1.00 (01/10/2026)",
    descricao: "Novo leiaute do DANFE: bloco 'Total do IBS/CBS/IS', CRT no quadro do emitente e cClassTrib, base, alíquota e valor por item. Cronograma: 01/12/2026.",
    status: "confirmado",
  },
  tcu113: {
    norma: "TCU — cálculo da alíquota de referência da CBS (28/10/2026)",
    descricao: "O plenário do TCU aprovou o cálculo de 11,3% para a alíquota de referência da CBS de 2027. Quem fixa o número final é o Senado Federal, por resolução, com prazo até 15/12/2026.",
    status: "a confirmar",
  },
  receita488: {
    norma: "Receita Federal — Painel de Registro de Operações de Consumo (dados públicos, divulgados em 03/12/2026)",
    descricao: "48,8% dos cerca de 1,5 milhão de fornecedores obrigados a destacar a CBS não fazem o destaque corretamente. Só 38,4% dos estabelecimentos obrigados destacaram a CBS em todas as notas no período analisado (489.326 de 1.275.356); em volume de documentos, 86% saíram com a informação.",
    status: "confirmado",
  },
  cgsn196: {
    norma: "Resolução CGSN 196/2026 (DOU 24/11/2026)",
    descricao: "Adapta o Simples Nacional à entrada da CBS e do IBS. Defis de 2026 até 31/03/2027.",
    status: "confirmado",
  },
  mp1399: {
    norma: "Medida Provisória 1.399/2026",
    descricao: "Fixa as alíquotas do Imposto Seletivo, que começa em 02/02/2027.",
    status: "confirmado",
  },
  adi8053: {
    norma: "ADI 8.053 (CNA, CNC e CNT, STF)",
    descricao: "Pede que o regime de transição de 2026 seja mantido até a publicação das normas pendentes. Sem decisão até a data de verificação — a regra vigente mantém o início da cobrança em 01/01/2027.",
    status: "a verificar",
  },
  reg2versao: {
    norma: "2ª versão do regulamento do IBS e da CBS",
    descricao: "Pendente de divulgação até a data de verificação (03/12/2026). Acompanhar no portal da Receita Federal e do CGIBS.",
    status: "a verificar",
  },
};

/**
 * Áreas do diagnóstico. Os pesos somam 100 e refletem o impacto de cada
 * área no risco de a empresa chegar a 01/01/2027 sem conseguir emitir,
 * apurar ou precificar corretamente.
 */
export const AREAS = [
  { id: "fiscal", nome: "Fiscal", peso: 30, descricao: "Destaque na nota, apuração e créditos." },
  { id: "erp", nome: "ERP e sistemas", peso: 25, descricao: "Emissor, leiaute e integração com a SEFAZ." },
  { id: "cadastro", nome: "Cadastro", peso: 20, descricao: "Produtos, serviços e classificação tributária." },
  { id: "financeiro", nome: "Financeiro e comercial", peso: 15, descricao: "Preço, caixa e contratos." },
  { id: "governanca", nome: "Governança e pessoas", peso: 10, descricao: "Equipe, contador e acompanhamento das normas." },
];

/**
 * Itens do checklist. `peso` é o peso do item DENTRO da área (soma 100 por área).
 * `prazo` é a data-limite sugerida (ISO). `responsavel` é sugestão de dono.
 * `fonte` aponta para uma chave de FONTES.
 */
export const ITENS = [
  // ---- Fiscal (30) ----
  { id: "f01", area: "fiscal", peso: 25, titulo: "Destaque de CBS e IBS em todas as notas", descricao: "NF-e e NFC-e saem com o grupo de IBS e CBS por item (base, alíquota, valor), sem nota sem destaque. Em 2026 a ausência não rejeita a nota; em 2027, sim — e só 38,4% das empresas obrigadas acertam em todas as notas hoje.", prazo: "2026-12-20", responsavel: "Fiscal / contador", fonte: "nt2025002", fonteExtra: "receita488" },
  { id: "f02", area: "fiscal", peso: 20, titulo: "CST de IBS/CBS e cClassTrib corretos por item", descricao: "Cada item tem o CST próprio de IBS/CBS e o código de classificação tributária (cClassTrib) correspondente à operação. Erro aqui é o erro mais comum do destaque.", prazo: "2026-12-20", responsavel: "Fiscal / contador", fonte: "nt2025002" },
  { id: "f03", area: "fiscal", peso: 15, titulo: "Apuração da CBS de 2027 configurada", descricao: "A apuração deixa de ser teste: CBS cobrada com a alíquota de referência menos 0,1 p.p. (11,2% se o Senado confirmar os 11,3% calculados pelo TCU) e PIS/Cofins extintos. O valor exato ainda depende do Senado — acompanhar até 15/12/2026.", prazo: "2026-12-31", responsavel: "Fiscal / contador", fonte: "tcu113", fonteExtra: "lc214" },
  { id: "f04", area: "fiscal", peso: 15, titulo: "Crédito sobre o estoque de 31/12/2026 levantado", descricao: "Inventário do estoque em 31/12/2026 feito e documentado. Para quem estava no regime cumulativo de PIS/Cofins (típico do Lucro Presumido), o regulamento garante crédito presumido de 9,25% sobre os bens em estoque adquiridos no país para revenda.", prazo: "2026-12-31", responsavel: "Fiscal / estoque", fonte: "dec12955" },
  { id: "f05", area: "fiscal", peso: 15, titulo: "Imposto Seletivo mapeado (se aplicável)", descricao: "Se a empresa vende veículo, tabaco, bebida alcoólica ou açucarada, bem mineral ou outro produto sujeito ao Imposto Seletivo, o grupo do IS está no item da nota. O IS começa em 02/02/2027. Se nada disso se aplica, marque 'não se aplica'.", prazo: "2027-01-31", responsavel: "Fiscal", fonte: "mp1399", fonteExtra: "nt2025002" },
  { id: "f06", area: "fiscal", peso: 10, titulo: "Regras do Simples Nacional conferidas (se optante)", descricao: "Se a empresa é optante do Simples Nacional: regras da Resolução CGSN 196/2026 lidas, regime de caixa de 2026 fechado (valores a receber até 31/12 entram em dezembro) e grupo IBS/CBS na nota a partir de 01/03/2027. Se não é optante, marque 'não se aplica'.", prazo: "2027-02-28", responsavel: "Contador", fonte: "cgsn196", fonteExtra: "ato4" },
  // ---- ERP e sistemas (25) ----
  { id: "e01", area: "erp", peso: 30, titulo: "Emissor atualizado para as notas técnicas vigentes", descricao: "O emissor (próprio ou do ERP) está na versão que implementa as NTs em produção em 14/12/2026 (NF-e/NFC-e: NT 2026.005 v1.01, 2026.006 v1.02 e 2026.008 v1.02). Versão antiga = nota rejeitada ou sem os campos novos.", prazo: "2026-12-14", responsavel: "TI / fornecedor do ERP", fonte: "ato13" },
  { id: "e02", area: "erp", peso: 25, titulo: "Emissão testada em homologação com os campos novos", descricao: "Notas de teste emitidas em homologação com grupo IBS/CBS, CST e cClassTrib, e validadas contra as regras da SEFAZ — incluindo devolução que referencia a nota original item a item.", prazo: "2026-12-20", responsavel: "TI / fiscal", fonte: "nt2025002" },
  { id: "e03", area: "erp", peso: 20, titulo: "DANFE novo impresso e conferido", descricao: "O DANFE sai com o bloco 'Total do IBS/CBS/IS', o CRT no quadro do emitente e o cClassTrib por item — e os valores batem com o XML. O DANFE só mostra o que está no XML: se o XML veio errado, o papel vem errado igual.", prazo: "2026-12-20", responsavel: "TI / fiscal", fonte: "nt2026010" },
  { id: "e04", area: "erp", peso: 15, titulo: "NFS-e no padrão nacional (se presta serviço)", descricao: "Serviços emitidos pelo Emissor Nacional da NFS-e (obrigatório para ME/EPP do Simples desde 01/11/2026) ou com o padrão nacional aplicado. Se a empresa não presta serviço, marque 'não se aplica'.", prazo: "2026-12-31", responsavel: "TI / fiscal", fonte: "ato4" },
  { id: "e05", area: "erp", peso: 10, titulo: "Backup e volta atrás testados antes da virada", descricao: "Backup do cadastro e das configurações fiscais feito e restore testado. Se a atualização do emissor falhar na virada, há um plano de volta (e não é 'reinstalar na hora').", prazo: "2026-12-28", responsavel: "TI", fonte: "lc214" },
  // ---- Cadastro (20) ----
  { id: "c01", area: "cadastro", peso: 35, titulo: "cClassTrib definido para cada produto e serviço", descricao: "Todo item do cadastro tem o cClassTrib correspondente à operação (tributação integral, redução, alíquota zero, diferimento, etc.). Sem isso, o emissor não sabe o que destacar.", prazo: "2026-12-20", responsavel: "Fiscal / cadastro", fonte: "nt2025002" },
  { id: "c02", area: "cadastro", peso: 25, titulo: "Regime tributário (CRT) e NCM revisados", descricao: "O CRT do emitente está certo e o NCM de cada produto foi revisado — NCM errado muda o tratamento tributário do item e o crédito de quem compra.", prazo: "2026-12-20", responsavel: "Fiscal / cadastro", fonte: "nt2026010" },
  { id: "c03", area: "cadastro", peso: 20, titulo: "Reduções e regimes específicos aplicados item a item", descricao: "Itens com redução (ex.: saúde e educação com 60%; bares e restaurantes com 40% nos itens do regime específico) estão separados dos itens de alíquota cheia — a redução não é automática nem vale para a conta inteira.", prazo: "2026-12-31", responsavel: "Fiscal", fonte: "lc214" },
  { id: "c04", area: "cadastro", peso: 20, titulo: "Cadastro de clientes e fornecedores atualizado", descricao: "CNPJ/CPF, inscrição e regime dos clientes e fornecedores conferidos — o crédito de quem compra é o valor destacado na nota de compra, então o dado errado no cadastro vira erro em cadeia.", prazo: "2026-12-31", responsavel: "Comercial / cadastro", fonte: "dec12955" },
  // ---- Financeiro e comercial (15) ----
  { id: "n01", area: "financeiro", peso: 35, titulo: "Preços recalculados com a CBS de 2027", descricao: "A tabela de preços foi refeita com a CBS efetiva de 2027 (e o IBS de 0,1%) no lugar do PIS/Cofins — use o simulador desta página. Preço mantido no achismo come margem ou perde venda.", prazo: "2026-12-31", responsavel: "Financeiro / comercial", fonte: "tcu113", fonteExtra: "lc214" },
  { id: "n02", area: "financeiro", peso: 25, titulo: "Caixa de janeiro projetado com a CBS a recolher", descricao: "O caixa de janeiro/2027 considera que a CBS passa a ser recolhida de verdade (em 2026 era teste, sem recolhimento). Sem projeção, o imposto vira surpresa no caixa.", prazo: "2026-12-31", responsavel: "Financeiro", fonte: "lc214" },
  { id: "n03", area: "financeiro", peso: 20, titulo: "Contratos e propostas com cláusula de preço revisados", descricao: "Contratos de fornecimento e propostas em aberto dizem quem absorve a mudança de tributo — sem cláusula, a empresa absorve sozinha.", prazo: "2027-01-31", responsavel: "Comercial / jurídico", fonte: "lc214" },
  { id: "n04", area: "financeiro", peso: 20, titulo: "Pagamentos antecipados tratados conforme o regulamento", descricao: "Adiantamentos de clientes seguem a regra nova (débito no documento fiscal emitido em até 5 dias do pagamento, no máximo até o dia 3 do período seguinte; dispensada a nota do adiantamento se a entrega ocorrer em até 5 dias). Regra alterada pelo Decreto 13.194/2026, em 02/12/2026.", prazo: "2027-01-31", responsavel: "Financeiro / fiscal", fonte: "dec13194" },
  // ---- Governança e pessoas (10) ----
  { id: "g01", area: "governanca", peso: 35, titulo: "Equipe treinada para emitir com os campos novos", descricao: "Quem emite nota sabe preencher CST, cClassTrib e grupo IBS/CBS — e sabe o que fazer quando a SEFAZ rejeita. Treino feito com nota de teste, não só com slide.", prazo: "2026-12-31", responsavel: "Fiscal / RH", fonte: "nt2025002" },
  { id: "g02", area: "governanca", peso: 30, titulo: "Contador avisado e com o plano em mãos", descricao: "O contador recebeu este diagnóstico e confirmou o plano — ele é quem assina a apuração. A Receita avisou em 19/11/2026 que vai contatar contadores de empresas com indício de destaque ausente ou parcial.", prazo: "2026-12-20", responsavel: "Dono / contador", fonte: "receita488" },
  { id: "g03", area: "governanca", peso: 20, titulo: "Acompanhamento das normas pendentes agendado", descricao: "Alguém é dono de acompanhar: fixação da alíquota pelo Senado (até 15/12/2026), 2ª versão do regulamento e decisão da ADI 8.053. Sem dono, a mudança chega pela rejeição da nota.", prazo: "2026-12-15", responsavel: "Dono / fiscal", fonte: "tcu113", fonteExtra: "reg2versao" },
  { id: "g04", area: "governanca", peso: 15, titulo: "Plano B para a virada escrito e testado", descricao: "Se o emissor cair ou a SEFAZ rejeitar em 02/01/2027, está escrito quem faz o quê (emissão em contingência, comunicação ao cliente, contato do suporte do ERP). Plano B só na cabeça não é plano.", prazo: "2026-12-28", responsavel: "Dono / TI", fonte: "ato13" },
];

/** Marcos do calendário da transição (2026–2033). */
export const MARCOS = [
  { data: "2026-10-01", titulo: "NFS-e com IBS/CBS para serviços em geral", detalhe: "Obrigatoriedade dos documentos da reforma para a NFS-e (serviços sujeitos ao ISS).", fonte: "ato4", status: "confirmado" },
  { data: "2026-11-01", titulo: "NFS-e nacional obrigatória para ME/EPP do Simples", detalhe: "Micro e pequenas empresas do Simples passam a emitir nota de serviço pelo Emissor Nacional da NFS-e.", fonte: "ato4", status: "confirmado" },
  { data: "2026-11-19", titulo: "Receita avisa contadores sobre destaque incompleto", detalhe: "A Receita Federal anunciou contato com cerca de 25 mil contadores responsáveis por ~72 mil empresas com indício de destaque ausente ou parcial de CBS/IBS.", fonte: "receita488", status: "confirmado" },
  { data: "2026-12-02", titulo: "Regulamento da CBS muda (Decreto 13.194/2026)", detalhe: "DOU extra altera o Decreto 12.955/2026, com vigência na publicação (salvo Zona Franca/Áreas de Livre Comércio, a partir de 01/01/2027). No mesmo dia, o Ato Técnico Conjunto nº 13 põe novas NTs em produção em 14/12.", fonte: "dec13194", status: "confirmado" },
  { data: "2026-12-14", titulo: "Novas notas técnicas em produção", detalhe: "NF-e/NFC-e: NT 2026.005 v1.01, 2026.006 v1.02, 2026.008 v1.02; CT-e/NFCom/BP-e: NT 2026.004 v1.02; NFS-e: NT SE/CGNFS-e 009 v1.02.", fonte: "ato13", status: "confirmado" },
  { data: "2026-12-15", titulo: "Senado fixa a alíquota de referência da CBS", detalhe: "Prazo para o Senado fixar por resolução a alíquota de referência (TCU calculou 11,3%). Se não fixar no prazo, vale o número do TCU. A CONFIRMAR — acompanhar.", fonte: "tcu113", status: "a confirmar" },
  { data: "2026-12-31", titulo: "Fim do ano de teste — inventário do estoque", detalhe: "Último dia do teste (CBS 0,9% / IBS 0,1% sem recolhimento) e data do inventário que garante o crédito presumido sobre o estoque.", fonte: "dec12955", status: "confirmado" },
  { data: "2027-01-01", titulo: "CBS passa a ser cobrada; PIS e Cofins extintos", detalhe: "A CBS é cobrada com a alíquota de referência menos 0,1 p.p.; o IBS fica em 0,1% (0,05% estadual + 0,05% municipal) em 2027–2028. PIS e Cofins são revogados.", fonte: "lc214", status: "confirmado" },
  { data: "2027-02-02", titulo: "Imposto Seletivo começa", detalhe: "Início da cobrança do Imposto Seletivo, com as alíquotas fixadas pela MP 1.399/2026.", fonte: "mp1399", status: "confirmado" },
  { data: "2027-03-01", titulo: "Simples Nacional: grupo IBS/CBS na NF-e/NFC-e", detalhe: "Empresas do Simples passam a informar IBS e CBS nos documentos fiscais.", fonte: "ato4", status: "confirmado" },
  { data: "2027-03-31", titulo: "Defis de 2026", detalhe: "Entrega da Defis de 2026 (pelo PGDAS-D 2018).", fonte: "cgsn196", status: "confirmado" },
  { data: "2029-01-01", titulo: "ICMS e ISS começam a cair (2029–2032)", detalhe: "Redução gradual de ICMS e ISS, substituídos pelo IBS, até a extinção em 2033.", fonte: "ec132", status: "confirmado" },
  { data: "2033-01-01", titulo: "Fim da transição — ICMS e ISS extintos", detalhe: "O novo sistema (CBS + IBS) passa a valer integralmente; o período de transição termina.", fonte: "ec132", status: "confirmado" },
];

/** Parâmetros do simulador de impacto no preço. */
export const SIMULADOR = {
  cbsReferenciaTcu: 11.3,
  cbsEfetiva2027: 11.2,
  ibs2027: 0.1,
  cbsTeste2026: 0.9,
  ibsTeste2026: 0.1,
  pisCofinsCumulativo: 3.65,
  pisCofinsNaoCumulativo: 9.25,
  reducoes: [
    { id: "nenhuma", rotulo: "Sem redução (alíquota cheia)", fator: 1 },
    { id: "restaurante", rotulo: "Bares e restaurantes — redução de 40% (LC 214/2025, arts. 273 a 276)", fator: 0.6 },
    { id: "saude-educacao", rotulo: "Saúde e educação — redução de 60% (LC 214/2025)", fator: 0.4 },
    { id: "cesta-basica", rotulo: "Cesta básica nacional — alíquota zero (LC 214/2025)", fator: 0 },
  ],
};

/** Faixas da nota de prontidão. */
export const FAIXAS = [
  { min: 80, max: 100, rotulo: "Pronta", cor: "#14532D", descricao: "A empresa chega a 01/01/2027 com os pontos principais resolvidos. Falta fechar os itens pendentes do plano." },
  { min: 60, max: 79, rotulo: "Quase lá", cor: "#92400E", descricao: "A base existe, mas há itens bloqueantes abertos. O plano abaixo resolve na ordem certa." },
  { min: 40, max: 59, rotulo: "Atenção", cor: "#9A3412", descricao: "Há lacunas que podem virar nota rejeitada ou perda de crédito em janeiro. Tratar os itens de fiscal e ERP primeiro." },
  { min: 0, max: 39, rotulo: "Crítica", cor: "#7F1D1D", descricao: "A empresa não está pronta: o risco de parar de emitir, perder crédito e pagar mais do que deve é alto. Começar hoje pelo plano abaixo." },
];
