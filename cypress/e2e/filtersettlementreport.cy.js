import SettlementReportPage from "../pom/settlementReportPage";
import 'cypress-iframe'

let settlementReportPage = new SettlementReportPage()
let initiator, approver, password;

describe("All settlement report tests", function () {

    beforeEach('Setup tasks', function () {

        cy.fixture('user').then((data) => {

            initiator = data.superadmin;
            approver = data.settlementofficer;
            password = data.password;

            cy.log(initiator)
            cy.Login(initiator, password).then((res) => {

            })
            cy.wait(10000);
        })
    })

    afterEach("Logout", function () {
        cy.Logout();
    })

    it("should filter settlement report by POS", function () {

        settlementReportPage.clickFilterDropDown();
        settlementReportPage.clickposfilterOption();
        cy.wait(5000);
        cy.get('button[role="checkbox"]').eq(1).click();
        cy.get('button#apply-filters').click();

        cy.get('table tbody tr')
            .first()
            .find('td')
            .eq(1)
            .should('have.text', 'POS')


    })

    it("should filter settlement report by A2A", function () {

        settlementReportPage.clickFilterDropDown();
        settlementReportPage.clickposfilterOption();
        cy.wait(5000);
        cy.get('button[role="checkbox"]').eq(3).click();
        cy.get('button#apply-filters').click();

        cy.get('table tbody tr')
            .first()
            .find('td')
            .eq(1)
            .should('have.text', 'A2A')


    })

    it("should filter settlement report by IPAY on POS", function () {

        settlementReportPage.clickFilterDropDown();
        settlementReportPage.clickposfilterOption();
        cy.wait(5000);
        cy.get('button[role="checkbox"]').eq(2).click();
        cy.get('button#apply-filters').click();

        cy.get('table tbody tr')
            .first()
            .find('td')
            .eq(1)
            .should('have.text', 'IPay on POS')

    })

    it("should filter settlement report by Instant Pay", function () {

        settlementReportPage.clickFilterDropDown();
        settlementReportPage.clickposfilterOption();
        cy.wait(5000);
        cy.get('button[role="checkbox"]').eq(7).click();
        cy.get('button#apply-filters').click();

        cy.get('table tbody tr')
            .first()
            .find('td')
            .eq(1)
            .should('have.text', 'Instant Pay')

    })
})