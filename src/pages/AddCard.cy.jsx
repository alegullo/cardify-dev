import React from 'react'
import AddCard from './AddCard'

describe('<AddCard />', () => {

  const myCard = {
    number: '4242424242424242',
    holderName: 'Alexandre Gullo',
    expirationDate: '12/30',
    cvv: '123',
    bank: 'nubank'
  }

  beforeEach(() => {
    cy.viewport(1440, 1600)
    cy.mount(<AddCard />)
  })

  it('Exibe erros quando os campos estão vazios', () => {

    cy.contains('button', 'Adicionar Cartão').click()

    const alerts =[
      'Número do cartão é obrigatório',
      'Nome do titular é obrigatório',
      'Data de expiração é obrigatória',
      'CVV é obrigatório',
      'Selecione um banco'
    ]

    alerts.forEach(alert => {
      cy.alertErrorHaveText(alert)
    })
  })

  it('Deve cadastrar um cartão de crédito', () => {

    cy.fillCardForm(myCard)
  
    cy.intercept('POST', 'http://wallet.cardfify.dev/api/cards', (req)=> {
      req.reply({
        statusCode: 201,
        body: myCard
      })
    }).as('addCard')
      
    cy.submitCardForm()

    cy.wait('@addCard')

    cy.get('.notice-success').should('be.visible').and('have.text', 'Cartão cadastrado com sucesso!')
  })

  it('Valida nome do titular com menos de 2 caracteres', () => {

    cy.fillCardForm({...myCard, holderName: 'A'})
      
    cy.submitCardForm()
      
    cy.submitCardForm()

    cy.alertErrorHaveText('Nome deve ter pelo menos 2 caracteres')

  })
  
  it('Valida data de expiração inválida', () => {

    cy.fillCardForm({...myCard, expirationDate: '13/30'})
      
    cy.submitCardForm()

    cy.alertErrorHaveText('Data de expiração inválida ou vencida')

  })

  it('Valida CVV inválido', () => {

    cy.fillCardForm({...myCard, cvv: '1'})
      
    cy.submitCardForm()

    cy.alertErrorHaveText('CVV deve ter 3 ou 4 dígitos')

  })
})