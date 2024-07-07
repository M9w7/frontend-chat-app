// // cypress/component/profile-status.component.cy.ts

// import { mount } from 'cypress/angular';
// import { ProfileStatusComponent } from './profile-status.component';

// describe('ProfileStatusComponent', () => {
//   it('should render the input and label correctly', () => {
//     const status = 'Initial Status';

//     // Mount the ProfileStatusComponent
//     mount(ProfileStatusComponent, {
//       componentProperties: {
//         status: status,
//       },
//     });

//     // Check if the label is rendered with correct text
//     cy.get('label').contains('Your Status').should('be.visible');

//     // Check if the input is rendered with correct placeholder and value
//     cy.get('input[type="email"]')
//       .should('have.attr', 'placeholder', 'Set Your Status')
//       .should('have.value', status);
//   });

//   it('should update the input value and emit statusChange on input change', () => {
//     const newStatus = 'Updated Status';

//     // Mount the ProfileStatusComponent with initial status
//     mount(ProfileStatusComponent, {
//       componentProperties: {
//         status: '',
//         statusChange: cy.spy().as('statusChangeSpy') as any | undefined, // Explicitly define the type of statusChange
//       },
//     });

//     // Update the input value
//     cy.get('input[type="email"]')
//       .type(newStatus)
//       .should('have.value', newStatus);

//     // Check if the statusChange event is emitted with the correct value
//     cy.get('@statusChangeSpy').should('have.been.calledWith', newStatus);
//   });
// });


// cypress/component/profile-status.component.cy.ts

import { mount } from 'cypress/angular';
import { ProfileStatusComponent } from './profile-status.component';
import { EventEmitter } from '@angular/core';

describe('ProfileStatusComponent', () => {
  it('should render the input and label correctly', () => {
    const status = 'Initial Status';

    // Mount the ProfileStatusComponent
    mount(ProfileStatusComponent, {
      componentProperties: {
        status: status,
        statusChange: new EventEmitter<string>(),
      },
    });

    // Check if the label is rendered with correct text
    cy.get('label').contains('Your Status').should('be.visible');

    // Check if the input is rendered with correct placeholder and value
    cy.get('input[type="email"]')
      .should('have.attr', 'placeholder', 'Set Your Status')
      .should('have.value', status);
  });

  it('should update the input value and emit statusChange on input change', () => {
    const newStatus = 'UpdatedStatus';
    const statusChangeSpy = cy.spy().as('statusChangeSpy');

    // Mount the ProfileStatusComponent with initial status and mocked event emitter
    mount(ProfileStatusComponent, {
      componentProperties: {
        status: '',
        statusChange: {
          emit: statusChangeSpy,
        } as unknown as EventEmitter<string>,
      },
    });

    // Update the input value
    cy.get('input[type="email"]')
      .type(newStatus)
      .should('have.value', newStatus);

    // Check if the statusChange event is emitted with the correct value
    cy.get('@statusChangeSpy').should('have.been.calledWith', newStatus);
  });
});
