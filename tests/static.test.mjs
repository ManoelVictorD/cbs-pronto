import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const RAIZ = new URL("..", import.meta.url).pathname;

function listar(dir, extensoes) {
  const achados = [];
  for (const nome of readdirSync(dir, { withFileTypes: true })) {
    const caminho = join(dir, nome.name);
    if (nome.isDirectory()) {
      if (["node_modules", ".git", "dist", "coverage"].includes(nome.name)) continue;
      achados.push(...listar(caminho, extensoes));
    } else if (extensoes.some((ext) => nome.name.endsWith(ext))) {
      achados.push(caminho);
    }
  }
  return achados;
}

test("index.html: CSP via meta sem frame-ancestors (A39) e sem scripts externos", () => {
  const html = readFileSync(join(RAIZ, "index.html"), "utf-8");
  assert.match(html, /http-equiv="Content-Security-Policy"/);
  const meta = html.match(/http-equiv="Content-Security-Policy"[^>]*content="([^"]*)"/s);
  assert.ok(meta, "meta CSP não encontrada");
  assert.ok(!meta[1].includes("frame-ancestors"), "frame-ancestors na meta CSP gera mensagem no console (A39)");
  assert.ok(!meta[1].includes("unsafe-inline") || meta[1].includes("style-src"), "CSP confere");
  // nenhum script/style de origem externa
  assert.ok(!/<script[^>]+src="https?:/i.test(html), "script externo");
  assert.ok(!/<link[^>]+href="https?:/i.test(html), "stylesheet externo");
  assert.ok(!/src="https?:\/\//i.test(html), "recurso externo em src");
  assert.ok(html.includes('lang="pt-BR"'), "lang pt-BR");
  assert.ok(html.includes("<h1"), "um h1 presente");
});

test("nenhuma URL http:// fora localhost em código, docs e config (A6)", () => {
  const arquivos = listar(RAIZ, [".html", ".js", ".mjs", ".css", ".md", ".json", ".yml", ".yaml", ".toml"]);
  const proibidos = [];
  for (const arquivo of arquivos) {
    if (arquivo.includes("/tests/") || arquivo.includes("package-lock.json")) continue;
    const conteudo = readFileSync(arquivo, "utf-8");
    for (const linha of conteudo.split("\n")) {
      if (/http:\/\//.test(linha) && !/localhost|127\.0\.0\.1/.test(linha)) {
        proibidos.push(`${arquivo}: ${linha.trim().slice(0, 120)}`);
      }
    }
  }
  assert.deepEqual(proibidos, []);
});

test("identidade visual própria: paleta bordô/cinza-quente/dourado; nada da Armadaine", () => {
  const css = readFileSync(join(RAIZ, "styles.css"), "utf-8").toLowerCase();
  assert.ok(css.includes("#7f1d1d"), "bordô #7F1D1D presente");
  assert.ok(css.includes("#f5f1eb"), "cinza-quente #F5F1EB presente");
  assert.ok(css.includes("#a16207"), "dourado-escuro #A16207 presente");
  const tudo = listar(RAIZ, [".html", ".css", ".js", ".mjs"])
    .filter((a) => !a.includes("/tests/") && !a.includes("/dist/"))
    .map((a) => readFileSync(a, "utf-8"))
    .join("\n");
  for (const cor of ["#0A1628", "#00D4B8", "#FFB020"]) {
    assert.ok(!tudo.toLowerCase().includes(cor.toLowerCase()), `cor da Armadaine ${cor} presente`);
  }
});

test("frame-buster presente (compensação de framing no Pages, A7)", () => {
  const buster = readFileSync(join(RAIZ, "frame-buster.js"), "utf-8");
  assert.ok(buster.includes("top !== self") || buster.includes("window.top"), "frame-buster ausente");
  const html = readFileSync(join(RAIZ, "index.html"), "utf-8");
  assert.ok(html.includes('src="frame-buster.js"'), "frame-buster não carregado no index.html");
});

test("security.txt existe com contato e prazo (A50)", () => {
  const txt = readFileSync(join(RAIZ, "public/.well-known/security.txt"), "utf-8");
  assert.match(txt, /Contact:/);
  assert.match(txt, /Expires:/);
});

test("nenhum segredo aparente em arquivo versionável (varredura simples)", () => {
  const arquivos = listar(RAIZ, [".html", ".js", ".mjs", ".css", ".md", ".json", ".yml", ".yaml", ".toml"]);
  const padroes = [/ghp_[A-Za-z0-9]{20,}/, /github_pat_[A-Za-z0-9_]{10,}/, /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/];
  for (const arquivo of arquivos) {
    const conteudo = readFileSync(arquivo, "utf-8");
    for (const padrao of padroes) {
      assert.ok(!padrao.test(conteudo), `${arquivo}: padrão de segredo ${padrao}`);
    }
  }
});
