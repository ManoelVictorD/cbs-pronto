/**
 * Nota de prontidão CBS/IBS — lógica pura (sem DOM, sem I/O).
 * Usada pelo app no navegador e pelos testes em Node.
 *
 * Regras:
 * - Status por item: "feito" (1), "andamento" (0,5), "pendente" (0), "na" (não se aplica — fora do cálculo).
 * - A nota da área é a média ponderada dos itens aplicáveis da área (pesos do item somam 100 por área).
 * - A nota geral é a média ponderada das áreas (pesos das áreas somam 100), considerando
 *   só as áreas que ainda têm ao menos um item aplicável; os pesos são renormalizados.
 * - Sem nenhum item aplicável, a nota é null (não há o que medir).
 */
import { AREAS, FAIXAS, ITENS } from "../data.js";

export const STATUS = {
  feito: { valor: 1, rotulo: "Feito" },
  andamento: { valor: 0.5, rotulo: "Em andamento" },
  pendente: { valor: 0, rotulo: "Não iniciado" },
  na: { valor: null, rotulo: "Não se aplica" },
};

export function statusValido(status) {
  return Object.prototype.hasOwnProperty.call(STATUS, status);
}

/** Nota de uma área (0–100) ou null quando nenhum item da área se aplica. */
export function notaArea(areaId, respostas) {
  const itens = ITENS.filter((item) => item.area === areaId);
  let somaPesos = 0;
  let soma = 0;
  for (const item of itens) {
    const status = respostas[item.id] ?? "pendente";
    if (!statusValido(status)) throw new Error(`Status inválido: ${String(status)}`);
    if (status === "na") continue;
    somaPesos += item.peso;
    soma += item.peso * STATUS[status].valor;
  }
  if (somaPesos === 0) return null;
  return Math.round((soma / somaPesos) * 1000) / 10;
}

/** Nota geral (0–100) ou null quando nenhum item se aplica. */
export function notaGeral(respostas) {
  let somaPesos = 0;
  let soma = 0;
  for (const area of AREAS) {
    const nota = notaArea(area.id, respostas);
    if (nota === null) continue;
    somaPesos += area.peso;
    soma += area.peso * nota;
  }
  if (somaPesos === 0) return null;
  return Math.round((soma / somaPesos) * 10) / 10;
}

/** Faixa de prontidão da nota (0–100). */
export function faixaDaNota(nota) {
  if (typeof nota !== "number" || !Number.isFinite(nota) || nota < 0 || nota > 100) {
    throw new Error("Nota fora do intervalo 0 a 100");
  }
  const faixa = FAIXAS.find((f) => nota >= f.min && nota <= f.max);
  if (!faixa) throw new Error("Nenhuma faixa para a nota");
  return faixa;
}

/** Contagem de itens por status (para o resumo). */
export function resumoRespostas(respostas) {
  const resumo = { feito: 0, andamento: 0, pendente: 0, na: 0, total: ITENS.length };
  for (const item of ITENS) {
    const status = respostas[item.id] ?? "pendente";
    if (!statusValido(status)) throw new Error(`Status inválido: ${String(status)}`);
    resumo[status] += 1;
  }
  return resumo;
}
