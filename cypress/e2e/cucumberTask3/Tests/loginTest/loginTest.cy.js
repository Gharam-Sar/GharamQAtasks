import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

Given("The user navigate to the login page", () => {
  cy.visit("https://www.saucedemo.com/");
});

Given("All needed fields are visible", () => {
  cy.get("#user-name").should("be.visible");
  cy.get("#password").should("be.visible");
  cy.get("#login-button").should("be.visible");
});

When("The user types {string} in username input field", (username) => {
  cy.get("#user-name").clear().type(username);
});

When("The user types {string} in password input field", (password) => {
  cy.get("#password").clear().type(password);
});

When("The user types invalid {string} in username input field", (username) => {
  cy.get("#user-name").clear().type(username);
});

When("The user types invalid {string} in password input field", (password) => {
  cy.get("#password").clear().type(password);
});

When("The user clicks on login button", () => {
  cy.get("#login-button").click();
});

Then("The user will be redirected to the inventory page", () => {
  cy.url().should("eq", "https://www.saucedemo.com/inventory.html");
});

Then("The user should stay in login page", () => {
  cy.url().should("eq", "https://www.saucedemo.com/");
});

Then("A validation message {string} should be shown", (message) => {
  cy.findByDataTest("error").should("be.visible").and("contain", message);
});
