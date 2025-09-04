class Menu {

    logoutDropdown = 'div[class="cursor-pointer"]';
    confirmlogoutBtn = 'button[id="logout-confirm"]';

    clickLogout() {
        cy.get('div[aria-haspopup="menu"][data-state="closed"]').eq(1).click();
        cy.wait(2000);
        cy.contains("Logout").click();
        cy.get(this.confirmlogoutBtn).click();
    }
}
export default Menu