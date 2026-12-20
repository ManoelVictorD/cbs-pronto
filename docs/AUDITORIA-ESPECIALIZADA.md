# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/cbs-pronto/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA (faixa+cards papel creme), sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio, textura, tipografia e forma próprias
Regressão: tests/design-personalidade.* ou test_design_personalidade.py

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `89457ef` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 02) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (nota fiscal) na folha de contato 02; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 113 elementos interativos, foco de teclado em INPUT:, overflow 0px, erros de console 0; tablet: HTTP 200, 113 elementos interativos, foco de teclado em INPUT:, overflow 0px, erros de console 0; mobile: HTTP 200, 113 elementos interativos, foco de teclado em INPUT:, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Correção 2026-12-19 (AUD-05)

- HEAD base auditado: `e960d21adec2d7e499447de9b94460fd37566f95`.
- Erro: `elevacao-a11y.css` respondia 404 ao vivo nos 3 tamanhos, com erro de console. O arquivo estava na raiz do repo e o Pages publica `dist/`, gerado por `scripts/build.mjs`, que copia `public/` para a raiz do artefato.
- Correção: o arquivo foi movido para `public/elevacao-a11y.css`. O HTML continua referenciando `elevacao-a11y.css`, sem mudança de CSP.
- Evidência depois: build local gera `dist/elevacao-a11y.css` e, servindo `dist/` nos 3 tamanhos, o console fica com zero erros, sem requisição 404 e com overflow horizontal zero.
- Regressão nomeada pelo erro: `tests/regressao-elevacao-a11y-404-2026-12-19.test.mjs`.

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

## Auditoria especializada — confirmação CLS AUD-04 — 20/12/2026

AUD-04 NÃO PASSA → corrigido na mesma passada. Confirmação servindo
local sem interceptação (build `dist/` em 127.0.0.1, Playwright/
Chromium headless, 3 repetições por viewport): desktop 1440×900 CLS
0,532 e mobile 390×844 CLS 0,023, deslocando painel ativo, cartão da
empresa e abas. Causa raiz: o checklist (`#areas`, 0 → 6.244 px no
desktop), calendário, fontes e opções do simulador só eram montados
pelo módulo JS deferido após a primeira pintura, e o skeleton
"Carregando…" era removido na inicialização, empurrando o conteúdo
visível nos dois sentidos. Correção na causa: estado inicial
pré-renderizado no `index.html` (23 itens do diagnóstico, placar,
contagem, calendário, fontes e opções), skeleton inicial removido,
JS substituindo com `replaceChildren()`/`textContent = ""` sem
duplicar, faixa inicial e largura da contagem reservadas em CSS (a
CSP `style-src 'self'` bloqueia `style` inline). Regressão nomeada
em `tests/estados-ui.test.mjs` ("CLS AUD-04: diagnóstico
pré-renderizado no HTML"). Re-verificação local sem interceptação
sobre o `dist/` reconstruído: CLS 0,000 desktop e 0,000 mobile nas
3 repetições, console zero, suíte 58/58, lint e format-check
verdes, build validado. AUD-04 acessibilidade/performance PASSA após correção, evidência: CLS desktop 0,532 para 0,000 e mobile 0,023 para 0,000 (re-verificação local sem interceptação, 3 repetições por viewport, 20/12/2026, console zero), regressão em `tests/estados-ui.test.mjs` ("CLS AUD-04: diagnóstico pré-renderizado no HTML"); demais
auditores sem alteração nesta frente (disciplinas A98–A106
mantidas). A URL do canário A49 nunca foi acessada.
