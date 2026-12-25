// ESP-14 (2026-12-25): tabela de decisao da faixa da nota e da nota da
// area. Condicoes: nota fora de 0 a 100, nota nas fronteiras das faixas
// declaradas nos dados, area so com itens nao aplicaveis, area com
// status invalido. Colunas viaveis derivadas das faixas reais.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { faixaDaNota, notaArea } from "../src/lib/score.mjs";
import { AREAS, FAIXAS, ITENS } from "../src/data.js";

describe("tabela de decisao: faixaDaNota e notaArea", () => {
  it("cada fronteira de faixa cai na propria faixa", () => {
    for (const f of FAIXAS) {
      assert.equal(faixaDaNota(f.min), f);
      assert.equal(faixaDaNota(f.max), f);
    }
  });
  it("nota fora do intervalo e recusada", () => {
    assert.throws(() => faixaDaNota(-1));
    assert.throws(() => faixaDaNota(101));
    assert.throws(() => faixaDaNota(Number.NaN));
  });
  it("area so com nao se aplica da nota nula, nao zero inventado", () => {
    const area = AREAS[0];
    const respostas = {};
    for (const item of ITENS.filter((i) => i.area === area.id)) {
      respostas[item.id] = "na";
    }
    assert.equal(notaArea(area.id, respostas), null);
  });
  it("status invalido e recusado", () => {
    const item = ITENS[0];
    assert.throws(() => notaArea(item.area, { [item.id]: "talvez" }));
  });
});
