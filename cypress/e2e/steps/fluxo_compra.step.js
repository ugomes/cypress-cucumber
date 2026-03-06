const {Given, When, Then} = require("@badeball/cypress-cucumber-preprocessor");

Given("que estou na página de produtos", function () {
  cy.visit("https://www.saucedemo.com/inventory.html");
});

When("adiciono o produto {string} ao carrinho", function (produto) {
  cy.contains(".inventory_item", produto)
    .find("button")
    .click();
});

When("clico no botão de carrinho", function () {
  cy.get(".shopping_cart_link").click();
});

Then("devo ver o produto {string} no carrinho", function (produto) {
  cy.contains(".cart_item", produto).should("be.visible");
});

Then("devo ver o contador do carrinho com {string}", function (quantidade) {
  cy.get(".shopping_cart_badge").should("be.visible").and("have.text", quantidade);
});

When("removo o produto {string} do carrinho", function (produto) {
  cy.contains(".cart_item", produto)
    .find("button")
    .contains("Remove")
    .click();
});

Then("não devo ver o produto {string} no carrinho", function (produto) {
  cy.contains(".cart_item", produto).should("not.exist");
});

Then("devo ver o contador do carrinho vazio", function () {
  cy.get(".shopping_cart_badge").should("not.exist");
});

When("inicio o checkout", function () {
  cy.get("[data-test='checkout']").click();
});

When("preencho os dados de checkout com nome {string} sobrenome {string} e CEP {string}", function (nome, sobrenome, cep) {
  cy.get("#first-name").clear().type(nome);
  cy.get("#last-name").clear().type(sobrenome);
  cy.get("#postal-code").clear().type(cep);
  cy.get("[data-test='continue']").click();
});

When("confirmo a compra", function () {
  cy.get("[data-test='finish']").click();
});

Then("devo ver a mensagem de confirmação {string}", function (mensagem) {
  cy.get("[data-test='complete-header']").should("be.visible").and("contain", mensagem);
});

When("abro o menu lateral", function () {
  cy.get("#react-burger-menu-btn").click();
});

When("clico em logout", function () {
  cy.get("#logout_sidebar_link").should("be.visible").click();
});

Then("devo ver a página de login", function () {
  cy.url().should("eq", "https://www.saucedemo.com/");
  cy.get("#login-button").should("be.visible");
});
