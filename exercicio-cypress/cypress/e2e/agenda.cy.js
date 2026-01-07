describe('Agenda de Contatos', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Deve incluir um novo contato', () => {
    const nome = `Vitor ${Date.now()}`
    const email = `vitor${Date.now()}@teste.com`
    const telefone = '11999999999'

    cy.get('input[placeholder="Nome"]').type(nome)
    cy.get('input[placeholder="E-mail"]').type(email)
    cy.get('input[placeholder="Telefone"]').type(telefone)
    cy.contains('button', 'Salvar').click()

    cy.contains(nome).should('exist')
    cy.contains(email).should('exist')
  })

  it('Deve alterar um contato existente', () => {
    const nome = `Contato ${Date.now()}`
    const nomeEditado = `Contato Editado ${Date.now()}`

    cy.get('input[placeholder="Nome"]').type(nome)
    cy.get('input[placeholder="E-mail"]').type('alterar@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11888888888')
    cy.contains('button', 'Salvar').click()

    cy.contains(nome)
      .parent()
      .contains('Editar')
      .click()

    cy.get('input[placeholder="Nome"]').clear().type(nomeEditado)
    cy.contains('button', 'Salvar').click()

    cy.contains(nomeEditado).should('exist')
    cy.contains(nome).should('not.exist')
  })

  it('Deve remover um contato existente', () => {
    const nome = `Excluir ${Date.now()}`

    cy.get('input[placeholder="Nome"]').type(nome)
    cy.get('input[placeholder="E-mail"]').type('excluir@teste.com')
    cy.get('input[placeholder="Telefone"]').type('11777777777')
    cy.contains('button', 'Salvar').click()

    cy.contains(nome)
      .parent()
      .contains('Excluir')
      .click()

    cy.contains(nome).should('not.exist')
  })

})