describe("All payout test cases", function () {

    let initiator, approver, password;

    before("Load data", function () {

        cy.fixture('user').then((data) => {

            initiator = data.superadmin;
            approver = data.settlementofficer;
            password = data.password

            cy.GenerateTransaction().then((res) => {

                expect(res.status).to.eq(201);

                cy.DefaultSettlementConfig().then((response) => {
                    expect(res.status).to.eq(201);
                })
            })

            cy.wait(300000);
            cy.Login(initiator, password);
        })
    })

    it('should approve a payout', function () {

        cy.log("hello");

    })
})