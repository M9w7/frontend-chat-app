// Import necessary functions and components from Cypress and Angular
import { mount } from 'cypress/angular';
import { ActionButtonComponent } from './action-button.component';

describe('ActionButtonComponent', () => {
  const buttonText = 'Test';

  // Define the CSS classes for different button sizes
  const sizes = {
    base: [
      'min-w-24', 'py-2.5', 'px-5', 'lg:py-3', 'lg:px-7', 'text-base', 'lg:text-base',
    ],
    large: [
      'min-w-32', 'py-5', 'px-8', 'lg:py-6', 'lg:px-10', 'text-base', 'lg:text-lg',
    ],
  };

  // Helper function to check if the element has all the specified classes
  const checkClasses = (element: any, classes: any) => {
    classes.forEach((cls: any) => {
      element.should('have.class', cls);
    });
  };

  // Helper function to get the computed style property of an element
  const getComputedStyleProperty = (element: JQuery<HTMLElement>, property: any) => {
    const propertyValue: any = window.getComputedStyle(element[0])[property]
    return propertyValue
  };

  // Test case to verify the rendering of the "cancel" button variant
  it('should render a cancel button correctly', () => {
    // Mount the ActionButtonComponent with the specified properties
    mount(ActionButtonComponent, {
      componentProperties: {
        ButtonText: buttonText,
        Variant: 'cancel',
        Size: 'base',
      },
    });

    // Check if the button has the correct classes and text content
    cy.get('button').should('have.class', 'border-color-3')
      .and('have.class', 'text-color-3')
      .and('have.class', 'bg-surface')
      .and(($el) => {
        expect($el.text().trim()).to.equal(buttonText);
      });

    // Check if the button has the correct size classes
    checkClasses(cy.get('button'), sizes.base);

    // Trigger the mouseover event and check the computed background and text colors
    cy.get('button').trigger('mouseover').should(($el) => {
      const bgColor = getComputedStyleProperty($el, 'background-color');
      const textColor = getComputedStyleProperty($el, 'color');
      expect(bgColor).to.equal('rgb(28, 32, 32)'); // Expected hover background color
      expect(textColor).to.equal('rgb(145, 134, 134)'); // Expected hover text color
    });
  });

  // Test case to verify the rendering of the "danger" button variant
  it('should render a danger button correctly', () => {
    // Mount the ActionButtonComponent with the specified properties
    mount(ActionButtonComponent, {
      componentProperties: {
        ButtonText: buttonText,
        Variant: 'danger',
        Size: 'base',
      },
    });

    // Check if the button has the correct classes and text content
    cy.get('button').should('have.class', 'border-error-3')
      .and('have.class', 'bg-error-3')
      .and('have.class', 'text-white')
      .and(($el) => {
        expect($el.text().trim()).to.equal(buttonText);
      });

    // Check if the button has the correct size classes
    checkClasses(cy.get('button'), sizes.base);

    // Trigger the mouseover event and check the computed background color
    cy.get('button').trigger('mouseover').should(($el) => {
      const bgColor = getComputedStyleProperty($el, 'background-color');
      expect(bgColor).to.equal('rgb(230, 57, 70)'); // Expected hover background color for danger button
    });
  });

  // Test case to verify the rendering of the "confirm" button variant
  it('should render a confirm button correctly', () => {
    // Mount the ActionButtonComponent with the specified properties
    mount(ActionButtonComponent, {
      componentProperties: {
        ButtonText: buttonText,
        Variant: 'confirm',
        Size: 'base',
      },
    });

    // Check if the button has the correct classes and text content
    cy.get('button').should('have.class', 'border-primary-3')
      .and('have.class', 'bg-primary-3')
      .and('have.class', 'text-white')
      .and(($el) => {
        expect($el.text().trim()).to.equal(buttonText);
      });

    // Check if the button has the correct size classes
    checkClasses(cy.get('button'), sizes.base);

    // Trigger the mouseover event and check the computed background color
    cy.get('button').trigger('mouseover').should(($el) => {
      const bgColor = getComputedStyleProperty($el, 'background-color');
      expect(bgColor).to.equal('rgb(8, 95, 255)'); // Expected hover background color for confirm button
    });
  });

  // Test case to verify the rendering of a large size button
  it('should render a large size button correctly', () => {
    // Mount the ActionButtonComponent with the specified properties
    mount(ActionButtonComponent, {
      componentProperties: {
        ButtonText: buttonText,
        Variant: 'confirm',
        Size: 'large',
      },
    });

    // Check if the button has the correct text content
    cy.get('button').should(($el) => {
      expect($el.text().trim()).to.equal(buttonText);
    });

    // Check if the button has the correct size classes
    checkClasses(cy.get('button'), sizes.large);
  });
});
