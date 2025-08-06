/// <reference types="cypress" />

Cypress.on('uncaught:exception', () => false);

describe('Validação da data termos de segurança UOL', () => {
  it('Deve acessar os Termos e exibir a data no log', () => {

    // Abrir site do termo da UOL
    cy.visit('https://sobreuol.noticias.uol.com.br/normas-de-seguranca-e-privacidade', { timeout: 90000 });

    // Procurar o parágrafo atualização em que terá a data
    cy.contains('p', 'Atualização:').invoke('text').then((texto) => {
        const padraoData = /\d{1,2} de \w+ de \d{4}/;
        const data = texto.match(padraoData);
        if (data) {
          cy.log(`Data da ultima atualização: ${data}`);
        }
      });
          // Tira print para validar
          cy.get(':nth-child(147)').screenshot('data').should('be.visible')

  });
});
