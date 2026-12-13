# Modelo de Ameaças — cbs-pronto

> Site estático, zero dependências, zero back-end, zero dados enviados.
> O modelo de ameaças é proporcional a essa superfície — pequena, mas tratada com o mesmo rigor.

## Ativos ("joias da coroa")

| Ativo | Valor | Onde vive |
|---|---|---|
| Conteúdo fiscal correto (regras, alíquotas, prazos) | Alto — dado errado aqui faz a empresa decidir errado | `src/data.js` (versionado) |
| Respostas do usuário (diagnóstico da empresa) | Médio — revela a situação fiscal de uma empresa | Só no `localStorage` do navegador do usuário |
| Reputação do repositório (portfólio do autor) | Alto — é o portfólio público de quem se posiciona em Cybersecurity | GitHub |

## Atores e vetores

| Ator | Vetor | Controle |
|---|---|---|
| Atacante web | XSS via entrada do usuário (nome da empresa, valores do simulador) | `textContent` em todo texto de usuário (nunca `innerHTML`); validação de entradas (`src/lib/validate.mjs`); CSP `script-src 'self'` sem `unsafe-inline` |
| Atacante web | Clickjacking (site embutido em iframe) | Frame-buster em `frame-buster.js` (o Pages não permite header; `frame-ancestors` na meta seria ignorado e geraria mensagem no console — A39) |
| Atacante web | Dependência externa comprometida (CDN, fonte) | Não há nenhuma: zero dependências, zero CDN, zero fonte externa; CSP `connect-src 'none'` |
| Atacante de supply-chain | Pacote malicioso / versão comprometida | Zero dependências npm — não há o que envenenar; `actions.lock` + SHA pin em todo workflow; Socket.dev no CI |
| Atacante de supply-chain | Action de CI comprometida (tag mutável) | Todas as Actions fixadas por SHA (A17); `actions.lock` verificado no CI; zizmor audita os workflows |
| Atacante de supply-chain | Texto não confiável em workflow (issue/PR) | Nenhum workflow passa texto de issue/PR para shell ou agente com credencial (A34); `persist-credentials: false` em todos os checkouts |
| Editor mal-intencionado | Dado fiscal errado no conteúdo (alíquota, prazo) | Cada regra cita fonte + data em `src/data.js`; status explícito (confirmado / a confirmar / a verificar); teste de integridade dos dados (`tests/data.test.mjs`) |
| Usuário | Dado inconsistente (localStorage corrompido, valor absurdo) | Validação de tudo que vem do `localStorage` (`validarRespostas`); valores fora da faixa rejeitados; o app nunca quebra por dado ruim (A10) |
| Operador | Push com segredo ou com CI vermelho | Gitleaks + TruffleHog no CI; secret scanning + push protection; branch protection por status checks; pre-commit com Gitleaks (A45) |

## O que NÃO é ameaça aqui (decisões registradas)

- **Não há autenticação nem autorização** — não há usuário, conta ou dado de terceiros no servidor. Não há o que autenticar (B1/B2/B9 N/A — sem back-end).
- **Não há upload de arquivo** (B11 N/A), **pagamento** (B13 N/A), **banco de dados** (B12 N/A) nem **LGPD de tratamento** (B7 N/A — o projeto não trata dado pessoal de ninguém; o dado do usuário nunca sai da máquina dele).
- **Não há PWA/service worker** — o app é uma página estática; nada é cacheado além do que o navegador já faz (A29 N/A).
- **Sem modelo de ML** (A48 N/A). **Sem container** (A24 N/A). **Sem domínio próprio** (A27 N/A — o site vive em `manoelvictord.github.io`).

## Riscos aceitos e registrados (nenhum é "exceção" — são decisões com motivo)

1. **Headers de segurança no Pages.** O GitHub Pages não permite headers customizados: não há HSTS, `X-Frame-Options` nem CSP por header. Compensação: CSP via `<meta>`, frame-buster em JS e zero dependência externa (A7 N/A com compensação registrada).
2. **Alíquota da CBS a confirmar.** A referência de 11,3% (TCU) ainda depende do Senado. O app mostra 11,2% como padrão **marcado como "a confirmar"** e permite alterar o valor no simulador — nunca afirma o número como definitivo.
3. **2ª versão do regulamento pendente.** Marcada "a verificar" no app e no README; o acompanhamento é item do próprio checklist (g03).
4. **Canary token (A49).** PLANTADA 11/12 — URL: https://canarytokens.com/tags/s3nvo9zdhzm2z24wvb68n2glb/contact.php, alerta para victorduarterabelo@gmail.com (tipo URL, nunca credencial). Se a URL for acessada, um alerta vai para o e-mail de monitoramento.

## Controles por camada (resumo da baseline aplicada)

Seção 1 (todos os projetos): A1 Gitleaks, A2 auditoria, A3 Semgrep/CodeQL, A4 Dependabot, A5 secret scanning, A6 HTTPS, A7 CSP+frame-buster, A8/A9/A10 validação e resiliência, A11 logs sem dados, A12 CI verde, A13 README+SECURITY, A14 sem EOL, A15 branch protection, A16 dependency review, A17 SHA pins, A18 Scorecard, A19 SARIF+security-extended, A20 N/A (sem servidor — timeout/limite não se aplicam a página estática), A21 teste adversário (`docs/TESTE-ADVERSARIO.md`), A22 resiliência, A23 permissões mínimas, A25 SBOM (CycloneDX, zero dependências), A26 plano de incidente, A28 uptime, A30 OWASP Top 10:2025 mapeado abaixo, A32 Node 24.24.0 pinado, A34 lockfile+zizmor, A35 N/A (sem bot com escrita), A36 zero dependências + Socket, A39 console silencioso verificado com interação real, A42 TruffleHog, A43 ZAP, A44 reporte privado, A45 pre-commit, A46 fuzz com sementes nos testes, A47 Socket, A49 ver item 4 acima, A50 security.txt, A51 trava do Gitleaks. A29, A31, A37, A38, A40, A41 são de ambiente/operador, fora do código do repo — o ambiente é verificado pelo cron diário do operador.

