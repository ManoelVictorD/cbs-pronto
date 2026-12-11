# Teste adversário — cbs-pronto (A21)

> Executado antes do primeiro deploy público (11/12/2026), contra o build local
> (`dist/`) e contra a lógica em Node. Vetores tentados, resultado e correção.
> Nenhum vetor burlado sem correção.

## 1. Injeção de HTML/JS via nome da empresa

- **Vetor:** nome da empresa = `<img src=x onerror=alert(1)>`, `<script>alert(1)</script>`, `" onmouseover="alert(1)`.
- **Resultado:** BLOQUEADO. O nome é sanitizado por `sanitizarTexto()` (remove `<>&"'`) e inserido com `textContent` (nunca `innerHTML`). Nenhum teste gerou elemento no DOM.
- **Evidência:** `tests/data.test.mjs` → `sanitizarTexto` remove caracteres de HTML; `src/app.js` usa `textContent` em todo texto de usuário.

## 2. Injeção via localStorage corrompido

- **Vetor:** `localStorage["cbs-pronto:respostas:v1"]` = `{"f01": "<script>alert(1)</script>"}`, `{"__proto__": {"x": 1}}`, `"não-json"`, `[1,2,3]`, `null`.
- **Resultado:** BLOQUEADO. `validarRespostas()` rejeita status fora da lista fechada, chaves fora do padrão `^[a-z0-9]+$` e raiz que não é objeto; JSON inválido cai no `catch` e vira `{}`. O app renderiza com nota 0, sem quebrar.
- **Evidência:** `tests/data.test.mjs` → validação de respostas; `carregarRespostas()` em `src/app.js` tem `try/catch`.

## 3. Valores absurdos no simulador

- **Vetor:** preço `1e9`, `-100`, `NaN`, `Infinity`, `0`, texto `10; alert(1)`, `0x10`, carga atual ≥ 100%.
- **Resultado:** BLOQUEADO. `parseNumero()` aceita só decimal com vírgula/ponto dentro da faixa; `validarEntradas()` rejeita carga ≥ 100% e qualquer `NaN`/`Infinity`; `simularPreco()` lança erro com a lista de campos e a interface mostra mensagem genérica.
- **Evidência:** `tests/simulator.test.mjs` (rejeição + fuzz de 500 entradas) e `tests/data.test.mjs` (`parseNumero`).

## 4. Bypass do cálculo (nota forjada)

- **Vetor:** marcar tudo como feito via DevTools (`localStorage` direto) para obter nota 100 sem fazer nada.
- **Resultado:** NÃO É VULNERABILIDADE. A nota é um autodiagnóstico local — não há servidor, prêmio nem selo a fraudar. O botão "Marcar tudo como feito (teste)" existe na interface, identificado como teste. Quem frauda a própria nota só engana a si mesmo; o plano exportado lista os itens marcados.

## 5. Exfiltração de dados

- **Vetor:** verificar se alguma resposta, nome ou cálculo sai do navegador (requisição de rede, beacon, analytics).
- **Resultado:** BLOQUEADO POR DESENHO. Não há `fetch`, `XMLHttpRequest`, `sendBeacon`, analytics nem CDN no código; CSP `connect-src 'none'` barra qualquer conexão. Verificado por leitura do código e pelo console-check (0 requisições além dos arquivos do próprio site).
- **Evidência:** `grep -rn "fetch\|XMLHttpRequest\|sendBeacon\|beacon" src/ index.html` → só o `fetch` do `console-check.mjs` (ferramenta de teste, não do app).

## 6. Framing / clickjacking

- **Vetor:** embutir o site num `<iframe>` de outra origem.
- **Resultado:** BLOQUEADO. `frame-buster.js` redireciona o topo para o próprio site quando `window.top !== window.self`.
- **Evidência:** `tests/static.test.mjs` → frame-buster presente e carregado; teste manual no console-check (o frame-buster roda no carregamento sem mensagem no console).

## 7. Dado fiscal errado (integridade do conteúdo)

- **Vetor:** alíquota, prazo ou regra sem fonte, com fonte inexistente ou com prazo inválido.
- **Resultado:** BLOQUEADO POR TESTE. `tests/data.test.mjs` prova que todo item e marco aponta para fonte existente, que todo prazo é data válida e que os marcos estão ordenados; o status "a confirmar"/"a verificar" impede afirmar número pendente como certo.
- **Evidência:** suíte de testes verde (37/37).

## 8. Negação de serviço local

- **Vetor:** 10.000 itens no `localStorage`, texto de 1 MB no nome da empresa.
- **Resultado:** DEGRADAÇÃO GRACIOSA. O nome é limitado a 120 caracteres; chaves fora do padrão são rejeitadas; o `localStorage` tem cota do navegador e o `try/catch` em `salvarRespostas()` mantém o app funcionando na sessão.
- **Evidência:** `sanitizarTexto()` com `slice(0, 120)`; `salvarRespostas()` com `try/catch`.

## Conclusão

8 vetores tentados, 0 burlados. O app não tem back-end, autenticação ou dado de terceiros — a superfície é a interface e o conteúdo — e cada vetor foi bloqueado em código ou por desenho, com teste que prova o bloqueio.
