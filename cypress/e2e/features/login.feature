Feature: Login no Sauce Demo

    Background:
        Given que estou na página de login

    Scenario: Login com sucesso
        When preencho o usuário "standard_user"
        And preencho a senha "secret_sauce"
        And clico no botão de login
        Then devo ver a lista de produtos

    Scenario Outline: Login inválido exibe mensagem correta
        When preencho o usuário "<usuario>"
        And preencho a senha "<senha>"
        And clico no botão de login
        Then devo ver uma mensagem de erro "<mensagem>"

        Examples:
            | usuario         | senha          | mensagem                                                                        |
            | standard_user   | wrong_password | Epic sadface: Username and password do not match any user in this service      |
            | locked_out_user | secret_sauce   | Epic sadface: Sorry, this user has been locked out.                            |
            |                 | secret_sauce   | Epic sadface: Username is required                                              |
            | standard_user   |                | Epic sadface: Password is required                                              |
            |                 |                | Epic sadface: Username is required                                              |

    
    