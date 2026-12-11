import test from "node:test";
import assert from "node:assert/strict";
import { FONTES, ITENS, MARCOS } from "../src/data.js";
import { dataValida, parseNumero, sanitizarTexto, validarRespostas } from "../src/lib/validate.mjs";

test("respostas válidas passam; status/chave inválidos são rejeitados sem quebrar", () => {
  const ok = validarRespostas({ f01: "feito", e02: "na" });
  assert.equal(ok.valido, true);
  assert.deepEqual(ok.rejeitados, []);
  const ruim = validarRespostas({ f01: "talvez", e02: "feito", "<script>": "feito", f03: 1 });
  assert.equal(ruim.valido, false);
  assert.deepEqual(ruim.respostas, { e02: "feito" });
  assert.ok(ruim.rejeitados.includes("f01"));
  assert.ok(ruim.rejeitados.includes("f03"));
});

test("com a allowlist de ITENS, 'constructor'/'prototype' são rejeitados (A21 11/12/2026)", () => {
  const ids = ITENS.map((i) => i.id);
  const r = validarRespostas({ f01: "feito", constructor: "feito", prototype: "na", toString: "feito" }, ids);
  assert.equal(r.valido, false);
  assert.deepEqual(r.respostas, { f01: "feito" });
  assert.ok(r.rejeitados.includes("constructor"));
  assert.ok(r.rejeitados.includes("prototype"));
  assert.ok(r.rejeitados.includes("toString"));
});

test("raiz inválida (null, array, string) vira objeto vazio", () => {
  for (const valor of [null, [], "feito", 42]) {
    const r = validarRespostas(valor);
    assert.equal(r.valido, false);
    assert.deepEqual(r.respostas, {});
  }
});

test("parseNumero aceita vírgula decimal e rejeita texto, vazio e fora da faixa", () => {
  assert.equal(parseNumero("11,2", { min: 0, max: 30 }), 11.2);
  assert.equal(parseNumero(" 100 ", { min: 0, max: 1000 }), 100);
  assert.equal(parseNumero("10.5", { min: 0, max: 30 }), 10.5);
  assert.equal(parseNumero("abc", { min: 0, max: 30 }), null);
  assert.equal(parseNumero("", { min: 0, max: 30 }), null);
  assert.equal(parseNumero("1e3", { min: 0, max: 30 }), null);
  assert.equal(parseNumero("31", { min: 0, max: 30 }), null);
  assert.equal(parseNumero("10; alert(1)", { min: 0, max: 30 }), null);
  assert.equal(parseNumero("0x10", { min: 0, max: 30 }), null);
});

test("sanitizarTexto remove caracteres de HTML e limita o tamanho", () => {
  assert.equal(sanitizarTexto("<script>alert(1)</script> Empresa X"), "scriptalert(1)/script Empresa X");
  assert.equal(sanitizarTexto("  Padaria do Zé  "), "Padaria do Zé");
  assert.equal(sanitizarTexto("a".repeat(200), 10), "a".repeat(10));
  assert.equal(sanitizarTexto(123), "");
  assert.equal(sanitizarTexto(null), "");
});

test("dataValida aceita ISO real no intervalo e rejeita o resto", () => {
  assert.equal(dataValida("2027-01-01"), true);
  assert.equal(dataValida("2026-02-30"), false);
  assert.equal(dataValida("01/01/2027"), false);
  assert.equal(dataValida("2027-13-01"), false);
  assert.equal(dataValida("2025-12-31"), false);
  assert.equal(dataValida("2034-01-01"), false);
  assert.equal(dataValida(""), false);
});

test("integridade dos dados: todo item e marco aponta para fonte existente", () => {
  for (const item of ITENS) {
    assert.ok(FONTES[item.fonte], `item ${item.id}: fonte ${item.fonte}`);
    if (item.fonteExtra) assert.ok(FONTES[item.fonteExtra], `item ${item.id}: fonteExtra ${item.fonteExtra}`);
    assert.ok(item.prazo && dataValida(item.prazo), `item ${item.id}: prazo`);
    assert.ok(item.titulo.length > 10 && item.descricao.length > 20, `item ${item.id}: texto`);
    assert.ok(item.responsavel.length > 0, `item ${item.id}: responsável`);
  }
  for (const marco of MARCOS) {
    assert.ok(FONTES[marco.fonte], `marco ${marco.data}: fonte`);
    assert.ok(["confirmado", "a confirmar", "a verificar"].includes(marco.status));
    assert.ok(dataValida(marco.data), `marco ${marco.data}`);
  }
  // marcos ordenados por data
  for (let i = 1; i < MARCOS.length; i++) {
    assert.ok(MARCOS[i].data >= MARCOS[i - 1].data, "marcos fora de ordem");
  }
  // o marco da cobrança está presente
  assert.ok(MARCOS.some((m) => m.data === "2027-01-01" && m.titulo.includes("CBS")));
});

test("toda fonte tem norma, descrição e status válido", () => {
  for (const [chave, fonte] of Object.entries(FONTES)) {
    assert.ok(fonte.norma.length > 5, chave);
    assert.ok(fonte.descricao.length > 10, chave);
    assert.ok(["confirmado", "a confirmar", "a verificar"].includes(fonte.status), chave);
  }
  // ao menos uma fonte marcada "a verificar" (honestidade: nem tudo está definido)
  assert.ok(Object.values(FONTES).some((f) => f.status === "a verificar"));
});
