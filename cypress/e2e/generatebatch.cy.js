let username, password;
describe("All generate batch test cases", function () {


    before('Load fixture', function () {
        cy.fixture('user.json').then((data) => {

            username = data.superadmin;
            password = data.password;
        });

    })
    it("Verify user can generate a POS batch for 10 merchants", function () {

        cy.GenerateBatch(username, password, 100, 10);

    })

})