# Runbook de operação: CBS Pronto

Superfície: aplicativo web estático publicado no GitHub Pages, com nota de prontidão em `src/lib/score.mjs`, plano de ação em `src/lib/plan.mjs`, simulador em `src/lib/simulator.mjs`, cofre local em `src/lib/cofre.mjs` e build próprio em `scripts/build.mjs`. Testes com o runner nativo do Node sobre arquivos `.mjs`.

Este runbook é o procedimento de incidente deste projeto (ESP-20,
observabilidade e incidente). O objetivo de disponibilidade e o
orçamento de erro estão em `docs/SLO.md`; a resposta a incidente de
segurança, quando existir, está em `docs/INCIDENT-RESPONSE.md`.

## Sintomas e primeiros sinais

- Site publicado fora do ar, tela branca ou build publicado diferente do código do repositório.
- Nota de prontidão de 0 a 100 errada para as respostas dadas, plano de ação com prazo ou responsável trocado, ou simulador divergindo da conta manual.
- Respostas salvas somem ao recarregar ou o cofre local não abre.
- Calendário da transição 2027 a 2033 com data errada; erro no console na abertura.

## Onde olhar: logs, métricas e health

- Actions: `uptime.yml` (horário), `pages.yml`, `ci.yml` e `elevacao.yml`.
- Regra: `src/lib/score.mjs`, `src/lib/plan.mjs` e `src/lib/simulator.mjs` com os testes em `tests/` rodados por `node --test tests/*.test.mjs`.
- Console do navegador na página publicada e comparação do build com `node scripts/build.mjs` local.
- Local: `npm test`, `npm run test:coverage` e `node scripts/console-check.mjs`.
- Alerta nunca fecha por silêncio: só fecha com a recuperação
  verificada ao vivo, do mesmo jeito que um usuário veria.

## Diagnóstico passo a passo

1. Reproduza a nota com as mesmas respostas e confira peso a peso contra o esperado antes de mexer no código.
2. Separe defeito de regra, de dado do calendário e de estado salvo: perfil limpo elimina o terceiro.
3. Se o build publicado diverge, compare o artefato do `pages.yml` com o build local do mesmo HEAD.
4. Se o cofre falha, reproduza com dado legado sem apagar o dado de quem relatou.
5. Registre HEAD publicado, horário, respostas usadas na reprodução e nota exibida.

## Mitigação

- Publicação quebrada: rollback para a última versão boa e investigação com o site de pé.
- Nota ou prazo errado no ar: corrija, republica e registre no CHANGELOG o que estava errado e desde quando, porque decisão pode ter sido tomada com o número errado.
- Dado do calendário mudou: atualize com fonte e data; nunca ajuste a nota para compensar dado velho.
- Contenha antes de corrigir a causa: serviço de pé com a última
  versão boa vale mais que diagnóstico rápido com o serviço fora.

## Rollback

O procedimento completo está em `docs/ROLLBACK.md`. Resumo de
incidente: identifique a última versão boa pelo histórico de
publicações e Releases, volte para ela sem apagar dado local de
usuário, confirme ao vivo como espectador e só então investigue a
versão quebrada fora do ar. Rollback não é correção: a causa volta
como item rastreado com teste de regressão antes de republicar.

## Alerta por taxa de queima do orçamento de erro

SLO vigente em `docs/SLO.md`: 99% em janela móvel de 30 dias, ou
seja, orçamento de erro de 1% das verificações. A taxa de queima é
a taxa de erro observada dividida por 1%: queima de 1x consome o
orçamento exatamente no ritmo do mês; acima disso, o orçamento
acaba antes do fim da janela.

SLI medido: verificações horárias do workflow `.github/workflows/uptime.yml` sobre https://manoelvictord.github.io/cbs-pronto/.

| Severidade | Queima | Janela longa | Janela curta | Orçamento consumido | Ação |
|---|---|---|---|---|---|
| Página imediata | 14,4x | 1 h | 5 min | 2% em 1 h | acordar o dono e mitigar agora |
| Página | 6x | 6 h | 30 min | 5% em 6 h | mitigar no mesmo turno |
| Ticket | 3x | 24 h | 2 h | 10% em 24 h | corrigir com prazo no dia seguinte |
| Ticket | 1x | 3 dias | 6 h | 10% em 3 dias | planejar a correção na semana |

A janela curta confirma que a queima continua agora e evita alerta
por um pico já resolvido: as duas janelas precisam estar acima do
limiar ao mesmo tempo. Com SLO de 99%, queima de 14,4x significa
taxa de erro de 14,4% sustentada; 6x significa 6%; 3x significa 3%.

Tradução para a medição real deste projeto: com probe horário são cerca de 720 verificações no mês e o orçamento de 1% tolera cerca de 7 falhas. Nota de prontidão errada não espera taxa de queima: quem decide pela nota pode errar a preparação para a CBS.

Orçamento estourado no mês congela publicação de funcionalidade
nova até a confiabilidade voltar: só entra correção de incidente,
segurança e dado errado, registrada no CHANGELOG.

## Escalação

- Dono do projeto: Manoel Victor Duarte. Incidente de página
  imediata, veredito ou dado errado no ar e suspeita de segurança
  sobem para ele na hora, com sintoma, horário da primeira falha,
  HEAD publicado e o que já foi tentado.
- Quem detectar abre issue no repositório com esses quatro dados e
  mantém a issue como registro único do incidente até o fechamento.
- Suspeita de segurança segue também `SECURITY.md` e, quando
  existir, `docs/INCIDENT-RESPONSE.md`, sem esperar o fim do
  diagnóstico de disponibilidade.

## Pós-incidente

Sem culpa e na mesma passada do fechamento: causa, impacto com
horário de início e fim, orçamento de erro consumido, correção
aplicada, teste de regressão que reprova o defeito antigo e trava
nova no checklist ou no CI quando o defeito puder voltar. O resumo
vai para a issue do incidente e para o CHANGELOG quando o usuário
foi afetado. Se o runbook não cobriu o caso, ele é atualizado no
mesmo commit da correção.
