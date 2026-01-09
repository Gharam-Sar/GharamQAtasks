/// <reference types="cypress"/>
describe('Selectors', () => {
     it.only('Validate that the correct results appear when using search bar using valid and invalid product names', () => {
       
         cy.visit("https://automationexercise.com/products")

         cy.get("#search_product").should("be.visible")
         cy.get("#submit_search").should("be.visible")

        //wrong value
         cy.get("#search_product").type("red top")
         cy.get("#submit_search").click()
         cy.get(".features_items").children().eq(2).should("not.exist");

         cy.visit("https://automationexercise.com/products")

        //correct value
         cy.get("#search_product").type("blue top")
         cy.get("#submit_search").click()
         cy.get(".features_items").children().eq(2).should("exist");
         cy.get("p").contains("Blue Top").should("exist");
 

        });
});