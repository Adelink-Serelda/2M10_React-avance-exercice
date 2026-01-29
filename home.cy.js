describe("Home", () => {
  it("devrait contenir des liens cliquables", () => {
    cy.visit("/");
    cy.contains("Users");
    cy.contains("Compteur");
    cy.contains("Rôles");
    cy.contains("Inscrivez-vous").click();
    cy.url().should("eq", Cypress.config().baseUrl + "/register");
  });
  it("devrait avoir un bouton déconnexion", () => {
    cy.visit("/login");
    cy.get("#login").type("Adeline");
    cy.get("#password").type("123456");
    cy.get("button[type=submit]").click();
    cy.url().should("eq", Cypress.config().baseUrl + "/");
    cy.contains("Déconnexion").click();
    cy.contains("Déconnexion").should("not.exist");
  });
});
