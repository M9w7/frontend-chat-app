describe("Login and Update Helper Text Tests", () => {
	beforeEach(() => {
		// Warte 5 Sekunden, um sicherzustellen, dass die Seite vollständig geladen ist
		cy.wait(5000);
		// Besuche die Basis-URL deiner Anwendung
		cy.visit("http://localhost:4200");
	});

	it("Loginscreen and Update Helper Text", () => {
		// Verwende cy.origin(), um mit der Auth0-Seite zu interagieren
		cy.origin("https://dev-jrz1ocswyrel65m0.us.auth0.com/", () => {
			// Auth0 Login-Prozess
			cy.get("input#username").type("examplemail1234@existiert.net"); // Auth0 Username-Feld
			cy.get("input#password").type("123qwerT!"); // Auth0 Passwort-Feld
			cy.get("button[name=action]").click(); // Auth0 Login-Button
		});

		// Überprüfe, ob du nach dem Login zur Startseite deiner Anwendung weitergeleitet wurdest
		cy.url().should("eq", "http://localhost:4200/");

		cy.get(':nth-child(1) > button > app-overview-favorite > [id="-1"]').click();

		cy.url().should("eq", "http://localhost:4200/chat");

		cy.get(".textInput").type("Hallo, Test");

		cy.get(".sendButton").click();

		cy.get(".w-12").click();

		cy.get(":nth-child(1) > .chat-list-element > :nth-child(1) > .flex-col > .context-menu > .flex").click();

		cy.get('#delete-modal > .w-full > .relative > .flex > .sticky > [data-modal-hide="popup-modal"] > .font-normal').click();
	});
});
