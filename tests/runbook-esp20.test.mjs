// Gate ESP-20 (observabilidade/incidente, 2026-12-22): o runbook de
// operacao precisa existir com as secoes obrigatorias, a taxa de queima
// numerica do orcamento de erro e o link a partir de ESPECIALISTAS.md.
// Se uma secao sumir ou o limiar virar texto vago, o CI reprova.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import test from "node:test";

const RAIZ = process.cwd();
const runbook = readFileSync(join(RAIZ, "docs", "RUNBOOK.md"), "utf8");
const especialistas = readFileSync(
  join(RAIZ, "docs", "ESPECIALISTAS.md"),
  "utf8",
);

const SECOES = [
  "## Sintomas e primeiros sinais",
  "## Onde olhar: logs, métricas e health",
  "## Diagnóstico passo a passo",
  "## Mitigação",
  "## Rollback",
  "## Alerta por taxa de queima do orçamento de erro",
  "## Escalação",
  "## Pós-incidente",
];

test("tem todas as secoes obrigatorias", () => {
  for (const secao of SECOES) {
    assert.ok(runbook.includes(secao), secao);
    }
});

test("aponta o rollback e o SLO do projeto", () => {
  assert.ok(runbook.includes("docs/ROLLBACK.md"));
  assert.ok(runbook.includes("docs/SLO.md"));
});

test("define taxa de queima numerica em janela curta e longa", () => {
  assert.ok(runbook.includes("14,4x"));
  assert.ok(runbook.includes("6x"));
  assert.ok(runbook.includes("1 h"));
  assert.ok(runbook.includes("5 min"));
  assert.ok(runbook.includes("6 h"));
  assert.ok(runbook.includes("30 min"));
});

test("e alcancavel a partir de ESPECIALISTAS.md", () => {
  assert.ok(especialistas.includes("RUNBOOK.md"));
});

test("nao usa travessao", () => {
  assert.ok(!runbook.includes("\u2014"));
});
