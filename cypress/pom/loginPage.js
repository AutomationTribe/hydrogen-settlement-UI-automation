class LoginPage {



    emailAddress = 'input[name="emailAddress"]';
    password = 'input[name="password"]';
    loginBtn = 'button[type="submit"]';

    enterEmailAddress(email) {
        cy.get(this.emailAddress).clear().type(email);
    }

    enterPassword(password) {
        cy.get(this.password).clear().type(password);
    }

    clickLoginBtn() {
        cy.get(this.loginBtn).click();
    }

}
export default LoginPage
