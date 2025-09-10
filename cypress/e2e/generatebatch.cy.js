let username, password;
describe("All generate batch test cases", function () {


    before('Load fixture', function () {
        cy.fixture('user.json').then((data) => {


            username = data.superadmin;
            password = data.password;
        })
    })
    it("Verify user can generate a POS batch", function () {

        cy.GenerateBatch(username, password);
    })

})