
import LoginPage from "../pom/loginPage"

const loginPage = new LoginPage();

describe("All Login test cases", function () {


    it("should login as admin", function () {

        cy.visit('/');
        loginPage.enterEmailAddress("Adeyemom@hydrogenpay.com");
        loginPage.enterPassword("Test12345!");
        loginPage.clickLoginBtn();
    })
})