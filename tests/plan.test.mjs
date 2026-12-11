import test from "node:test";
import assert from "node:assert/strict";
import { ITENS } from "../src/data.js";
import { gerarPlano, resumoPlano } from "../src/lib/plan.mjs";

const TODOS_FEITOS = Object.fromEntries(ITENS.map((i) => [i.id, "feito"]));
const REFERENCIA = "2026-12-11";

test("tudo feito = plano vazio", () => {
  assert.deepEqual(gerarPlano(TODOS_FEITOS, REFERENCIA), []);
  assert.deepEqual(resumoPlano([]), { total: 0, vencidos: 0, proximoPrazo: null });
});

test("tudo pendente = plano com todos os itens, ordenado por prazo", () => {
  const plano = gerarPlano({}, REFERENCIA);
  assert.equal(plano.length, ITENS.length);
  for (let i = 1; i < plano.length; i++) {
    assert.ok(plano[i].prazo >= plano[i - 1].prazo, `${plano[i].id} fora de ordem`);
  }
  assert.equal(plano[0].prazo, "2026-12-14");
});

test("em andamento entra no plano; feito e 'não se aplica' não entram", () => {
  const respostas = { f01: "andamento", f02: "feito", f03: "na" };
  const plano = gerarPlano(respostas, REFERENCIA);
  assert.ok(plano.some((i) => i.id === "f01"));
  assert.ok(!plano.some((i) => i.id === "f02"));
  assert.ok(!plano.some((i) => i.id === "f03"));
});

test("itens com prazo passado são marcados vencidos com dias negativos", () => {
  const plano = gerarPlano({}, "2026-12-15");
  const item = plano.find((i) => i.id === "e01");
  assert.equal(item.vencido, true);
  assert.equal(item.diasParaPrazo, -1);
  const resumo = resumoPlano(plano);
  assert.ok(resumo.vencidos >= 1);
  assert.equal(resumo.proximoPrazo, "2026-12-14");
});

test("desempate por prazo: maior peso do item vem primeiro", () => {
  // 2026-12-20 tem f01 (peso 25), f02 (20), e02 (25), e03 (20), c01 (35), c02 (25), g02 (30)
  const plano = gerarPlano({}, REFERENCIA);
  const doDia = plano.filter((i) => i.prazo === "2026-12-20");
  assert.equal(doDia[0].id, "c01"); // peso 35, o maior do dia
  assert.ok(doDia[0].peso >= doDia[1].peso);
});

test("data de referência inválida lança erro", () => {
  assert.throws(() => gerarPlano({}, "não-é-data"));
});

test("o plano traz status, fonte e responsável de cada item", () => {
  const plano = gerarPlano({ f01: "pendente" }, REFERENCIA);
  const item = plano.find((i) => i.id === "f01");
  assert.equal(item.status, "pendente");
  assert.equal(item.fonte, "nt2025002");
  assert.ok(item.responsavel.length > 0);
  assert.ok(item.titulo.length > 0);
});
