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

O CBS Pronto responde se a empresa está pronta para a CBS cobrada a
partir de 01/01/2027: 23 itens em cinco áreas, nota de prontidão de 0 a
100 com pesos, plano de ação com prazos e responsáveis, calendário da
transição e simulador de impacto no preço. As respostas e o nome da
empresa ficam no `localStorage` do navegador, sem servidor nem conta.
Incidente é regra fiscal, prazo ou peso errado empurrando a empresa para
uma nota falsa de prontidão. Papéis nomeados seguem o Google SRE
Workbook.

Declara-se o incidente quando a soma dos pesos das áreas deixar de ser
100, quando item marcado como não se aplica entrar na conta, quando a
nota mudar sem mudança de resposta, quando prazo do calendário divergir
da fonte citada ao lado da regra, ou quando a página publicada divergir
do repositório. Relato entra pelo reporte privado de vulnerabilidades do
GitHub ou pelo contato em `.well-known/security.txt`, com primeiro
retorno em até três dias úteis e correção crítica em até 24 horas após
a confirmação.

Quem comanda é Manoel Victor Duarte: decide corrigir a regra, reverter a
publicação no Pages ou tirar o diagnóstico do ar, e declara o fim.
Operações fica com o mantenedor apoiado pela Pôti, reproduzindo a nota
errada com um conjunto fixo de respostas, corrigindo peso, prazo ou
fonte na origem e conferindo o simulador de preço com o mesmo caso.
Comunicação é do mantenedor, publicando nota de correção que diga qual
área e qual prazo estavam errados e pedindo que diagnósticos feitos na
janela afetada sejam refeitos, sem pedir que ninguém apague as respostas
guardadas no próprio navegador.

A volta ao estado bom prova-se com o conjunto fixo de respostas gerando
a nota esperada área por área, pesos somando 100, calendário conferido
contra as fontes citadas e página lida ao vivo como visitante. Enquanto
isso não fecha, o diagnóstico não é apresentado como confiável.

Documento vivo do estado: nota única com item, área e regra afetados,
nota errada e nota certa do caso fixo, horários, HEAD suspeito e
corrigido, decisão do comandante e a leitura ao vivo de conferência,
atualizada a cada mudança até o encerramento.
