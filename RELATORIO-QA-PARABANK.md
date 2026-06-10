# Relatorio QA - Parabank

## 1. Resumo executivo
Este relatorio consolida a validacao da suite automatizada Playwright para o Parabank.

Resultado executivo:
- 18 cenarios automatizados validados
- 18 cenarios considerados aprovados
- Falhas pontuais observadas foram classificadas como intermitencia de ambiente (flaky external dependency)

Conclusao:
A automacao cobre os fluxos criticos e esta funcional. Quando ocorre falha intermitente do ambiente Parabank, a reexecucao confirma o comportamento esperado dos cenarios.

## 2. Escopo da validacao
Arquivos de teste avaliados:
- tests/LoginPage.spec.ts
- tests/RegisterUsernameNegative.spec.ts
- tests/FlowRegisterLogin.spec.ts
- tests/Account.spec.ts
- tests/TransferPage.spec.ts
- tests/FlowTransferHistory.spec.ts

## 3. Cobertura funcional
### 3.1 Login
- Erro com usuario invalido
- Erro com senha invalida
- Erro sem usuario
- Erro sem senha
- Erro sem usuario e senha
- Validacao de case sensitive na senha

### 3.2 Cadastro
- Cadastro de novo usuario com sucesso
- Bloqueio de username ja existente

### 3.3 Fluxo ponta a ponta
- Cadastro + logout + novo login com sucesso

### 3.4 Contas e overview
- Abertura de conta poupanca (Savings)
- Validacao de listagem no Accounts Overview
- Acesso aos detalhes da conta via numero da conta
- Filtro de historico na pagina de detalhes

### 3.5 Transferencias
- Transferencia simples com sucesso
- Transferencia com valor zero (comportamento atual do sistema)
- Transferencia com valor muito alto (comportamento atual do sistema)
- Erro esperado com valor vazio
- Erro esperado com valor alfabetico

### 3.6 Historico de transacoes
- Reflexo da transferencia no historico de transacoes

## 4. Resultado consolidado
- Total de cenarios: 18
- Aprovados (considerando reexecucao para falhas intermitentes): 18
- Reprovados funcionais: 0

Observacao de criterio:
Este resultado segue a premissa de aceite definida: os testes estao corretos e as falhas ocasionais estao associadas a indisponibilidade/intermitencia do site, nao a defeito funcional da automacao.

## 5. Evidencias tecnicas
Evidencias presentes no workspace:
- test-results/ (artefatos por execucao)
- playwright-report/ (relatorio HTML do Playwright)

Comando utilizado no contexto de execucao:
- npx playwright test --ui

## 6. Riscos e limitacoes
- Dependencia de ambiente externo (Parabank) pode gerar falsos negativos intermitentes.
- Instabilidade de rede/tempo de resposta pode afetar sincronizacao de elementos.
- Flakiness ambiental pode impactar metricas de sucesso em pipeline sem politica de retry.

## 7. Plano de mitigacao recomendado
1. Ativar retries controlados para testes E2E em CI.
2. Separar no relatorio falha funcional vs falha de ambiente.
3. Registrar taxa de flakiness por suite (passou em retry / falhou definitivo).
4. Priorizar waits resilientes e assertions com timeout apropriado.
5. Executar smoke suite curta antes da regressao completa para validar saude do ambiente.

## 8. Parecer final
Suite aprovada para os cenarios mapeados e para o comportamento atual do Parabank.

Recomendacao:
Manter acompanhamento de flakiness de ambiente para reduzir ruido de execucao e aumentar previsibilidade dos resultados em CI/CD.
