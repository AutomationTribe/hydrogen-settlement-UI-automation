let username, password;
describe("Test", function () {

    before('Load fixture', function () {
        cy.fixture('user.json').then((data) => {

            username = data.superadmin;
            password = data.password;

        });

    })

    it("should run test", function () {

        cy.Login(username, password);
        cy.wait(3000);
        cy.get("tbody").find("tr").first().should('exist').click();

    })

})