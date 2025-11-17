let username, password;
describe("All payout tests are here", function () {

    before('Load fixture', function () {
        cy.fixture('user.json').then((data) => {

            username = data.superadmin;
            password = data.password;

        });

    })

    it("should initiate a payout", function () {

        cy.GenerateBatch(username, password, 10, 5);
        cy.get("tbody").find("tr").click();
    })
})