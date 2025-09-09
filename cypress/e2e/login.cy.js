
import LoginPage from "../pom/loginPage"

const loginPage = new LoginPage();
let userData;

describe("All Login test cases", function () {


    before("Load data", () => {
        cy.fixture("user").then((data) => {

            userData = data;
        })
    })

    afterEach("Logout", () => {

        cy.Logout();
        cy.url().should("include", '/');
    })


    it("validate user can login with valid super admin credentials", function () {

        cy.Login(userData.superadmin, userData.password);
        cy.url().should("include", "/settlements");
        cy.url().should("include", "/settlements");
    })

    it("validate user can login with valid finance officer credentials", function () {

        cy.Login(userData.financeofficer, userData.password);
        cy.url().should("include", "/settlements");
    })

    it("validate user can login with valid super admin credentials", function () {

        cy.Login(userData.settlementofficer, userData.password);
        cy.url().should("include", "/settlements");
        cy.url().should("include", "/settlements");

    })
})