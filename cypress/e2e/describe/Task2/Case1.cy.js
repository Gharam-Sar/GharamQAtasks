/// <reference types="cypress"/>
describe('Selectors', () => {
     it.only('Validate that a new user can successfully register and Create New Account', () => {
       
         cy.visit("https://automationexercise.com/login")
         cy.get("[data-qa=signup-name]").should("be.visible")
         cy.get("[data-qa=signup-email]").should("be.visible")
         cy.get("[data-qa=signup-button]").should("be.visible")

         cy.get("[data-qa=signup-name]").type("TestName")
         cy.get("[data-qa=signup-email]").type("TestNameGGGGG@gmail.com")
         cy.get("[data-qa=signup-button]").click()


         cy.get("#uniform-id_gender2").should("be.visible")
         cy.get("[data-qa=password]").should("be.visible")
         cy.get("[data-qa=days]").should("be.visible")
         cy.get("[data-qa=months]").should("be.visible")
         cy.get("[data-qa=years]").should("be.visible")
         cy.get("[data-qa=first_name]").should("be.visible")
         cy.get("[data-qa=last_name]").should("be.visible")
         cy.get("[data-qa=address]").should("be.visible")
         cy.get("[data-qa=country]").should("be.visible")
         cy.get("[data-qa=state]").should("be.visible")
         cy.get("[data-qa=city]").should("be.visible")
         cy.get("[data-qa=zipcode]").should("be.visible")
         cy.get("[data-qa=mobile_number]").should("be.visible")
         cy.get("[data-qa=create-account]").should("be.visible")

         cy.get("#id_gender2").check()
         cy.get("[data-qa=password]").type("123456789")
         cy.get("[data-qa=days]").select("22")
         cy.get("[data-qa=months]").select("5")
         cy.get("[data-qa=years]").select("2000")
         cy.get("[data-qa=first_name]").type("first")
         cy.get("[data-qa=last_name]").type("last")
         cy.get("[data-qa=address]").type("address")
         cy.get("[data-qa=country]").select("India")
         cy.get("[data-qa=state]").type("state")
         cy.get("[data-qa=city]").type("city")
         cy.get("[data-qa=zipcode]").type("200")
         cy.get("[data-qa=mobile_number]").type("123456789")
         cy.get("[data-qa=create-account]").click()
   
         cy.url().should("eq","https://automationexercise.com/account_created")
        });
});