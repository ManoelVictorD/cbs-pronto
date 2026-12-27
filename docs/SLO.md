# SLO e recuperação — CBS Pronto — Diagnóstico de prontidão CBS/IBS

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Quando chamar uma pessoa (2026-12-27)

Chama-se uma pessoa quando o diagnostico de prontidao nao abre ou a nota
de prontidao sai maior que a soma das respostas, existe correcao
imediata (republicar a casca anterior ou ajustar a pontuacao) e a
empresa pode adiar preparo obrigatorio para 2027 achando que ja esta
pronta. Indisponibilidade curta sem nota errada fica registrada na
issue do monitoramento.
