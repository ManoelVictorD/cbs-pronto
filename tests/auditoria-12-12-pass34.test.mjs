import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { request } from "node:http";
import { join } from "node:path";
import { parseNumero, validarRespostas } from "../src/lib/validate.mjs";
import { simularPreco, validarEntradas } from "../src/lib/simulator.mjs";

// Regressões da auditoria 12/12, passadas 3/4 (gaps 2.2 e 2.3; o 2.1,
// log-injection #10, já foi corrigido na passada 2).

test("gap 2.3: parseNumero aceita milhar pt-BR", () => {
  assert.equal(parseNumero("1.234,56", { min: 0, max: 100000 }), 1234.56);
  assert.equal(parseNumero("1.234.567,89", { min: 0, max: 10000000 }), 1234567.89);
  assert.equal(parseNumero("11,2", { min: 0, max: 30 }), 11.2);
  assert.equal(parseNumero("10.5", { min: 0, max: 30 }), 10.5);
  assert.equal(parseNumero("1,234.56", { min: 0, max: 100000 }), null);
});

test("gap 2.3: validarRespostas tem teto para objeto gigante", () => {
  const gigante = {};
  for (let i = 0; i < 5000; i += 1) gigante[`x${i}`] = "talvez";
  const r = validarRespostas(gigante);
  assert.equal(r.valido, false);
  assert.ok(r.rejeitados.length <= 100, `rejeitados=${r.rejeitados.length}`);
});

test("gap 2.3: simularPreco(null) é erro de validação, não TypeError", () => {
  assert.ok(validarEntradas(null).length > 0);
  assert.throws(() => simularPreco(null), /Entradas inválidas/);
  assert.throws(() => simularPreco(undefined), /Entradas inválidas/);
});

function pedir(porta, caminho, host) {
  return new Promise((resolvePromise, reject) => {
    const req = request(
      { host: "127.0.0.1", port: porta, path: caminho, headers: { host } },
      (res) => {
        res.resume();
        res.on("end", () => resolvePromise(res.statusCode));
      },
    );
    req.on("error", reject);
    req.end();
  });
}

test("gap 2.2: serve.mjs só serve dist/, nega dotfile e Host estranho", async () => {
  const raiz = new URL("..", import.meta.url).pathname;
  const dist = join(raiz, "dist");
  const criouDist = !existsSync(join(dist, "index.html"));
  if (criouDist) {
    mkdirSync(join(dist, ".well-known"), { recursive: true });
    writeFileSync(join(dist, "index.html"), "<html>ok</html>");
    writeFileSync(join(dist, ".well-known", "security.txt"), "Contact: mailto:x@y.z\n");
  }
  const porta = 44100 + Math.floor(Math.random() * 500);
  const filho = spawn(process.execPath, ["scripts/serve.mjs", String(porta)], {
    cwd: raiz,
    stdio: "ignore",
  });
  try {
    let subiu = false;
    for (let i = 0; i < 50 && !subiu; i += 1) {
      try {
        subiu = (await pedir(porta, "/", `127.0.0.1:${porta}`)) === 200;
      } catch {
        await new Promise((r) => setTimeout(r, 100));
      }
    }
    assert.ok(subiu, "servidor local não subiu");
    assert.equal(await pedir(porta, "/.git/config", `127.0.0.1:${porta}`), 404);
    assert.equal(await pedir(porta, "/package.json", `127.0.0.1:${porta}`), 404);
    assert.equal(await pedir(porta, "/../package.json", `127.0.0.1:${porta}`), 404);
    assert.equal(await pedir(porta, "/.well-known/security.txt", `127.0.0.1:${porta}`), 200);
    // DNS rebinding: Host do atacante não pode ler nada.
    assert.equal(await pedir(porta, "/", "evil.example.com"), 403);
    assert.equal(await pedir(porta, "/", `localhost:${porta}`), 200);
  } finally {
    filho.kill();
    if (criouDist) rmSync(dist, { recursive: true, force: true });
  }
});