## Mapa OWASP Top 10:2025 (A30)

| Categoria | Aplicação neste projeto |
|---|---|
| A01 Broken Access Control | N/A — sem recursos protegidos; todo conteúdo é público por desenho |
| A02 Security Misconfiguration | CSP restritiva, sem `unsafe-inline`, sem dependência externa; workflows com permissões mínimas |
| A03 Supply Chain Failures | Zero dependências; Actions por SHA; lockfile; Socket.dev |
| A04 Cryptographic Failures | N/A — sem dado sensível em trânsito ou repouso no projeto |
| A05 Injection | `textContent` sempre; validação de entradas; sem `eval`, sem SQL |
| A06 Insecure Design | Dado fiscal com fonte+data e status; nada afirmado sem verificação |
| A07 Authentication Failures | N/A — sem autenticação |
| A08 Software/Data Integrity | SBOM; build reproduzível por script (`scripts/build.mjs`); sem artefato binário |
| A09 Logging/Alerting Failures | Sem logs com dados; uptime monitorado; alertas do GitHub |
| A10 Exceptional Conditions | Falha fechada: dado inválido é rejeitado, nunca executado; erro tratado sem vazar detalhe |

**Regra de falha fechada:** erro em validação ou em leitura do `localStorage` resulta em valor seguro padrão — nunca em liberação ou execução.

## Correções — auditoria 12/12, passadas 3/4 (frente 1, subconjunto B)

- **Gap 2.2 (importante):** `scripts/serve.mjs` serve somente `dist/` e falha
  fechado se ele não existir (antes caía para a raiz do repo e expunha
  `/.git/config`, `/package.json`); valida o `Host` (só 127.0.0.1/localhost/
  [::1] — corta DNS rebinding), nega dotfiles (exceto `.well-known/`),
  confere o caminho resolvido dentro de `dist/` inclusive após symlink e
  aceita só GET/HEAD.
- **Gap 2.3 (melhoria):** `parseNumero` aceita milhar pt-BR (`1.234,56`);
  `validarRespostas` tem teto de entradas processadas e de rejeitados;
  `simularPreco(null)` vira erro de validação, não `TypeError`.
- O gap 2.1 (CodeQL js/log-injection #10) já tinha sido corrigido na passada 2
  desta auditoria — não foi refeito.

## Cobertura por catálogo de ameaças (A57–A64) — 13/12/2026

Fechamento da auditoria integral: cobertura declarada **por catálogo e por
superfície**, nunca absoluta. Catálogos: OWASP Top10 2025/ASVS 5/API 2023/
LLM+Agentic 2026/MCP, MITRE ATT&CK/ATLAS, CWE Top25 2025, NIST CSF2/SSDF/
AI RMF, CIS v8.1, CISA KEV, STRIDE/LINDDUN, SLSA v1.2, LGPD/ANPD.
Superfície deste repo: web.
Nível ASVS (A58): L1 aplicável (estático/sem login). Achado mapeia ASVS+OWASP+CWE.
Evidência automatizada presente: Gitleaks+TruffleHog `--results=verified,unknown` (action injeta `--fail`; repetir a flag quebra o CLI — provado em log 13/12); SBOM CycloneDX em CI; ZAP baseline agendado; fuzz em CI; uptime horário Pages (A28); console silencioso A39 em CI.
KEV∩inventário (A60): catálogo CISA KEV 2026.12.11 (11/12/2026) × alertas
Dependabot abertos = **0 matches** em 13/12/2026 (alertas abertos: 0).
SLSA (A61): sem release pública binária: N/A registrado (A61); SBOM em CI cobre o inventário. LLM/agente (A59): sem LLM/agente/MCP neste repo: linhas 14–17/36–37 N/A por superfície (A59).
Humano (A63): callback em número conhecido + dupla aprovação para mudança
sensível; voz/vídeo/rosto não autenticam. Resposta (A64): plano em
`INCIDENT-RESPONSE.md`; tabletop simulado registrado em 13/12/2026,
próximo trimestral até 2027-03-13; restore drill onde houver dados
persistentes (ver exceções/gatilhos neste documento, se houver).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline + evidência em CI (ver acima) |
| 4 | Injection | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 5 | XSS | aplicável | controles da baseline + evidência em CI (ver acima) |
| 6 | SSRF | N/A | superfície inexistente neste repo (backend/mcp) — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | N/A | superfície inexistente neste repo (auth) — nunca por improbabilidade |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 11 | Desserialização/upload/path traversal | N/A | superfície inexistente neste repo (backend/desktop/mcp) — nunca por improbabilidade |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo (backend/desktop) — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker/k8s) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud/k8s) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo (mobile) — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | N/A | superfície inexistente neste repo (auth/backend/dados) — nunca por improbabilidade |
| 30 | Webhook replay/pagamento | N/A | superfície inexistente neste repo (pagamento) — nunca por improbabilidade |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 32 | DNS takeover/email spoof | aplicável | controles da baseline + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | aplicável | controles da baseline + evidência em CI (ver acima) |
| 34 | Extensão editor/navegador maliciosa | aplicável | controles da baseline + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | aplicável | controles da baseline + evidência em CI (ver acima) |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | N/A | superfície inexistente neste repo (backend/dados) — nunca por improbabilidade |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline + evidência em CI (ver acima) |
