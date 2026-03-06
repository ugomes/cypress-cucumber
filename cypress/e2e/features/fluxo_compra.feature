Feature: Fluxo completo de compra no Sauce Demo

    Background:
        Given que estou na página de login
        When preencho o usuário "standard_user"
        And preencho a senha "secret_sauce"
        And clico no botão de login
        Then devo ver a lista de produtos

    Scenario: Adicionar e remover produto do carrinho
        When adiciono o produto "Sauce Labs Backpack" ao carrinho
        Then devo ver o contador do carrinho com "1"
        When clico no botão de carrinho
        Then devo ver o produto "Sauce Labs Backpack" no carrinho
        When removo o produto "Sauce Labs Backpack" do carrinho
        Then não devo ver o produto "Sauce Labs Backpack" no carrinho
        And devo ver o contador do carrinho vazio

    Scenario: Finalizar checkout com sucesso
        When adiciono o produto "Sauce Labs Backpack" ao carrinho
        And adiciono o produto "Sauce Labs Bike Light" ao carrinho
        Then devo ver o contador do carrinho com "2"
        When clico no botão de carrinho
        Then devo ver o produto "Sauce Labs Backpack" no carrinho
        And devo ver o produto "Sauce Labs Bike Light" no carrinho
        When inicio o checkout
        And preencho os dados de checkout com nome "QA" sobrenome "Tester" e CEP "12345-678"
        And confirmo a compra
        Then devo ver a mensagem de confirmação "Thank you for your order!"

    Scenario: Fazer logout com sucesso
        When abro o menu lateral
        And clico em logout
        Then devo ver a página de login

    
    

    