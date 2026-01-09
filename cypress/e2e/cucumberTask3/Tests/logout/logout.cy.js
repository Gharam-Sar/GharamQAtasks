import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given("The user is logged in to the sauce website", () => {
  cy.visit("https://www.saucedemo.com/");
  cy.get("#user-name").clear().type("standard_user");
  cy.get("#password").clear().type("secret_sauce");
  cy.get("#login-button").click();
  cy.url().should("eq", "https://www.saucedemo.com/inventory.html");
});

When("The user clicks on the side menu button", () => {
  cy.get("#react-burger-menu-btn").click();
});

When("The user clicks on logout button", () => {
  cy.findByDataTest("logout-sidebar-link").click();
});

Then("The user will be redirected to the login page", () => {
  cy.url().should("eq", "https://www.saucedemo.com/");
});
