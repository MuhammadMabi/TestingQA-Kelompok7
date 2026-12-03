describe('FAMS - Authentication', () => {
    // AT-001 / TC-001
    it('TC-001 - Login dengan credential valid', () => {
        cy.visit('/login');

        cy.env(['ADMIN_PASSWORD']).then(({ ADMIN_PASSWORD }) => {
            cy.get('input[name="email"]').type('admin@dinamika-si.com');
            cy.get('input[name="password"]').type(ADMIN_PASSWORD, { log: false });
            cy.get('button[type="submit"]').click();
        });

        cy.url().should('not.include', '/login');
        cy.contains('Dashboard').should('be.visible');
    });

    // AT-002 / TC-002
    it('TC-002 - Login dengan password salah', () => {
        cy.visit('/login');

        cy.get('input[name="email"]').type('admin@dinamika-si.com');
        cy.get('input[name="password"]').type('wrong-password', { log: false });
        cy.get('button[type="submit"]').click();

        cy.url().should('include', '/login');
    });
});