describe("portfolio site", () => {
  it("loads the home page and main navigation", () => {
    cy.visit("/");
    cy.contains("Caio Martin").should("be.visible");
    cy.get('a[href="portfolio.html"]').first().should("exist");
    cy.get('a[href="contato.html"]').first().should("exist");
  });

  it("loads the portfolio page", () => {
    cy.visit("/portfolio.html");
    cy.get("#portfolio-title").should("be.visible").and("contain", "Trabalho que sai");
    cy.get("[data-project-carousel]").should("exist");
    cy.get("[data-project-posts]").should("exist");
  });

  it("loads the WinGet Toolkit case study", () => {
    cy.visit("/portfolio.html");
    cy.get('[data-project-posts] a[href="projeto-winget-toolkit.html"]').should("exist").click();
    cy.get("#case-title").should("contain", "WinGet Toolkit");
    cy.get('a[href="https://winget.caiomartin.dev/"]').should("have.attr", "rel", "noopener");
    // as figuras usam loading="lazy": rola ate cada uma e espera carregar
    cy.get(".case-figure img").each(($img) => {
      cy.wrap($img).scrollIntoView().should(($el) => {
        expect($el[0].naturalWidth, $el.attr("src")).to.be.greaterThan(0);
      });
    });
  });

  it("loads the contact page", () => {
    cy.visit("/contato.html");
    cy.contains("Vamos conversar").should("be.visible");
    cy.get("[data-contact-form]").should("exist");
  });
});
