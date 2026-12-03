describe('FAMS - Role Based Access Control', () => {
    // AT-005 / TC-015
    it('TC-015 - User dengan permission dapat mengakses fitur', () => {
        cy.visit('/login');

        cy.env(['ADMIN_PASSWORD']).then(({ ADMIN_PASSWORD }) => {
            cy.get('input[name="email"]').type('admin@dinamika-si.com');
            cy.get('input[name="password"]').type(ADMIN_PASSWORD, { log: false });
            cy.get('button[type="submit"]').click();
        });

        cy.url().should('not.include', '/login');

        cy.visit('/accounting/journal-entries');

        cy.get('.card-header h5')
            .should('be.visible')
            .and('contain.text', 'General Journal');
    });

    // AT-006 / TC-016 / Regression BUG-001
    it('TC-016 - Auditor dapat melihat Draft Journal tanpa akses Edit', () => {
        cy.visit('/login');

        cy.env(['AUDITOR_PASSWORD']).then(({ AUDITOR_PASSWORD }) => {
            cy.get('input[name="email"]').type('auditor@dinamika-si.com');
            cy.get('input[name="password"]').type(AUDITOR_PASSWORD, { log: false });
            cy.get('button[type="submit"]').click();
        });

        cy.url().should('not.include', '/login');

        // Langsung filter hanya journal Draft
        cy.visit('/accounting/journal-entries?status=draft');

        // Pastikan filter aktif memang Draft
        cy.get('#status')
            .should('have.value', 'draft');

        // Pastikan minimal ada satu journal Draft di tbody
        cy.get('#dataTable tbody tr')
            .should('have.length.greaterThan', 0);

        // Ambil row journal Draft pertama
        cy.get('#dataTable tbody tr')
            .filter(':has(.bg-label-warning)')
            .first()
            .as('draftRow');

        // Pastikan row tersebut benar-benar berstatus Draft
        cy.get('@draftRow')
            .find('.bg-label-warning')
            .should('contain.text', 'Draft');

        // Auditor harus mendapatkan tombol View
        cy.get('@draftRow')
            .find('.journal-actions')
            .contains('a', 'View')
            .should('be.visible');

        // Auditor tidak boleh mendapatkan tombol Edit
        cy.get('@draftRow')
            .find('.journal-actions')
            .contains('a', 'Edit')
            .should('not.exist');

        // Auditor tidak boleh mendapatkan tombol Post
        cy.get('@draftRow')
            .find('.journal-actions')
            .contains('button', 'Post')
            .should('not.exist');

        // Auditor tidak boleh mendapatkan tombol Delete
        cy.get('@draftRow')
            .find('.journal-actions')
            .contains('button', 'Delete')
            .should('not.exist');
    });
});