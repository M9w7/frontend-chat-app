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

    // Finde das spezifische Element und klicke darauf
    cy.get('.w-full > :nth-child(1) > app-avatar > .relative > .font-medium').click();

    // Beispiel für eine Assertion nach dem Klick auf das Element
    cy.url().should('eq', 'http://localhost:4200/profile');

    // Aktualisiere den Namen in der Profilansicht
    cy.get(':nth-child(1) > .relative > .name').clear().type('Hallo, Test');
    cy.get(':nth-child(2) > .relative > .name').clear().type('Hallo@Test.com');

    // Finde das Textfeld mit der ID '#helper-text' und ändere den Text
    cy.get('#helper-text').clear().type('Hallo, Test');

    // Finde den Button, der die Änderungen speichert und klicke darauf
    cy.get(':nth-child(2) > .inline-flex').click();  

    cy.wait(5000);

    // Setze die Änderungen auf der Profilseite zurück
    cy.get(':nth-child(1) > .relative > .name').clear().type('Korbinian Kuhn');  // Ersetze 'Ursprünglicher Name' durch den tatsächlichen ursprünglichen Namen
    cy.get(':nth-child(2) > .relative > .name').clear().type('Exampleemail@thisemailexists.com');  // Ersetze 'ursprung@test.com' durch die tatsächliche ursprüngliche E-Mail

    // Finde das Textfeld mit der ID '#helper-text' und setze den Text zurück
    cy.get('#helper-text').clear().type('Happy Programming');  // Ersetze 'Ursprünglicher Hilfetext' durch den tatsächlichen ursprünglichen Hilfetext

    // Finde den Button, der die Änderungen speichert und klicke darauf
    // cy.get('[ng-reflect--button-text="Save Changes"] > .font-normal').click();
    cy.get(':nth-child(2) > .inline-flex').click();  

  });


});