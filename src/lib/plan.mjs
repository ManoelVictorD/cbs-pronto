/**
 * Plano de ação — lógica pura.
 *
 * Regras:
 * - Só entram no plano os itens "pendente" ou "andamento" (o que falta fazer).
 * - Ordem: primeiro o prazo mais curto; em empate, o maior peso dentro da área;
 *   em empate, o maior peso da área.
 * - Cada item do plano traz o atraso em dias em relação a uma data de referência
 *   (para sinalizar o que já venceu) e a fonte da regra.
 * - Itens "feito" e "na" nunca entram no plano.
 */
import { AREAS, ITENS } from "../data.js";

const MS_POR_DIA = 24 * 60 * 60 * 1000;

function diasAte(prazoISO, referenciaISO) {
  const prazo = new Date(`${prazoISO}T00:00:00Z`);
  const referencia = new Date(`${referenciaISO}T00:00:00Z`);
  if (Number.isNaN(prazo.getTime()) || Number.isNaN(referencia.getTime())) {
    throw new Error("Data inválida");
  }
  return Math.round((prazo.getTime() - referencia.getTime()) / MS_POR_DIA);
}

export function gerarPlano(respostas, referenciaISO = new Date().toISOString().slice(0, 10)) {
  const pesoArea = new Map(AREAS.map((area) => [area.id, area.peso]));
  const pendentes = ITENS.filter((item) => {
    const status = respostas[item.id] ?? "pendente";
    return status === "pendente" || status === "andamento";
  }).map((item) => {
    const dias = diasAte(item.prazo, referenciaISO);
    return {
      ...item,
      pesoArea: pesoArea.get(item.area) ?? 0,
      status: respostas[item.id] ?? "pendente",
      diasParaPrazo: dias,
      vencido: dias < 0,
    };
  });
  pendentes.sort((a, b) => {
    if (a.prazo !== b.prazo) return a.prazo < b.prazo ? -1 : 1;
    if (a.peso !== b.peso) return b.peso - a.peso;
    return b.pesoArea - a.pesoArea;
  });
  return pendentes;
}

/** Resumo do plano: quantos itens, quantos vencidos, próximo prazo. */
export function resumoPlano(plano) {
  const vencidos = plano.filter((item) => item.vencido).length;
  const proximo = plano.length > 0 ? plano[0].prazo : null;
  return { total: plano.length, vencidos, proximoPrazo: proximo };
}
