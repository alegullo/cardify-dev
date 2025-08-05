// ***********************************************************
// This example support/component.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

import '../../src/index.css'

import { mount } from 'cypress/react'

Cypress.Commands.add('mount', mount)


Cypress.Commands.add('alertErrorHaveText', (expectedText) => {
    cy.contains('.alert-error', expectedText).should('be.visible')
})

Cypress.Commands.add('fillCardForm', (card) => {
    cy.get('[data-cy="card-number"]').type(card.number)
    cy.get('[data-cy="holder-name"]').type(card.holderName)
    cy.get('[data-cy="expiration-date"]').type(card.expirationDate)
    cy.get('[data-cy="cvv"]').type(card.cvv)
    cy.get(`[data-cy="bank-${card.bank}"]`).click()
})

Cypress.Commands.add('submitCardForm', () => {
    cy.get('[data-cy="submit"]').click()
})


// Example use:
// cy.mount(<MyComponent />)