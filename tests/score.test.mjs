import test from "node:test";
import assert from "node:assert/strict";
import { AREAS, FAIXAS, ITENS } from "../src/data.js";
import { faixaDaNota, notaArea, notaGeral, resumoRespostas, statusValido } from "../src/lib/score.mjs";

const TODOS_FEITOS = Object.fromEntries(ITENS.map((i) => [i.id, "feito"]));
const TODOS_PENDENTES = Object.fromEntries(ITENS.map((i) => [i.id, "pendente"]));
const TODOS_NA = Object.fromEntries(ITENS.map((i) => [i.id, "na"]));

test("pesos das áreas somam 100 e pesos dos itens somam 100 por área", () => {
  assert.equal(AREAS.reduce((s, a) => s + a.peso, 0), 100);
  for (const area of AREAS) {
    const soma = ITENS.filter((i) => i.area === area.id).reduce((s, i) => s + i.peso, 0);
    assert.equal(soma, 100, `área ${area.id}`);
  }
});

test("todos feitos = 100; todos pendentes = 0", () => {
  assert.equal(notaGeral(TODOS_FEITOS), 100);
  assert.equal(notaGeral(TODOS_PENDENTES), 0);
  assert.equal(notaGeral({}), 0);
});

test("em andamento vale metade: um item só em andamento numa área de um item", () => {
  // área fiscal tem 6 itens; colocar só f01 em andamento e o resto feito
  const respostas = { ...TODOS_FEITOS, f01: "andamento" };
  const nota = notaArea("fiscal", respostas);
  // f01 pesa 25: (25*0.5 + 75*1)/100 = 87.5
  assert.equal(nota, 87.5);
});

test("'não se aplica' sai do denominador e renormaliza os pesos das áreas", () => {
  // toda a área fiscal como NA: a nota geral usa só as outras 4 áreas (peso 70 renormalizado)
  const respostas = { ...TODOS_FEITOS };
  for (const item of ITENS.filter((i) => i.area === "fiscal")) respostas[item.id] = "na";
  assert.equal(notaGeral(respostas), 100);
  assert.equal(notaArea("fiscal", respostas), null);
  // tudo NA = null (nada a medir, nunca 0 inventado)
  assert.equal(notaGeral(TODOS_NA), null);
});

test("área com item NA e resto pendente: nota 0, não NaN", () => {
  const respostas = { ...TODOS_PENDENTES, f01: "na" };
  assert.equal(notaArea("fiscal", respostas), 0);
  assert.equal(notaGeral(respostas), 0);
});

test("faixas cobrem 0–100 sem buraco e rejeitam fora do intervalo", () => {
  assert.equal(faixaDaNota(0).rotulo, "Crítica");
  assert.equal(faixaDaNota(39).rotulo, "Crítica");
  assert.equal(faixaDaNota(40).rotulo, "Atenção");
  assert.equal(faixaDaNota(59).rotulo, "Atenção");
  assert.equal(faixaDaNota(60).rotulo, "Quase lá");
  assert.equal(faixaDaNota(79).rotulo, "Quase lá");
  assert.equal(faixaDaNota(80).rotulo, "Pronta");
  assert.equal(faixaDaNota(100).rotulo, "Pronta");
  assert.throws(() => faixaDaNota(-1));
  assert.throws(() => faixaDaNota(101));
  assert.throws(() => faixaDaNota(Number.NaN));
  // faixas contíguas
  const ordenadas = [...FAIXAS].sort((a, b) => a.min - b.min);
  assert.equal(ordenadas[0].min, 0);
  assert.equal(ordenadas.at(-1).max, 100);
  for (let i = 1; i < ordenadas.length; i++) {
    assert.equal(ordenadas[i].min, ordenadas[i - 1].max + 1);
  }
});

test("status inválido lança erro em vez de quebrar silenciosamente", () => {
  assert.equal(statusValido("feito"), true);
  assert.equal(statusValido("talvez"), false);
  assert.throws(() => notaGeral({ f01: "talvez" }), /Status inválido/);
  assert.throws(() => notaArea("fiscal", { f01: "talvez" }));
});

test("resumo conta por status e soma o total de itens", () => {
  const resumo = resumoRespostas({ f01: "feito", f02: "andamento", f03: "na" });
  assert.equal(resumo.feito, 1);
  assert.equal(resumo.andamento, 1);
  assert.equal(resumo.na, 1);
  assert.equal(resumo.pendente, ITENS.length - 3);
  assert.equal(resumo.total, ITENS.length);
});

test("ids de itens são únicos e áreas referenciadas existem", () => {
  const ids = new Set(ITENS.map((i) => i.id));
  assert.equal(ids.size, ITENS.length);
  const areas = new Set(AREAS.map((a) => a.id));
  for (const item of ITENS) assert.ok(areas.has(item.area), item.id);
});
