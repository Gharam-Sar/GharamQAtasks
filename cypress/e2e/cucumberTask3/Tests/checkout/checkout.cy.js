import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given("The user is logged in to the sauce website", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.get("#user-name").clear().type("standard_user");
  cy.get("#password").clear().type("secret_sauce");
  cy.get("#login-button").click();
  cy.url().should("eq", "https://www.saucedemo.com/inventory.html");
});

When("The user clicks on the add to cart button for the first product", () => {
  cy.get("#add-to-cart-sauce-labs-backpack").click();
});

When("The user clicks on the cart button", () => {
  cy.findByDataTest("shopping-cart-link").click();
  cy.url().should("eq", "https://www.saucedemo.com/cart.html");
});

When("The user clicks on checkout button", () => {
  cy.findByDataTest("checkout").click();
  cy.url().should("eq", "https://www.saucedemo.com/checkout-step-one.html");
});

When("The user types first name in first name input field", () => {
  cy.get("#first-name").type("first");
});
When("The user types last name in last name input field", () => {
  cy.get("#last-name").type("last");
});
When("The user types postal code in postal code input field", () => {
  cy.get("#postal-code").type("postal");
});

When("The user clicks on continue button", () => {
  cy.get("#continue").click();
  cy.url().should("eq", "https://www.saucedemo.com/checkout-step-two.html");
});
When("The user clicks on finish button", () => {
  cy.get("#finish").click();
});

Then(
  "The user will be redirected to the checkout complete page and the message {string} should be shown",
  (message) => {
    cy.url().should("eq", "https://www.saucedemo.com/checkout-complete.html");
    cy.findByDataTest("complete-header")
      .should("be.visible")
      .and("contain", message);
  }
);
