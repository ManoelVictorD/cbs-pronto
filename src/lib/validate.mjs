/**
 * Validação de entradas — lógica pura (A9/A10 da baseline).
 *
 * Toda entrada externa (respostas do checklist vindas do localStorage,
 * números do simulador, datas) é validada antes de usar. Dado inválido
 * nunca quebra o app: é rejeitado e substituído por um valor seguro.
 *
 * A21 (passada 4, 11/12/2026): a chave da resposta tem que ser um id de
 * ITENS — o regex /^[a-z0-9]+$/ sozinho aceitava "constructor",
 * "toString" e "prototype" (dado de localStorage). A allowlist vem do
 * chamador (app.js passa os ids de ITENS); sem ela, vale só o formato.
 */

export function validarRespostas(valor, idsValidos) {
  if (valor === null || typeof valor !== "object" || Array.isArray(valor)) {
    return { valido: false, respostas: {}, rejeitados: ["raiz"] };
  }
  const validos = new Set(["feito", "andamento", "pendente", "na"]);
  const permitidos = idsValidos ? new Set(idsValidos) : null;
  const respostas = {};
  const rejeitados = [];
  // Teto de processamento (gap 2.3): objeto gigante do localStorage não
  // pode acumular rejeitados sem limite nem travar a aba.
  const MAX_ENTRADAS = 1000;
  const MAX_REJEITADOS = 100;
  const registrarRejeitado = (chave) => {
    if (rejeitados.length < MAX_REJEITADOS) rejeitados.push(chave);
  };
  let processadas = 0;
  for (const [chave, status] of Object.entries(valor)) {
    processadas += 1;
    if (processadas > MAX_ENTRADAS) {
      registrarRejeitado("excedente");
      break;
    }
    if (
      typeof chave !== "string" ||
      chave.length > 12 ||
      !/^[a-z0-9]+$/.test(chave) ||
      (permitidos !== null && !permitidos.has(chave))
    ) {
      registrarRejeitado(String(chave));
      continue;
    }
    if (typeof status !== "string" || !validos.has(status)) {
      registrarRejeitado(chave);
      continue;
    }
    respostas[chave] = status;
  }
  return { valido: rejeitados.length === 0, respostas, rejeitados };
}

/**
 * Número digitado no simulador: aceita vírgula decimal e milhar pt-BR
 * ("1.234,56" → 1234.56, gap 2.3), rejeita o resto. Sem vírgula, o ponto
 * continua sendo decimal ("10.5" → 10.5).
 */
export function parseNumero(texto, { min, max }) {
  if (typeof texto !== "string") return null;
  const limpo = texto.trim().replace(/\s/g, "");
  let normalizado;
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(limpo)) {
    normalizado = limpo.replace(/\./g, "").replace(",", ".");
  } else {
    normalizado = limpo.replace(",", ".");
  }
  if (!/^-?\d+(\.\d+)?$/.test(normalizado)) return null;
  const valor = Number(normalizado);
  if (!Number.isFinite(valor) || valor < min || valor > max) return null;
  return valor;
}

/** Texto livre (nome da empresa, observações): sem HTML, tamanho limitado. */
export function sanitizarTexto(texto, maximo = 120) {
  if (typeof texto !== "string") return "";
  return texto.replace(/[<>&"']/g, "").trim().slice(0, maximo);
}

/** Data ISO (AAAA-MM-DD) válida, dentro de um intervalo sensato. */
export function dataValida(iso) {
  if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const data = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(data.getTime())) return false;
  return data.toISOString().slice(0, 10) === iso && iso >= "2026-01-01" && iso <= "2033-12-31";
}
