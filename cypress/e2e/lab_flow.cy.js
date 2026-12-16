
describe('Lab Task 14 - Cypress Testing', () => {

  it('Verifies the website using fixture data', () => {

    cy.fixture('user.json').then((user) => {

      cy.visit('https://example.cypress.io');

      cy.get('h1')
        .should('be.visible')
        .and('contain', user.heading);

      cy.contains('type').click();

      cy.url().should('include', '/commands/actions');

      cy.get('.action-email')
        .type(user.email)
        .should('have.value', user.email);

      cy.get('.action-clear')
        .clear()
        .should('have.value', '');

    });

  });

});
