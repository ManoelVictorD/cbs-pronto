# Resposta a incidente — cbs-pronto (A26)

## Quem age

Mantenedor: Manoel Victor Duarte (autor do repositório). Não há equipe nem dado de terceiros envolvido — o plano é proporcional a um site estático sem back-end.

## Contenção (ordem de execução)

1. **Conteúdo fiscal errado** (alíquota, prazo ou regra desatualizada): corrigir `src/data.js`, rodar a suíte de testes e publicar a correção. Enquanto a correção não sai, a aba "Fontes e regras" já marca o item como "a verificar" — o app nunca afirma como certo o que está pendente.
2. **Falha de segurança no site** (XSS, framing, dependência comprometida): remover o vetor (o app não tem dependências — o vetor, se existir, está no próprio código), rodar o teste adversário de novo e publicar.
3. **Segredo vazado no repositório:** tratar como comprometido — revogar/rotacionar primeiro, depois limpar o histórico. Não há segredo neste repo por desenho (Gitleaks + TruffleHog + push protection).
4. **Site fora do ar:** o workflow de uptime abre issue automática; verificar o status do GitHub Pages e o último run do workflow Deploy Pages.

## Prazos

- Falha crítica (dado fiscal errado com impacto, XSS executável): correção em até 24 horas após a confirmação.
- Falha alta: até 3 dias úteis.
- Demais: próximo ciclo, com registro no CHANGELOG.

## Comunicação

- Não há usuários com conta nem dados a notificar — o site não coleta nada. A comunicação é pública: correção no CHANGELOG + commit com o motivo.
- Quem reportou em privado recebe a confirmação da correção antes da divulgação pública (ver `SECURITY.md`).

## Registro

Todo incidente vira entrada no CHANGELOG e, se mudar um controle, atualização do `THREAT-MODEL.md` na mesma passada (baseline viva). Post-mortem curto: o que aconteceu, o que falhou, o que mudou para não acontecer de novo.

## Comando de incidente (ESP-10, 2026-12-25)

Referencia: Google SRE Workbook, gestao de incidente com papeis nomeados.
Cenario deste projeto: regra fiscal ou prazo errado no diagnostico de prontidao, site adulterado ou dependencia comprometida.

- **Comandante do incidente:** Manoel Victor Duarte, mantenedor. Decide
  conter, reverter ou despublicar, e declara o fim do incidente. Se ele
  estiver indisponivel, ninguem publica correcao em nome do projeto: o
  estado seguro e conter e aguardar, nunca improvisar publicacao.
- **Operacoes:** quem executa a contencao e a correcao, hoje o proprio
  mantenedor com apoio da Poti. Registra cada acao com horario e HEAD.
- **Comunicacao:** quem avisa quem reportou e, se houver dado de terceiro
  envolvido, prepara a comunicacao devida. Hoje o mantenedor, pelo canal
  do `SECURITY.md`, sem prometer prazo que nao possa cumprir.
- **Documento vivo do estado:** uma unica nota do incidente com sintoma,
  alcance, decisoes, horarios e HEAD afetado e corrigido, atualizada a
  cada mudanca de estado ate o encerramento. Sem documento vivo, o
  incidente nao esta sob comando.
