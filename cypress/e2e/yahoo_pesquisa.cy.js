/// <reference types="cypress" />

describe('Validação da busca "Pacto Soluções" no Yahoo', () => {
    it('Validar a busca por pacto no yahoo e buscar link para confirmar', () => {
      // Acessar o Yahoo
      cy.visit('https://search.yahoo.com');
  
      // Digitar 'Pacto Soluções' na barra de busca do yahoo
      cy.get('#yschsp').should('be.visible').type('Pacto Soluções{enter}');

      // Verifica se exibiu o texto buscado
      cy.get('#results').should('contain.text', 'Pacto Soluções').screenshot('BuscaPactoSolucoes');
  
      // Verificar os links 
      cy.get('a').then(($links) => {
        const encontrado = [...$links].some(link =>
          link.href.includes('sistemapacto.com.br')
        );
  
        // Validar se está aparecendo o site pacto soluções
        if (!encontrado) {
          throw new Error('Não encontramos o site oficial pacto');
        } else {
          cy.log('Site oficial pacto encontrado');
        }
      });
    });
  });
  