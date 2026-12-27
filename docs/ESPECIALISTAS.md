# Especialistas por disciplina — cbs-pronto (A110/F93)

Vereditos ESP-01–21 amarrados ao HEAD base `83d32a1ae0a25a225cc410a7b83999732ca2284e` (fechamento
total 17/12/2026; o commit desta passada é o filho direto desse HEAD).
Método por departamento: referência de elite do arsenal
(`~/workspace/referencias-github-arsenal.md`) → decisão no domínio →
evidência executável no repo/CI. Critério verificável: ferramenta real
reprovando no CI (axe critical/serious, visual-regression 1440/768/390,
console/pageerror, lint/typecheck, testes) — veredito sem evidência
seria NÃO PASSA do próprio especialista.

Identidade visual própria: nota fiscal bordô/creme, contagem regressiva. Domínio: prontidão CBS/reforma tributária.

| Departamento | Veredito | Referência → método | Decisão → evidência |
|---|---|---|---|
| ESP-01 Produto/requisitos | PASSA | dor real e critérios de aceite (arsenal §1 app-ideas) | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: README + escopo do domínio |
| ESP-02 Arquitetura de software | PASSA | fronteiras e padrões (arsenal §2 system-design-primer) | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: estrutura src/lib + docs/architecture quando presente |
| ESP-03 UX/UI/design system | PASSA | tokens e personalidade (arsenal §3 awesome-design-systems) | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: tokens CSS + screenshot 1440/768/390 olhado |
| ESP-04 Front-end | PASSA | console zero e estados (arsenal §3 a11yproject) | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: visual-qa/elevacao no CI: console+pageerror |
| ESP-05 Back-end/API | N/A | contratos e validação no servidor (OWASP CheatSheetSeries) | N/A por superfície inexistente: sem API (100% local) |
| ESP-06 Dados/BI | PASSA | frescor e qualidade de dados | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: fonte/data exibidas + workflow de frescor quando há dados |
| ESP-07 Mobile | N/A | touch/offline PWA (arsenal PWA/Web) | N/A por superfície inexistente: sem app mobile/PWA instalável |
| ESP-08 Desktop | N/A | empacotamento Electron | N/A por superfície inexistente: sem desktop |
| ESP-09 IoT/embarcado | N/A | firmware/HIL e simulador sem hardware | N/A por superfície inexistente: sem firmware/hardware |
| ESP-10 Cloud/DevOps/SRE | PASSA | CI/CD custo zero, actions pinadas por SHA | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: workflows + actions.lock |
| ESP-11 Segurança ofensiva | PASSA | adversarial/abuse cases (OWASP) | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: testes adversariais/fuzz no CI |
| ESP-12 Segurança defensiva/AppSec | PASSA | SAST/DAST/SCA/secret-scan (arsenal §4) | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: CodeQL/ZAP/gitleaks/trivy/socket no CI |
| ESP-13 Privacidade/LGPD | PASSA | minimização e base legal | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: dado local/sem coleta ou consentimento registrado |
| ESP-14 QA/testes | PASSA | PASSA | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: suíte + golden/combinatorial/metamórfico. resolução ESP-14 2026-12-21: 11 linhas GAP da MATRIZ-TESTES fechadas (8 teste novo no CI, 2 evidência existente citada, 1 N/A por superfície); matriz sem GAP. |
| ESP-15 Performance | PASSA | budget medido (ratchet) | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: performance-budget/elevacao no CI |
| ESP-16 Acessibilidade | PASSA | WCAG 2.1 AA, axe reprova critical/serious | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: axe nos 3 viewports = 0 graves |
| ESP-17 Código limpo/higiene | PASSA | A107 lint/format/type, sem monolito >800 | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: lint+typecheck no CI |
| ESP-18 Documentação/DX | PASSA | README executável e onboarding | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: README + docs/ |
| ESP-19 Release/supply chain | PASSA | SBOM, pinning, rollback | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: lockfiles + SBOM/dependency-review |
| ESP-20 Observabilidade/incidente | PASSA | runbook e uptime | decisão aplicada ao domínio (prontidão CBS/reforma tributária); evidência: INCIDENT-RESPONSE/uptime quando presente |
| ESP-21 Dados/ML/IA | N/A | eval/drift/prompt injection | N/A por superfície inexistente: sem ML/IA |

## Matriz de cobertura (contemplado × inserido agora)

