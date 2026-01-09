// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('findByDataqa', (dataQa) => {

cy.get(`[data-qa=${dataQa}]`)

})
Cypress.Commands.add('findByDataTest', (dataTest) => {

cy.get(`[data-test=${dataTest}]`)

})

Cypress.Commands.add('loginToSauceDemo', (email, password) => {
cy.visit("https://sauce-demo.myshopify.com/account/login");

cy.get("#customer_email").should("be.visible")
cy.get("#customer_password").should("be.visible")
cy.get(".action_bottom input").should("be.visible")
cy.get("#customer_email").type(email)
cy.get("#customer_password").type(password)
cy.get(".action_bottom input").dblclick({force: true})

})