# CBS Pronto — Diagnóstico de prontidão CBS/IBS

> A CBS passa a ser cobrada em **01/01/2027** e 48,8% das empresas obrigadas erram o destaque na nota. Este app responde a uma pergunta simples: **minha empresa está pronta?**

Diagnóstico gratuito de prontidão para a reforma tributária do consumo: checklist por área (fiscal, ERP, cadastro, financeiro, governança), nota de prontidão de 0 a 100 com pesos, plano de ação com prazos e responsáveis, calendário da transição 2027–2033, simulador do impacto no preço — cada regra com a fonte e a data citadas.

**Ao vivo:** https://manoelvictord.github.io/cbs-pronto/

## Captura de tela

![Captura de tela da interface do projeto](tests/visual-regression/baseline-desktop.png)

## O problema

- Em 01/01/2027 a CBS passa a ser cobrada de verdade e o PIS e a Cofins são extintos (Lei Complementar 214/2025). 2026 foi só o ano de teste (CBS 0,9% / IBS 0,1%, sem recolhimento).
- Dados públicos da Receita Federal (divulgados em 03/12/2026): **48,8% dos cerca de 1,5 milhão de fornecedores obrigados a destacar a CBS não fazem o destaque corretamente**. Só 38,4% acertaram em todas as notas.
- O regulamento mudou em **02/12/2026** (Decreto 13.194/2026, DOU extra, alterando o Decreto 12.955/2026) — e novas notas técnicas entraram em produção em 14/12/2026.
- A alíquota de referência da CBS (11,3%, calculada pelo TCU em 28/10/2026) ainda depende do Senado Federal, com prazo até 15/12/2026.

Quem emite nota sem os campos novos, com cClassTrib errado ou sem crédito de estoque levantado chega a janeiro com nota rejeitada, crédito perdido ou preço errado. O diagnóstico existe para que isso seja descoberto em dezembro — não em janeiro.

## O que o app faz

1. **Diagnóstico** — 23 itens em 5 áreas, cada um com prazo, responsável sugerido e fonte da regra. Status por item: feito, em andamento, não iniciado ou não se aplica.
2. **Nota de prontidão (0–100)** — média ponderada: fiscal 30%, ERP 25%, cadastro 20%, financeiro 15%, governança 10%. "Não se aplica" sai do cálculo (os pesos são renormalizados). Faixas: Pronta (80+), Quase lá (60–79), Atenção (40–59), Crítica (0–39).
3. **Plano de ação** — só o que falta fazer, ordenado pelo prazo (primeiro o que vence antes), com sinalização de vencidos, e exportação em .txt para levar ao contador.
4. **Simulador de preço** — quanto o preço precisa mudar para manter a mesma base líquida quando o PIS/Cofins sair e a CBS entrar, com redução de regime (bares/restaurantes −40%, saúde/educação −60%, cesta básica zero) e Imposto Seletivo opcional. A CBS efetiva padrão é 11,2% (referência 11,3% do TCU menos 0,1 p.p. — **a confirmar** pelo Senado).
5. **Calendário 2027** — os marcos da transição, do que já aconteceu (02/12/2026) ao fim da transição (2033), cada um com fonte e status (confirmado / a confirmar / a verificar).
6. **Fontes e regras** — cada norma citada com descrição e status. O que não foi possível verificar está marcado "a verificar" e não é afirmado como certo.

## Privacidade

Tudo acontece no seu navegador: as respostas ficam no `localStorage` e **nenhum dado é enviado a servidor algum**. O app não tem back-end, analytics, cookies de rastreamento nem requisição externa (nenhum CDN, nenhuma fonte externa). Veja `THREAT-MODEL.md`.

## Como usar

Abra https://manoelvictord.github.io/cbs-pronto/ e responda ao checklist. Para rodar localmente:

```bash
npm test        # 37 testes (node:test, sem dependências)
npm run build   # gera dist/ (o que o GitHub Pages publica)
npm start       # serve dist/ em http://127.0.0.1:4173/ (rode o build antes; sem dist/ ele não sobe)
node scripts/console-check.mjs   # console do navegador totalmente silencioso (A39)
```

Requisitos: Node.js ≥ 24.24.0.

## Fontes (verificadas em 11/12/2026)

