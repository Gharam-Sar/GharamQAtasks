/// <reference types="cypress"/>
describe('Selectors', () => {
     it.only('Validate that a user can add a product to the shopping cart from the product details page', () => {
       
         cy.visit("https://automationexercise.com/products")
         cy.get(".features_items").children().eq(2).should("exist")

         cy.get(".product-image-wrapper .choose").eq(0).should("be.visible")
         cy.get(".product-image-wrapper .choose").eq(0).click()
         cy.get(".btn-default").eq(0).should("be.visible")
         cy.get(".btn-default").eq(0).click()
         cy.get(".modal-title").should("be.visible")
         cy.get("button").contains("Continue Shopping").click()
         cy.get("a").contains("Cart").click({force:true})
         cy.get("tbody").children().eq(0).should("exist")
         
        });
});