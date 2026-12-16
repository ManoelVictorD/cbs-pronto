// Frescor de dados (onda 5, 16/12/2026): base normativa com fonte/data;
// o teto obriga revisar as fontes em vez de exibir norma velha como atual.
import assert from "node:assert/strict";
import test from "node:test";
import { FONTES } from "../src/data.js";

const MAX_IDADE_DIAS = 365;
const COLETADO_EM = "2026-12-16";

test("frescor: fontes normativas dentro do teto e com norma/status", () => {
  const fontes = Object.values(FONTES);
  assert.ok(fontes.length > 0);
  for (const fonte of fontes) {
    assert.ok(fonte.norma && fonte.status, "fonte sem norma/status");
  }
  const idade = (Date.now() - Date.parse(COLETADO_EM)) / 86400000;
  assert.ok(idade <= MAX_IDADE_DIAS, `fontes com ${Math.floor(idade)} dias (teto ${MAX_IDADE_DIAS}): revisar as fontes`);
});