| Item | Estado |
|---|---|
| Segurança A1–A106, 9 auditores, quíntupla | contemplado, mantido integral |
| Design/QA 3 viewports, estados, console zero, axe | inserido agora onde faltava (visual-qa) |
| A107 código limpo (lint/type/sem monolito) | inserido agora onde faltava |
| A108 matriz de cobertura + cadeia referência→decisão→evidência | inserido agora (este arquivo) |
| A109 testes antecipatórios (golden/combinatorial/metamórfico) | inserido agora |
| A110 especialistas ESP-01–21 | inserido agora (este arquivo) |

## Arsenal 17/12 — aplicação por tipo (29 referências, matriz A108)

| Referência pertinente | Decisão neste repo | Evidência |
|---|---|---|
| style-dictionary/terrazzo | tokens CSS como fonte única da identidade (contrato DTCG como referência, sem trocar build sem medição) | tokens --* no CSS consumidos pela UI |
| ubuwaits/beautiful-web-type | tipografia com prova visual | screenshot 1440/768/390 olhado, hierarquia tipográfica do domínio |
| mocasus/unprompted | arquétipo nomeado + anti-slop | metáfora do domínio registrada acima, folha de contato comparada entre irmãos |
| darkroomengineering/satus | estudar estrutura, nunca copiar identidade | identidade própria preservada |
| frankxai/awesome-motion-design-agent-skills | motion com QA e reduced-motion | skeleton com prefers-reduced-motion; animações desligadas no screenshot |

N/A por superfície inexistente nomeada: shader/3D pesado, Kubernetes (kyverno), RAG/memória de agente, mapa geoespacial, tela embarcada, SSO multi-serviço e canvas editável onde o repo não tem essa superfície (ver linha do tipo na matriz 17/12). Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) não é referência aprovada e não foi usada.

## Elevação aplicada em 2026-12-18 (ESP-01–21 + catálogo de boas práticas)

Aplicado e verificado nesta passada (sem parecer aguardando decisão):
CONTRIBUTING, CODE_OF_CONDUCT, SUPPORT, templates de issue/PR, CODEOWNERS,
ADR 0001, docs/PRODUTO, PRIVACY, SLO/ROLLBACK, release fechada por tag
SemVer com SBOM + atestação (actions por SHA), concurrency nos workflows,
ZAP fail_action, npm ci --ignore-scripts, skip link + foco visível +
movimento reduzido + CSP + lang + safe-area, teclado/lint/format
executáveis, lighthouserc CWV, editorconfig/gitattributes, robots/OG
quando há UI, dicionário de dados quando há dados. Via API: vulnerability
alerts, automated security fixes, private vulnerability reporting, secret
scanning + push protection, code scanning, branch protection
anti-force/delete, topics/homepage/descrição coerentes.
Cofre AES-GCM de respostas/empresa (ESP-13); topics do domínio corrigidos via API (ESP-18).
N/A só por superfície inexistente, registrado no relatório do grupo 3.

## Onda H1 2026-12-19: fechamento da auditoria (CI@HEAD)

- Causa 1 (job lint + testes + build): cobertura abaixo dos thresholds
  travados (linhas 90,59% de 100%, branches 92,80% de 93%, funções
  90,91% de 100%) porque `cifrarTexto`/`decifrarTexto`/`chaveDoAparelho`
  de `src/lib/cofre.mjs` nunca eram exercitados. Correção sem baixar
  threshold: testes reais com IndexedDB falso fiel ao contrato
  (primeira gravação gera a chave, chave existente é reutilizada,
  degradação A10 sem IndexedDB/WebCrypto, legado em claro e texto
  adulterado devolvem null, falhas de open/get/transação e de geração
  de chave degradam sem lançar). Resultado local: 58 testes, cobertura
  100% linhas, 94,87% branches, 100% funções.
