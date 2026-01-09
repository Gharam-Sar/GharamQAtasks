/// <reference types="cypress"/>
describe('Selectors', () => {
     it.only('Validate that a logged-in user can add a review to a product', () => {
       
 
         cy.visit("https://automationexercise.com/login")
        //correct credentials
         cy.get("[data-qa=login-email]").type("TestNameG@gmail.com")
         cy.get("[data-qa=login-password]").type("123456789")
         cy.get("[data-qa=login-button]").click()
         cy.url().should("eq","https://automationexercise.com/")
         cy.get("a").contains("Products").click({force:true})
         cy.get(".features_items").children().eq(2).should("exist")
         cy.get(".product-image-wrapper .choose").eq(0).should("be.visible")
         cy.get(".product-image-wrapper .choose").eq(0).click()

         cy.get("#name").should("be.visible")
         cy.get("#email").should("be.visible")
         cy.get("#review").should("be.visible")
         cy.get("#button-review").should("be.visible")

         cy.get("#name").type("username")         
         cy.get("#email").type("TestNameG@gmail.com")         
         cy.get("#review").type("good")          
         cy.get("#button-review").click()
         cy.get("span").contains("Thank you for your review.").should("be.visible")
         
         
         

        });
});