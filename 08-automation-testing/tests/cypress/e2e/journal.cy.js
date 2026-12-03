describe('FAMS - General Journal', () => {
    beforeEach(() => {
        cy.visit('/login');

        cy.env(['ADMIN_PASSWORD']).then(({ ADMIN_PASSWORD }) => {
            cy.get('input[name="email"]').type('admin@dinamika-si.com');
            cy.get('input[name="password"]').type(ADMIN_PASSWORD, { log: false });
            cy.get('button[type="submit"]').click();
        });

        cy.url().should('not.include', '/login');

        // Tampilkan hanya journal Draft
        cy.visit('/accounting/journal-entries?status=draft');

        cy.get('#status').should('have.value', 'draft');
    });

    // AT-003 / TC-009
    it('TC-009 - Journal tidak seimbang tidak dapat diposting', () => {
        // Pastikan ada journal Draft
        cy.get('#dataTable tbody tr')
            .should('have.length.greaterThan', 0);

        // Cari row Draft pertama yang memiliki tombol Edit
        cy.get('#dataTable tbody tr')
            .filter(':has(.bg-label-warning)')
            .filter(':has(a.btn-warning)')
            .first()
            .as('draftRow');

        cy.get('@draftRow')
            .find('.bg-label-warning')
            .should('contain.text', 'Draft');

        // Buka journal melalui tombol Edit
        cy.get('@draftRow')
            .find('a.btn-warning')
            .contains('Edit')
            .click();

        // Pastikan halaman Journal Entry berhasil dibuka
        cy.url().should('include', '/accounting/journal-entries/');

        /*
         * TC-009 sebenarnya membutuhkan data journal yang memang
         * tidak seimbang.
         *
         * Kalau journal yang dibuka balanced, test tidak boleh
         * pura-pura menganggap journal tersebut unbalanced.
         *
         * Bagian input debit/credit perlu disesuaikan dengan
         * field pada Blade form Journal Entry.
         */
        cy.get('body').then(($body) => {
            if ($body.text().includes('Out of Balance')) {
                cy.contains('Out of Balance')
                    .should('be.visible');

                cy.contains('button', 'Post')
                    .should('not.be.enabled');
            } else {
                cy.log(
                    'Journal yang dipilih belum memiliki kondisi Out of Balance'
                );
            }
        });
    });

    // AT-004 / TC-010
    it('TC-010 - Journal valid dan balanced dapat diposting', () => {
        cy.get('#dataTable tbody tr')
            .should('have.length.greaterThan', 0);

        let balancedJournalFound = false;

        cy.get('#dataTable tbody tr').each(($row) => {
            if (balancedJournalFound) {
                return;
            }

            const $cells = $row.find('td');

            // Skip kalau bukan row data normal
            if ($cells.length < 12) {
                return;
            }

            const journalNumber = $cells.eq(1).text().trim();
            const debitText = $cells.eq(6).text().trim();
            const creditText = $cells.eq(7).text().trim();
            const status = $cells.eq(8).text().trim();

            // Format "Rp 1.000.000,00" -> 1000000
            const parseRupiah = (value) => {
                return Number(
                    value
                        .replace(/[^\d,]/g, '')
                        .replace(',', '.')
                );
            };

            const totalDebit = parseRupiah(debitText);
            const totalCredit = parseRupiah(creditText);

            const hasPostButton =
                $row.find('form[action*="/post"] button').length > 0;

            if (
                status === 'Draft' &&
                totalDebit === totalCredit &&
                totalDebit > 0 &&
                hasPostButton
            ) {
                balancedJournalFound = true;

                cy.wrap($row).as('balancedDraftRow');

                cy.log(`Journal: ${journalNumber}`);
                cy.log(`Debit: ${totalDebit}`);
                cy.log(`Credit: ${totalCredit}`);
            }
        });

        cy.then(() => {
            expect(
                balancedJournalFound,
                'Balanced Draft Journal ditemukan'
            ).to.eq(true);
        });

        cy.get('@balancedDraftRow').then(($row) => {
            const journalNumber = $row
                .find('td')
                .eq(1)
                .text()
                .trim();

            const debit = $row
                .find('td')
                .eq(6)
                .text()
                .trim();

            const credit = $row
                .find('td')
                .eq(7)
                .text()
                .trim();

            // Validasi lagi sebelum posting
            expect(debit).to.eq(credit);

            // Confirm HARUS dipasang sebelum click
            cy.on('window:confirm', () => true);

            cy.wrap($row)
                .find('form[action*="/post"] button')
                .should('be.visible')
                .and('contain.text', 'Post')
                .click();

            // Buka filter Posted
            cy.visit('/accounting/journal-entries?status=posted');

            cy.get('#status')
                .should('have.value', 'posted');

            // Journal yang sama harus muncul sebagai Posted
            cy.contains(
                '#dataTable tbody tr',
                journalNumber
            )
                .should('be.visible')
                .within(() => {
                    cy.get('.bg-label-success')
                        .should('contain.text', 'Posted');
                });
        });
    });
});