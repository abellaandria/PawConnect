describe('PawConnect', () => {
  it('creates, views, updates and deletes a visitor account', () => {
    const email = 'visitor-' + Date.now() + '@example.test';
    const password = 'Class-demo-pass-42';
    cy.visit('/');
    cy.contains('button', 'Sign up').click();
    cy.get('dialog input[name=name]').type('Demo Visitor');
    cy.get('dialog input[name=email]').type(email);
    cy.get('dialog input[name=password]').type(password, { log: false });
    cy.get('dialog').contains('button', 'Sign up').click();

    cy.contains('button', 'Users').click();
    cy.contains('li', 'Demo Visitor').should('be.visible');
    cy.contains('button', 'My profile').click();
    cy.get('input[name=email]').should('have.value', email);
    cy.get('input[name=name]').clear().type('Updated Visitor');
    cy.contains('button', 'Save profile').click();
    cy.contains('Profile updated.').should('be.visible');
    cy.contains('button', 'Users').click();
    cy.contains('li', 'Updated Visitor').should('be.visible');
    cy.contains('button', 'My profile').click();
    cy.get('input[name=name]').should('have.value', 'Updated Visitor');
    cy.contains('button', 'Delete account').click();
    cy.contains('button', 'Confirm deletion').click();
    cy.contains('nav button', 'Sign in').should('be.visible');
    cy.request({ method: 'POST', url: '/api/users/login', body: { email, password }, failOnStatusCode: false })
      .its('status').should('eq', 401);
  });

  it('creates, reads, updates and deletes a rescue listing', () => {
    const name = 'Test Pet ' + Date.now();
    cy.visit('/');
    cy.contains('nav button', 'Sign in').click();
    cy.get('dialog input[name=email]').type('maple@example.test');
    cy.env(['demoPassword'], { log: false }).then(({ demoPassword }) => {
      if (!demoPassword) throw new Error('Set PAWCONNECT_DEMO_PASSWORD before running Cypress.');
      cy.get('dialog input[name=password]').type(demoPassword, { log: false });
    });
    cy.get('dialog').contains('button', 'Sign in').click();
    cy.contains('button', 'Add a pet').click();
    cy.get('dialog input[name=name]').type(name);
    cy.get('dialog input[name=age]').type('2 years');
    cy.get('dialog input[name=location]').type('Toronto, ON');
    cy.get('dialog textarea').type('A friendly dog waiting for a home.');
    cy.contains('button', 'Save listing').click();
    cy.contains('Listing added.').should('be.visible');
    cy.contains('a', 'Browse pets').click();
    cy.contains('button', 'Meet ' + name).click();
    cy.get('dialog').contains('A friendly dog waiting for a home.').should('be.visible');
    cy.get('dialog button[aria-label=Close]').click();
    cy.contains('button', 'Dashboard').click();
    cy.contains('.listing-row', name).contains('button', 'Edit').click();
    cy.get('dialog select[name=status]').select('Adoption Pending');
    cy.contains('button', 'Save listing').click();
    cy.contains('.listing-row', name).should('contain', 'Adoption Pending');
    cy.screenshot('pawconnect-pet-crud');
    cy.contains('.listing-row', name).contains('button', 'Delete').click();
    cy.contains('button', 'Delete listing').click();
    cy.contains('Listing deleted.').should('be.visible');
    cy.contains('a', 'Browse pets').click();
    cy.contains('button', 'Meet ' + name).should('not.exist');
  });
});
