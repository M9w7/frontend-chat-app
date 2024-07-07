/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }
Cypress.Commands.add('login', (username, password) => {
    // Gehe zur Hauptseite, von dort wirst du zur Login-Seite weitergeleitet
    cy.visit('/');
    
    // Warte darauf, dass das Login-Formular erscheint
    cy.get('input[name=username]').type(username); // Passe die Selektoren an dein Login-Formular an
    cy.get('input[name=password]').type(password); // Passe die Selektoren an dein Login-Formular an
    
    // Klicke auf den Login-Button
    cy.get('button[type=submit]').click(); // Passe den Selektor für den Submit-Button an
    
    // Überprüfe, dass du eingeloggt bist, indem du ein Element überprüfst, das nur nach dem Login sichtbar ist
    cy.get('.your-dashboard-element').should('be.visible'); // Passe dies an deine Anwendung an
  });