| Regra | Fonte | Status |
|---|---|---|
| CBS/IBS/IS criados; transição até 2033 | EC 132/2023; LC 214/2025 (16/01/2025) | Confirmado |
| CBS cobrada a partir de 01/01/2027; PIS/Cofins extintos | LC 214/2025, arts. 346–347 e 542 | Confirmado |
| Alíquota de referência 11,3%; Senado fixa até 15/12/2026 | TCU, 28/10/2026 | A confirmar |
| Regulamento da CBS alterado em 02/12/2026 | Decreto 13.194/2026 (DOU extra 02/12/2026) | Confirmado |
| NTs em produção em 14/12/2026 | Ato Técnico Conjunto RFB/SUFIS/CGIBS nº 13, de 30/11/2026 | Confirmado |
| Grupo IBS/CBS, CST e cClassTrib na nota | Nota Técnica 2025.002-RTC | Confirmado |
| Novo DANFE (Total IBS/CBS/IS, CRT, cClassTrib) | Nota Técnica 2026.010 v1.00 (01/10/2026) | Confirmado |
| 48,8% erram o destaque; só 38,4% acertam sempre | Receita Federal, dados públicos (03/12/2026) | Confirmado |
| Simples Nacional adaptado à CBS/IBS | Resolução CGSN 196/2026 (DOU 24/11/2026) | Confirmado |
| Imposto Seletivo a partir de 02/02/2027 | MP 1.399/2026 | Confirmado |
| 2ª versão do regulamento pendente; ADI 8.053 sem decisão | CNT / JusConsulta, 03/12/2026 | A verificar |

Detalhe de cada fonte em `src/data.js` (15 fontes) e na aba "Fontes e regras" do app.

## O que este app não é

Não é consultoria tributária e não substitui o seu contador. As alíquotas de 2027 dependem de atos que ainda podem sair. Use o diagnóstico para organizar o trabalho e leve o plano ao contador antes de decidir preço ou apuração.

## Segurança

- Zero dependências npm (nada para auditar, nada para envenenar — ver baseline A36).
- CI com Gitleaks (histórico completo + trava A51), TruffleHog com verificação de validade, auditoria de dependências, Trivy, Semgrep + CodeQL (`security-extended`) com SARIF, ZAP DAST semanal contra o site ao vivo, Socket.dev, OSSF Scorecard e `actions.lock` verificado.
- CSP restritiva via `<meta>` (sem `frame-ancestors` — diretiva que só vale por header; a proteção de framing é o frame-buster em JS), console do navegador totalmente silencioso (verificado de verdade, com interação, em Chromium headless).
- Detalhes em `SECURITY.md` e `THREAT-MODEL.md`; resposta a incidente em `docs/INCIDENT-RESPONSE.md`.
- **Canary token (A49):** tripwire de detecção — https://canarytokens.com/tags/s3nvo9zdhzm2z24wvb68n2glb/contact.php — se alguém acessar essa URL, um alerta vai para o e-mail de monitoramento do mantenedor.

## Desenvolvimento

```
.
├── index.html            # shell do app (CSP, frame-buster, abas)
├── styles.css            # design system (bordô #7F1D1D + cinza-quente #F5F1EB + dourado #A16207)
├── favicon.svg
├── frame-buster.js       # compensação de framing no Pages (A7)
├── src/
│   ├── data.js           # base de conhecimento: itens, fontes, marcos, simulador
│   ├── app.js            # interface (navegador)
│   └── lib/              # lógica pura (partilhada com os testes)
│       ├── score.mjs     # nota de prontidão
│       ├── simulator.mjs # simulador de preço
│       ├── plan.mjs      # plano de ação
│       └── validate.mjs  # validação de entradas (A9/A10)
├── tests/                # node:test — 37 testes, incluindo fuzz com sementes
└── scripts/              # build, servidor local, console-check (CDP)
```

Arquitetura e decisões em `docs/architecture.md`. Teste adversário em `docs/TESTE-ADVERSARIO.md`.

## Roadmap

- [ ] Atualizar a alíquota da CBS quando o Senado fixar a referência (hoje: a confirmar).
- [ ] Incorporar a 2ª versão do regulamento do IBS/CBS quando publicada (hoje: a verificar).
- [ ] Decisão da ADI 8.053 e eventuais adiamentos — sem mudar a regra vigente sem norma.
- [ ] Modo "contador": vários diagnósticos no mesmo navegador, com comparação entre empresas.
- [ ] Exportação do plano em PDF direto (hoje: .txt + impressão).

## Licença

MIT — ver `LICENSE`.


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).
