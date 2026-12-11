# Arquitetura — cbs-pronto

## Visão geral

Site estático, zero dependências, zero back-end. O usuário responde a um
checklist no navegador; a nota, o plano e a simulação são calculados
localmente; nada sai da máquina.

```
┌─────────────────────────────────────────────────────────┐
│ GitHub Pages (estático)                                 │
│  index.html + styles.css + favicon.svg + frame-buster.js│
│  src/app.js  ──►  src/data.js (base de conhecimento)    │
│        │         src/lib/{score,simulator,plan,validate}│
│        └─► localStorage (respostas — só neste navegador)│
└─────────────────────────────────────────────────────────┘
```

## Decisões (ADR, formato curto)

### 1. Zero dependências npm
**Decisão:** nenhuma dependência de runtime, build ou teste (só Node embutido).
**Por quê:** elimina a maior superfície de supply-chain (A36 — pacote malicioso
não é detectado por `npm audit`); o build é um script de cópia; os testes usam
`node:test`. O custo é não ter framework — aceito, porque o app é um formulário
com cinco abas, não um SPA.

### 2. Lógica pura separada da interface
**Decisão:** `src/lib/*.mjs` não toca em DOM, `localStorage` ou rede; `src/app.js`
só liga a lógica ao DOM.
**Por quê:** a mesma lógica é testada em Node sem navegador e reutilizada no app
sem duplicação. Se um cálculo muda, muda num lugar só, com teste.

### 3. Base de conhecimento como dado, não como texto solto
**Decisão:** itens, fontes, marcos e parâmetros do simulador vivem em
`src/data.js` como estruturas, cada regra apontando para uma chave de `FONTES`.
**Por quê:** o teste de integridade (`tests/data.test.mjs`) prova que toda regra
cita uma fonte existente, que todo prazo é uma data válida e que os pesos somam
100. Dado fiscal sem fonte não entra no app.

### 4. "Não se aplica" sai do cálculo
**Decisão:** itens NA são excluídos do denominador e os pesos das áreas são
renormalizados; sem nenhum item aplicável, a nota é `null` (nunca 0 inventado).
**Por quê:** uma empresa do Simples sem Imposto Seletivo não pode ser punida
pela nota por itens que não se aplicam a ela; e "sem dados" não é "nota zero".

### 5. Simulador transparente, não "caixa-preta"
**Decisão:** o modelo é documentado no código e na interface (base líquida =
preço / (1 + carga atual); preço novo = base × (1 + carga nova)); os parâmetros
(CBS, IBS, reduções) são visíveis e editáveis.
**Por quê:** estimativa fiscal opaca destrói confiança; quem discorda de um
parâmetro vê qual é e muda. O resultado é marcado como estimativa educativa.

### 6. CSP via meta + frame-buster (sem header no Pages)
**Decisão:** CSP restritiva em `<meta>` (sem `frame-ancestors`, que só vale por
header e geraria mensagem no console — A39) + frame-buster em arquivo externo.
**Por quê:** o GitHub Pages não permite headers; declarar a proteção na meta
seria falsa sensação de segurança. O frame-buster é a compensação real.

### 7. Console-check via CDP, com interação
**Decisão:** `scripts/console-check.mjs` abre o site no Chromium headless via
CDP e verifica o console no carregamento E na interação (5 abas, checklist,
simulador, plano). Portas únicas por execução para não colidir com outros
servidores locais.
**Por quê:** HTTP 200 não prova funcionamento; o check anterior (só carregamento)
não via erro de interação. A lição do `pkill -f` amplo também está registrada
aqui: portas únicas, nunca matar processo alheio.

## Fluxos

### Diagnóstico
1. `renderizarDiagnostico()` lê `respostas` (validadas por `validarRespostas`).
2. `notaGeral()` / `notaArea()` calculam a nota; `faixaDaNota()` dá o rótulo.
3. Cada clique num status salva no `localStorage` e re-renderiza.

### Plano
1. `gerarPlano()` filtra pendentes/em andamento, ordena por prazo → peso do item → peso da área.
2. `diasParaPrazo` é calculado contra a data de hoje (UTC, formato ISO).
3. Exportação monta um `.txt` via `Blob` (sem servidor).

### Simulador
1. `parseNumero()` aceita vírgula decimal e rejeita texto, notação científica e fora da faixa.
2. `simularPreco()` valida tudo antes de calcular; erro → mensagem genérica, sem detalhe interno.
3. `margemSePrecoFixo()` mostra a perda de base se o preço não mudar.

## Testes

`node --test tests/*.test.mjs` — 37 testes:
- `score`: pesos, nota 100/0, metade, NA/renormalização, faixas contíguas.
- `simulator`: invariantes (carga igual → preço igual), reduções, rejeição de entradas, fuzz com sementes (500 entradas aleatórias).
- `plan`: ordem por prazo, desempate por peso, vencidos, data inválida.
- `data`: integridade da base (fonte existe, prazo válido, marcos ordenados).
- `static`: CSP sem `frame-ancestors`, sem URL em claro, paleta própria, frame-buster, `security.txt`, varredura simples de segredos.

## Operação

- **Build:** `node scripts/build.mjs` copia os arquivos do app para `dist/` e valida CSP + `security.txt`. O deploy no Pages usa `dist/`.
- **CI:** `.github/workflows/ci.yml` (testes, auditoria, Gitleaks + trava A51, Trivy, Semgrep, CodeQL, dependency review, SBOM, lockfile, zizmor, console-check), `secret-scan.yml` (TruffleHog), `zap.yml` (DAST semanal), `socket.yml`, `scorecard.yml`, `pages.yml`, `uptime.yml`.
- **Monitoramento:** uptime horário no Pages + alertas do GitHub (A28).
