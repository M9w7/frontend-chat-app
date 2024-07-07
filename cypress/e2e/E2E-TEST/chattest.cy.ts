describe('Login and Update Helper Text Tests', () => {
    beforeEach(() => {
      // Warte 5 Sekunden, um sicherzustellen, dass die Seite vollständig geladen ist
      cy.wait(5000);
      // Besuche die Basis-URL deiner Anwendung
      cy.visit('http://localhost:4200');
    });
  
    it('Loginscreen and Update Helper Text', () => {
      // Verwende `cy.origin()`, um mit der Auth0-Seite zu interagieren
      cy.origin('https://dev-jrz1ocswyrel65m0.us.auth0.com', () => {
        // Auth0 Login-Prozess
        cy.get('input#username').type('examplemail1234@existiert.net'); // Auth0 Username-Feld
        cy.get('input#password').type('123qwerT!'); // Auth0 Passwort-Feld
        cy.get("button[name=action]").click(); // Auth0 Login-Button
      });
  
      // Überprüfe, ob du nach dem Login zur Startseite deiner Anwendung weitergeleitet wurdest
      cy.url().should('eq', 'http://localhost:4200/');
  
      cy.get('.p-6 > .min-w-24').click();

      cy.url().should('eq', 'http://localhost:4200/friends');

      cy.get(':nth-child(1) > .mb-4 > .ml-4 > .py-2').click();

      cy.get('.textInput').type('Hallo, Test');

      cy.get('.sendButton').click();
      
      cy.get('.w-12').click();

      cy.get('.my-4 > .w-full > .mt-4 > .flow-root > ul > app-overview-chat > .chat-list-element > :nth-child(1) > .flex-col > .context-menu > .max-w-12').click();

      cy.get('#delete-modal > .w-full > .relative > .flex > .sticky > [data-modal-hide="popup-modal"] > .font-normal').click();

    });
  
    // Weitere Tests hier
  });