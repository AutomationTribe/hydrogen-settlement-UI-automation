import 'cypress-iframe';
class SettlementReportPage {

    filterDropDown = 'button[id="settlement-batches-filter-icon"]';
    posfilterOption = 'div[class="AddIcon self-center"]';
    //productOptions = `custom-checkbox-${productName}`;

    clickFilterDropDown() {

        cy.get(this.filterDropDown).should('exist').click()
    }

    clickposfilterOption() {

        cy.get(this.posfilterOption).eq(1).should('exist').click({ force: true });
    }

    selectProduct(productName) {

        cy.get('iframe.aut-iframe[title*="Test Project"]', { timeout: 20000 }).should('be.visible').then(($iframe) => {
            cy.wait(5000); // wait for the iframe to load content
            const $body = $iframe.contents().find('body');
            cy.wrap($body).find('[class*="custom-checkbox-POS"]').click();
        });

    }


}
export default SettlementReportPage