# Testes E2E com Cypress + Cucumber (Sauce Demo)

Projeto de automação de testes E2E usando **Cypress** com **BDD (Gherkin)** via `@badeball/cypress-cucumber-preprocessor`.

Os cenários cobrem:
- Login com sucesso
- Login inválido (com exemplos)
- Fluxo de compra (adicionar/remover item, checkout e logout)

---

## 1) Tecnologias usadas

- Node.js
- Cypress `^15.11.0`
- `@badeball/cypress-cucumber-preprocessor` `^24.0.1`
- `@bahmutov/cypress-esbuild-preprocessor` `^2.2.8`

---

## 2) Pré-requisitos

Para reproduzir o projeto do zero, você precisa de:

1. **Node.js 18+** (recomendado LTS)
2. **npm** (já vem com Node)
3. Internet para baixar dependências e acessar o site de testes (`https://www.saucedemo.com`)

Verifique instalação:

```bash
node -v
npm -v
```

---

## 3) Estrutura do projeto

```text
cypress.config.js
package.json
cypress/
  e2e/
    features/
      fluxo_compra.feature
      login.feature
    steps/
      fluxo_compra.step.js
      login.step.js
  fixtures/
    example.json
  screenshots/
  support/
    commands.js
    e2e.js
```

---

## 4) Como executar (passo a passo)

### 4.1 Clonar e entrar na pasta

```bash
git clone <URL_DO_REPOSITORIO>
cd test_cypress_cucumber
```

> Se você já está com a pasta local, pule essa etapa.

### 4.2 Instalar dependências

```bash
npm install
```

Na primeira execução do Cypress, o binário pode ser baixado automaticamente.

### 4.3 Abrir o Cypress (modo interativo)

```bash
npx cypress open
```

No painel do Cypress:
1. Escolha **E2E Testing**
2. Escolha navegador
3. Clique na feature desejada em `cypress/e2e/features`

### 4.4 Executar em modo headless (CI/local)

Executar todas as features:

```bash
npx cypress run
```

Executar somente login:

```bash
npx cypress run --spec "cypress/e2e/features/login.feature"
```

Executar somente fluxo de compra:

```bash
npx cypress run --spec "cypress/e2e/features/fluxo_compra.feature"
```

Executar com navegador específico (exemplo Chrome):

```bash
npx cypress run --browser chrome
```

---

## 5) Cenários implementados

### Login (`login.feature`)
- Login com sucesso (`standard_user` / `secret_sauce`)
- Login inválido com `Scenario Outline` cobrindo:
  - senha incorreta
  - usuário bloqueado
  - usuário vazio
  - senha vazia
  - ambos vazios

### Fluxo de compra (`fluxo_compra.feature`)
- Adicionar e remover produto do carrinho
- Finalizar checkout com sucesso
- Logout com sucesso

---

## 6) Dados e ambiente de teste

- URL alvo: `https://www.saucedemo.com/`
- Usuário válido usado nos testes: `standard_user`
- Senha válida usada nos testes: `secret_sauce`

> Observação: como o projeto usa um site público de demonstração, indisponibilidade externa pode causar falhas não relacionadas ao código de teste.

---

## 7) Evidências de falha

- Screenshots de falha são salvas automaticamente em:

```text
cypress/screenshots/
```

---

## 8) Configuração relevante

Arquivo `cypress.config.js`:
- `specPattern`: `cypress/e2e/features/**/*.feature`
- `stepDefinitions`: `cypress/e2e/steps/**/*.js`
- Preprocessador Cucumber + esbuild configurado em `setupNodeEvents`

Arquivo `package.json`:
- As dependências de teste estão em `devDependencies`
- O script padrão `npm test` não está configurado para Cypress

Por isso, use os comandos com `npx cypress ...` mostrados neste README.

---

## 9) Como criar novos cenários

1. Crie uma nova feature em:

```text
cypress/e2e/features/nome_da_feature.feature
```

2. Adicione os steps correspondentes em:

```text
cypress/e2e/steps/nome_da_feature.step.js
```

3. Reaproveite os steps existentes quando fizer sentido.

4. Execute:

```bash
npx cypress run --spec "cypress/e2e/features/nome_da_feature.feature"
```

---

## 10) Troubleshooting rápido

### Erro: `cypress` não reconhecido
Use sempre via `npx`:

```bash
npx cypress run
```

### Erro de binário do Cypress

```bash
npx cypress install
npx cypress verify
```

### Teste falha no login sem alterar código
Valide se o site `https://www.saucedemo.com/` está online e acessível na sua rede.

---

## 11) Pronto para reproduzir

Com os passos acima, qualquer pessoa consegue:
1. instalar as dependências,
2. executar os testes localmente,
3. rodar um cenário específico,
4. identificar evidências de falha.
