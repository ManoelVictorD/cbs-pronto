// Regressão 2026-12-19: elevacao-a11y.css 404 no Pages (arquivo na raiz,
// fora do dist publicado), com erro de console nos 3 tamanhos.
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('regressão elevacao-a11y 404 de 2026-12-19', () => {
  it('asset de acessibilidade mora em public e entra no dist', () => {
    assert.ok(existsSync(new URL('../public/elevacao-a11y.css', import.meta.url)));
    assert.ok(!existsSync(new URL('../elevacao-a11y.css', import.meta.url)));
  });
});
