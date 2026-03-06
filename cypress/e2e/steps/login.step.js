const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor')

Given("que estou na página de login", function () {
  cy.visit("https://www.saucedemo.com/");
});

When("preencho o usuário {string}", function (usuario) {
  cy.get("#user-name").clear().then(($campo) => {
    if (usuario) {
      cy.wrap($campo).type(usuario);
    }
  });
});

When("preencho a senha {string}", function (senha) {
  cy.get("#password").clear().then(($campo) => {
    if (senha) {
      cy.wrap($campo).type(senha);
    }
  });
});

When("deixo o campo de usuário vazio", function () {
  cy.get("#user-name").clear();
});

When("deixo o campo de senha vazio", function () {
  cy.get("#password").clear();
});

When("clico no botão de login", function () {
  cy.get("#login-button").click();
});

Then("devo ver a lista de produtos", function () {
  cy.url().should("include", "/inventory.html");
  cy.get(".inventory_list").should("be.visible");
});

Then("devo ver uma mensagem de erro {string}", function (mensagem) {
  cy.get('[data-test="error"]').should("be.visible").and("contain", mensagem);
});

