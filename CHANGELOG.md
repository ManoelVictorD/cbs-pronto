# Changelog — cbs-pronto

Todas as mudanças relevantes deste projeto, em ordem reversa.

## [1.0.0] — 2026-12-11

### Adicionado
- Diagnóstico de prontidão CBS/IBS: 23 itens em 5 áreas, com prazo, responsável sugerido e fonte da regra.
- Nota de prontidão 0–100 com pesos (fiscal 30, ERP 25, cadastro 20, financeiro 15, governança 10) e faixas Pronta / Quase lá / Atenção / Crítica.
- Plano de ação ordenado por prazo, com vencidos sinalizados e exportação em .txt.
- Simulador do impacto no preço (base líquida, CBS efetiva 11,2% a confirmar, reduções de regime, Imposto Seletivo).
- Calendário da transição 2026–2033 com 13 marcos, cada um com fonte e status.
- Aba de fontes e regras (15 fontes, com status confirmado / a confirmar / a verificar).
- 37 testes (`node:test`, sem dependências), incluindo fuzz com sementes.
- CI completo: Gitleaks + trava A51, TruffleHog, auditoria, Trivy, Semgrep, CodeQL `security-extended`, ZAP DAST, Socket.dev, Scorecard, `actions.lock`, dependency review, console-check via CDP com interação.
- SECURITY.md, THREAT-MODEL.md, teste adversário e plano de resposta a incidente.
- Verificado ao vivo em 11/12/2026: CI verde (10 jobs), Pages HTTP 200, console do navegador silencioso (0 mensagens, com interação).
