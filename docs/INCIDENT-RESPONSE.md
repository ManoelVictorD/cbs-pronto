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
