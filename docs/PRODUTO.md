# Produto — CBS Pronto — Diagnóstico de prontidão CBS/IBS

Diagnóstico de prontidão CBS/IBS para 01/01/2027: checklist por área, nota 0–100, plano de ação com prazos e responsáveis, calendário da transição e simulador do impacto no preço. Tudo local, em pt-BR.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## Árvore de oportunidade e solução (OST)

Método de Teresa Torres (Product Talk), registrado em 2026-12-21 na
passada ESP-01. A North Star já declarada neste documento é a tarefa
principal concluir sem erro e sem vazamento; aqui ela se mede, como
definição registrada e sem telemetria, por diagnósticos completos até
o plano de ação em sessões de teste e pela suíte verde no CI. As
respostas ficam no navegador de quem responde e não são coletadas.

Resultado mensurável buscado: a empresa descobre em dezembro, e não em
janeiro de 2027, se está pronta para a CBS, com nota de prontidão,
plano ordenado por prazo e responsável sugerido por item.

Oportunidades do cliente, derivadas da dor documentada no README:

1. Quase metade das empresas obrigadas erra o destaque da CBS na nota,
   e quem erra descobre com nota rejeitada, crédito perdido ou preço
   errado.
2. A regra muda perto do prazo: regulamento alterado em dezembro de
   2026 e notas técnicas novas em produção deixam o checklist de ontem
   desatualizado.
3. Saber que falta algo não basta: sem prazo, responsável e ordem, a
   lista de pendências não vira plano executável antes de 01/01/2027.

Soluções comparadas para a oportunidade principal (a primeira):

| Solução | Como atacaria | Decisão e motivo |
|---|---|---|
| Diagnóstico local com checklist por área, nota ponderada e plano por prazo (adotada) | 23 itens em 5 áreas com fonte e data, nota de 0 a 100 com pesos declarados e exportação para levar ao contador | Adotada: responde pronta ou não em minutos, sem enviar resposta a servidor, e cada regra carrega fonte e status |
| Calculadora de alíquota isolada | Mostrar quanto de CBS incide sobre um preço | Descartada como solução única: preço é só uma área; ERP, cadastro e governança continuariam invisíveis |
| Consultoria tributária completa como primeiro passo | Contratar especialista para auditar a empresa | Descartada como porta de entrada: custa e demora para quem ainda nem sabe onde está; o diagnóstico prepara essa conversa e declara não substituí-la |

Teste de suposição antes da próxima evolução: a suposição mais arriscada
é que a nota de prontidão motiva ação, em vez de virar número para
arquivar. Antes de adicionar área ou item novo, observar gestores
completando o diagnóstico e registrando o primeiro item que atacariam.
Limiar declarado como hipótese, antes do teste: pelo menos 7 de 10
participantes saem com um item do plano escolhido, com prazo e
responsável nomeados por eles. Abaixo disso, reforça-se o plano de ação
antes de ampliar o checklist.

## Classificação de Kano das funcionalidades

Método de Kano e outros (1984), baseline A158. Origem: hipótese
registrada com evidência do README e do aplicativo real, sem amostra de
empresas; coeficientes só com amostra futura. Regra de decisão:
obrigatória incompleta reprova o lançamento; indiferente e reversa não
entram sem justificativa registrada. O aviso de que diagnóstico não é
consultoria tributária acompanha qualquer lançamento.

| Funcionalidade | Classe | Justificativa |
|---|---|---|
| Checklist por área com prazo, responsável sugerido e fonte da regra | Obrigatória | Sem fonte e prazo, o item vira opinião e não sustenta decisão |
| Marcar o que não foi possível verificar como a verificar, sem afirmar como certo | Obrigatória | Regra tributária afirmada sem prova pode custar nota rejeitada |
| Respostas só no navegador, sem envio a servidor | Obrigatória | Prontidão fiscal é dado sensível da empresa; vazar isso reprova o produto |
| Nota de 0 a 100 com pesos por área e renormalização do não se aplica | Desempenho | Quanto mais justa a nota, melhor a priorização entre áreas |
| Plano de ação ordenado por prazo, com vencidos sinalizados e exportação em texto | Desempenho | É a ponte entre diagnóstico e trabalho feito |
| Simulador de impacto no preço com reduções de regime e Imposto Seletivo opcional | Atrativa | Quem veio pelo checklist descobre o efeito no preço na mesma sessão |
| Calendário da transição 2027 a 2033 com fonte e status por marco | Atrativa | Organiza o horizonte além de janeiro, o que ninguém espera de um checklist |
| Apuração oficial e emissão de nota dentro do aplicativo | Reversa | Assumiria responsabilidade tributária que o produto declara não ter; fora |
| Cadastro com conta para salvar diagnósticos na nuvem | Indiferente | Não melhora a prontidão e cria risco com dado sensível; fora |