- Causa 2 (job CodeQL): o SARIF do setup avançado (security-extended)
  era recusado porque o default setup do CodeQL também estava
  configurado no repositório ("configurations cannot be processed
  when the default setup is enabled"). Correção: default setup
  desativado via API (state not-configured, conferido por leitura),
  mantendo o setup avançado security-extended do CI, que é o mais
  rigoroso e o padrão dos demais repositórios. Nenhum gate enfraquecido.
- Causa 3 (alerta novo ao processar o SARIF avançado pela primeira
  vez): js/file-system-race em `scripts/format-check.mjs` (stat por
  caminho seguido de leitura por caminho). Correção no padrão já
  provado nos demais repositórios: listagem com Dirent, symlink não
  seguido, abertura única com O_NOFOLLOW e leitura pelo descritor
  conferido com fstatSync. Sem supressão.
- AUD-01..09: PASSA nesta seção, a última registrada; CI@HEAD deste
  commit acompanhado até success e alertas conferidos após o run.

## ESP-20: runbook e taxa de queima (2026-12-22)

Procedimento de incidente deste projeto em [`docs/RUNBOOK.md`](RUNBOOK.md): sintomas reais da stack, onde olhar logs, métricas e health, diagnóstico passo a passo, mitigação, rollback, alerta por taxa de queima do orçamento de erro do SLO de 99% (14,4x em 1 h/5 min e 6x em 6 h/30 min, com a tradução para a medição real do projeto), escalação e pós-incidente. Gate executável no CI em `tests/runbook-esp20.test.mjs` cobra as seções obrigatórias e os limiares numéricos.

## ESP-08 a ESP-14, passada de 2026-12-25 (baseline A175)

HEAD base conferido local e remoto antes da aplicacao: `a6119287a02c6e46f71f4b1527f16e2042920baa`.
Veredito por disciplina, com referencia, decisao e evidencia. N/A so por
superficie inexistente nomeada, nunca por improbabilidade.

- **ESP-08 Abertura externa validada: N/A.** Sem aplicativo desktop e sem
  Electron neste repositorio, nao ha `shell.openExternal` nem abertura de
  destino externo pelo sistema operacional para validar. Referencia da
  pratica: documentacao de seguranca do Electron.
- **ESP-09 Divulgacao de vulnerabilidade IoT: N/A.** sem firmware, sem aparelho IoT e sem rede de casa: pagina estatica.
- **ESP-10 Comando de incidente: PASSA.** Secao de comando de incidente
  com comandante, operacoes e comunicacao nomeados e documento vivo do
  estado acrescentada a `docs/INCIDENT-RESPONSE.md`, especifica do cenario deste projeto.
  Referencia: Google SRE Workbook.
- **ESP-11 Injecao no cabecalho Host: N/A.** sem servidor proprio, sem hospedagem virtual, sem link absoluto gerado, sem cache compartilhado e sem redefinicao de senha.
  Referencia: OWASP WSTG-INPV-17.
- **ESP-12 Configuracao segura por padrao: PASSA.** Linha de base por
  ajuste conferida contra o codigo nesta data, na tabela abaixo.
  Referencia: NIST SSDF PW.9.
- **ESP-13 Direitos do titular sem custo: PASSA.** Secao de direitos do
  artigo 18 da LGPD com canal nomeado, sem custo e registro acrescentada
  a `PRIVACY.md`, especifica do dado deste projeto.
- **ESP-14 Tabela de decisao: PASSA.** Teste executavel novo em
  `tests/tabela-decisao-esp14.test.mjs` exercendo as colunas viaveis da regra central: faixa da nota de prontidao e nota da area por status dos itens (`faixaDaNota` e `notaArea`).
  Cobertura medida pelas colunas da tabela declarada no proprio teste,
  sem coluna viavel de fora. Referencia: ISTQB, tecnica de tabela de
  decisao, secao 4.2.3.

### Linha de base de configuracao segura por padrao (ESP-12)

| Ajuste | Valor por padrao conferido | Motivo |
| --- | --- | --- |
| CSP da pagina (`index.html`) | `default-src 'self'; script-src 'self'; connect-src 'none'; object-src 'none'; form-action 'none'` | diagnostico nao chama rede |
| Estado local | respostas guardadas no navegador com caminho de apagar e exportar na interface | dado da empresa fica no aparelho |
| Regra marcada a verificar | item fiscal pendente aparece como a verificar, nunca como certo | incerteza declarada por padrao |

## ESP-15 a ESP-21 em 2026-12-27

Revisao das sete praticas no diagnostico de prontidao para a CBS e o
IBS. Nao ha imagem de conteudo nas abas, portanto srcset fica sem objeto
(ESP-15 N/A). Cada aba, diagnostico, plano, simulador, calendario e
fontes, passou a atualizar o titulo da pagina ao ser aberta (ESP-16). A
varredura de capturas vazias nao encontrou bloco sem justificativa,
inclusive nos scripts de console e de qualidade visual (ESP-17). Nasceu
o .env.example com navegadores de verificacao e raiz do kit externo
(ESP-18). A revisao de dependencias do pull request foi lida no workflow
e reprova severidade alta (ESP-19). O SLO define chamado humano quando
a nota de prontidao sai inflada (ESP-20). A pontuacao e soma ponderada
declarada, sem aprendizado de maquina (ESP-21 N/A).
