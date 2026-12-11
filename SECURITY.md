# Política de Segurança — cbs-pronto

## Como reportar uma vulnerabilidade

**Não abra uma issue pública** para relatar uma falha de segurança.

Reporte em privado pelo [reporte privado de vulnerabilidades do GitHub](https://github.com/ManoelVictorD/cbs-pronto/security/advisories/new) ou pelo contato em [`.well-known/security.txt`](https://manoelvictord.github.io/cbs-pronto/.well-known/security.txt).

Prazo de resposta: até 3 dias úteis para o primeiro retorno; correção de falha crítica em até 24 horas após a confirmação (ver `docs/INCIDENT-RESPONSE.md`).

## O que este projeto faz com dados

- **Nenhum dado sai da máquina do usuário.** As respostas do checklist e o nome da empresa ficam no `localStorage` do navegador. Não há back-end, conta, analytics, cookies de rastreamento nem requisição externa (nenhum CDN, nenhuma fonte externa).
- **Nenhum dado pessoal é coletado pelo projeto.** O nome da empresa é opcional e fica só no navegador de quem digitou.
- **Nenhum segredo existe neste repositório.** Não há chaves, tokens nem credenciais — o CI verifica isso com Gitleaks (histórico completo) e TruffleHog com verificação de validade.

## Superfície e controles

- Site estático no GitHub Pages, zero dependências npm.
- CSP restritiva via `<meta>` (sem `frame-ancestors`, que só vale por header — a proteção de framing é o frame-buster em JS).
- CI: Gitleaks + trava A51, TruffleHog, auditoria de dependências, Trivy, Semgrep + CodeQL (`security-extended`) com SARIF, ZAP DAST semanal, Socket.dev, OSSF Scorecard, `actions.lock` verificado, dependency review.
- Branch `main` protegida por status checks (sem exigência de PR).
- Dependabot alerts + security updates, secret scanning + push protection e reporte privado de vulnerabilidades habilitados.

Ver o modelo de ameaças completo em `THREAT-MODEL.md`.
