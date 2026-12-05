/// <reference types="cypress" />
  describe('Car Shop E2E Test', () => {
  it('opens app, adds a new car and displays it in the list', () => {
    cy.visit('http://localhost:5173');

    cy.contains('Car Shop').should('be.visible');
    cy.contains('New Car').click();


    cy.get('input[name="brand"]').type('Bugatti');
    cy.get('input[name="model"]').type('Chiron');
    cy.get('input[name="color"]').type('Blue');
    cy.get('input[name="registration_number"]').type('876BBS04');
    cy.get('input[name="year"]').type('2026');
    cy.get('input[name="price"]').type('77788800');

    cy.contains('Save').click();
    cy.contains('Pagani').should('be.visible');
  });
});