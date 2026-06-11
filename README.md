# juliana-chacon-atlas-qa

Bem-vindo(a) ao repositório do meu desafio técnico para a vaga de Quality Engineer na Atlas. 

Este projeto compreende o diagnóstico de qualidade, análise de regras de negócio e a automação de fluxos críticos da plataforma ParaBank.

---

### ⚠️ Status do Ambiente e Impacto nos Testes (10/06/2026)
Informo aos avaliadores que, em 10/06/2026, o ParaBank realizou uma atualização significativa em sua plataforma para o "ParaBank 2.0". 

Devido a essas mudanças estruturais recentes no ambiente de demonstração, **a suíte de testes automatizados sofreu impactos de seletividade**, exigindo ajustes nos mapeamentos. Por conta disso, priorizei a atualização integral dos **Testes Manuais com evidências atualizadas** que refletem o novo cenário do sistema. 

Para mais detalhes sobre as mudanças realizadas pela equipe de desenvolvimento do ParaBank, consulte o [registro oficial de notícias da plataforma](https://parabank.parasoft.com/parabank/news.htm#6).

## 📄 Documentação e Relatórios Técnicos

Aqui estão os documentos detalhando meu diagnóstico, o planejamento dos testes manuais e a análise técnica:

- [📊 Relatório Técnico de Qualidade (Markdown)](RELATORIO-QA-PARABANK.md)
- [📋 Documento de Casos de Teste Manuais (PDF)](Documentos%20de%20casos%20de%20teste%20manuais%20-%20parabank.pdf)
- [📑 Relatório Consolidado Final (PDF)](Relatorio_ParaBank_Juliana_Chacon.pdf)


## 📋 Diagnóstico e Planejamento de Testes

Para garantir a confiabilidade do sistema e uma entrega com foco na qualidade do produto, adotei uma estratégia híbrida dividida em duas frentes:

### 1. Testes Manuais e Exploratórios
A abordagem manual teve como foco principal identificar pontos de falha na lógica de negócio, segurança e usabilidade (UX), indo além do "caminho feliz".
* **Técnicas Utilizadas:** Testes baseados em sessão, análise de valor limite e testes de estresse em campos de formulário.
* **Cobertura Manual:**
  * **Validação de Formulários:** Comportamento do sistema ao inserir dados inválidos, caracteres especiais ou deixar campos obrigatórios nulos no cadastro e login.
  * **Regras de Negócio de Transações:** Tentativas de transferência com valor zero, valores negativos e transferências com saldo insuficiente.
  * **Análise de Interface e UX:** Mapeamento de jornadas confusas, falta de feedback visual ao usuário e responsividade.
  * **Inspeção de Rede (DevTools):** Acompanhamento das requisições e respostas da API durante o uso da interface gráfica para mapear inconsistências entre Front-end e Back-end.

### 2. Testes Automatizados (End-to-End)
A automação foi projetada para garantir que as funcionalidades vitais da aplicação continuem operando perfeitamente a cada nova versão. O projeto utiliza **Playwright com TypeScript** e o padrão **Page Object Model (POM)** para garantir a manutenibilidade e o reaproveitamento de código.
* **Cenários Automatizados:**
  * `[Autenticação]` - Cadastro de um novo usuário com validação de sucesso.
  * `[Autenticação]` - Login com credenciais válidas e redirecionamento para o dashboard.
  * `[Gestão Financeira]` - Abertura de novas contas (Checking e Savings) e validação do saldo inicial.
  * `[Transações]` - Fluxo completo de transferência de fundos entre contas internas e validação da atualização dos saldos nas contas de origem e destino.
* **Práticas Adotadas:** Geração de massa de dados dinâmica, esperas explícitas inteligentes (waiters) nativas do Playwright e asserções rigorosas nos elementos de UI.

---

## 🔍 Mapeamento de Regras de Negócio Críticas

* **Abertura de Conta:** O sistema exige uma conta de origem com saldo para cobrir o depósito inicial.
* **Transferência de Fundos:** A operação deve realizar o débito na conta de origem e crédito na de destino instantaneamente.
* **Segurança:** Bloqueios de acesso e validação de sessão são estritamente necessários para a integridade dos dados financeiros do usuário logado.

---

## 💡 Olhar Crítico: Melhorias de Produto

Como QA, minha missão não é apenas focar na criação de scripts, mas contribuir ativamente para a evolução e segurança do produto. Identifiquei os seguintes pontos de atenção na plataforma:

* **Falha de Integridade (Criticidade Alta):** O sistema permite transferências mesmo sem saldo, o que viola o princípio básico de integridade financeira. Recomendo a implementação urgente de uma validação rigorosa de saldo via backend antes da efetivação da transação.
* **UX/UI (Criticidade Média):** A navegação lateral atual é pouco intuitiva e visualmente datada. Proponho a modernização para um menu responsivo, alinhado às boas práticas e padrões de sistemas bancários atuais.
* **Feedbacks de Erro (Criticidade Baixa/Média):** As mensagens de erro no login e formulários são genéricas. A melhoria ideal seria indicar o campo específico com falha ou o motivo exato (ex: distinguir "Senha incorreta" de "Usuário não encontrado"), melhorando a experiência do usuário.

---

## 🛠️ Tecnologias e Arquitetura

* **Framework de Testes:** Playwright (TypeScript)
* **Padrão de Projeto:** Page Object Model (isolamento de locators, ações e validações)
* **Gerenciador de Pacotes:** NPM
* **Versionamento:** Git (utilizando Commits Semânticos para histórico limpo)

---

## 🚀 Como Executar Localmente

Siga os passos abaixo para rodar o projeto em sua máquina:

1. **Clone este repositório:**
   ```bash
   git clone [https://github.com/SEU-USUARIO/juliana-chacon-atlas-qa.git](https://github.com/SEU-USUARIO/juliana-chacon-atlas-qa.git)
