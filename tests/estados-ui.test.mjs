// Estados da UI (A95): estado inicial pré-renderizado no HTML (CLS
// AUD-04, 20/12/2026 — skeleton removido deslocava o conteúdo);
// vazio e erro presentes na interface.
import assert from "node:assert";
import { readFileSync } from "node:fs";
import test from "node:test";

const ler = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

test("estados-ui: sem skeleton inicial que desloca o conteúdo (CLS AUD-04)", () => {
  const html = ler("index.html");
  assert.ok(!html.includes('data-estado="carregando"'));
});
test("CLS AUD-04: diagnóstico pré-renderizado no HTML, JS substitui sem duplicar (20/12/2026)", () => {
  const html = ler("index.html");
  // Sem pré-renderização, o módulo deferido expandia #areas (0 -> 6244px
  // desktop) e removia o skeleton após a pintura: CLS local 0,532 desktop.
  assert.equal((html.match(/class="item"/g) ?? []).length, 23);
  assert.match(html, /id="placar-resumo">0 de 23 itens respondidos/);
  assert.match(html, /id="calendario-lista" class="calendario"><li>/);
  assert.match(html, /id="fontes-lista" class="fontes"><li>/);
  assert.match(html, /<select id="sim-reducao"><option/);
  assert.ok(!html.includes('style="')); // CSP style-src 'self' bloqueia inline
  const main = ler("src/app.js");
  assert.ok(main.includes("selectReducao.replaceChildren()"));
  assert.ok((main.match(/lista\.replaceChildren\(\)/g) ?? []).length >= 2);
});
test("estados-ui: vazio e erro presentes na interface", () => {
  const fonte = (ler("src/app.js") + ler("index.html")).toLowerCase();
  assert.ok(/vazio|empty|sem resultados|nenhum/.test(fonte));
  assert.ok(/erro|error|falha/.test(fonte));
});
