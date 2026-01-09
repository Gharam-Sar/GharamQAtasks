/// <reference types="cypress"/>
describe('Selectors', () => {
    it('test case 1', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.get(".navbar-brand") 
    });
    it('test case 2', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.contains("a","Home").parent()
    });
    it('test case 3', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.contains("a","Sign up").parent()
    });
    it('test case 4', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.contains("h1","Sign up") //option 1
        cy.get(".text-xs-center").first() //option 2

    });
    it('test case 5', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.contains("a","Have an account?")
    });
    it('test case 6', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.get("[placeholder=Username]")
    });
    it('test case 7', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.get("[placeholder=Email]")
    });
    it('test case 8', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.get("[placeholder=Password]")
    });
    it('test case 9', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.contains("button","Sign up")
    });
    it('test case 10', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.get(".logo-font")
    });
    it('test case 11', () => {
        cy.visit("https://demo.productionready.io/#/register")
        cy.get(".attribution")
    });
});