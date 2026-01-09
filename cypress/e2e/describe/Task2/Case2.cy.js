/// <reference types="cypress"/>
describe('Selectors', () => {
     it.only('Validate that an existing user can log in using valid credentials only', () => {
       
         cy.visit("https://automationexercise.com/login")

         cy.get("[data-qa=login-email]").should("be.visible")
         cy.get("[data-qa=login-password]").should("be.visible")
         cy.get("[data-qa=login-button]").should("be.visible")
        //wrong credentials
         cy.get("[data-qa=login-email]").type("TestNameG@gmail.com")
         cy.get("[data-qa=login-password]").type("12345678")
         cy.get("[data-qa=login-button]").click()
         cy.get("p").contains("Your email or password is incorrect!");
         
         cy.visit("https://automationexercise.com/login")
        //correct credentials
         cy.get("[data-qa=login-email]").type("TestNameG@gmail.com")
         cy.get("[data-qa=login-password]").type("123456789")
         cy.get("[data-qa=login-button]").click()
         cy.url().should("eq","https://automationexercise.com/")
        });
});