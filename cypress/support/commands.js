// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
import Menu from "../pom/menu"
import LoginPage from "../pom/loginPage";
import Papa from "papaparse";

let options, requestBody, token;

Cypress.Commands.add("Login", function (email, password) {

    const loginPage = new LoginPage();
    cy.visit('/');
    loginPage.enterEmailAddress(email);
    loginPage.enterPassword(password);
    loginPage.clickLoginBtn();

})

Cypress.Commands.add("Logout", function () {

    const menu = new Menu();
    menu.clickLogout();

})

Cypress.Commands.add("GetPasswordHash", function (password) {

    options = {
        method: 'Get',
        url: `https://qa-dev.hydrogenpay.com/qa/backoffice/api/v1/backoffice/generate-login/${password}`
    };

    return cy.request(options);

})

Cypress.Commands.add("GetSessionId", function () {

    let password;

    cy.fixture('user').then((userData) => {

        cy.GetPasswordHash(userData.password).then((res) => {
            password = res.body.data;
            cy.log(password);

            requestBody = {
                "email": "settlementapprove@yopmail.com",
                "password": password
            };

            options = {

                method: 'Post',
                url: 'https://qa-dev.hydrogenpay.com/qa/backoffice/api/v1/backoffice/identity-login',
                body: requestBody
            };

            return cy.request(options);
        })

    });

})

Cypress.Commands.add("GenerateLoginToken", function () {

    let session;
    cy.GetSessionId().then((res) => {

        session = res.body.data.session;

        requestBody = {
            "session": session,
            "otpCode": "123456",
            "password": "dvdOtWP/kBqZKgQumoeTyw==",
            "email": "settlementapprove@yopmail.com"
        }
        options = {
            method: 'Post',
            url: 'https://qa-dev.hydrogenpay.com/qa/backoffice/api/v1/backoffice/authorize-login',
            body: requestBody
        };

        return cy.request(options);
    })


})

Cypress.Commands.add("GenerateTransaction", function (amount = 100, merchantId = "30017458") {

    function generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    const transactionId = generateUUID();
    const timestamp = new Date().toISOString();
    const clearnMID = String(merchantId).trim();
    requestBody = {
        "transactionId": transactionId,
        "gatewayReferenceNumber": "qqrwqeer12afssf2efsexrrrrsrdrr",
        "amount": amount,
        "approvalCode": "",
        "approvedAmount": amount,
        "merchantId": clearnMID,
        "externalMerchantId": clearnMID,
        "authDate": timestamp,
        "authRefNum": "",
        "cardholderName": "",
        "destinationAccountName": "Boss B",
        "destinationAccountNo": "3039713406",
        "destinationBankCode": "012",
        "destinationBankName": "First bank",
        "destinationCountryCode": "566",
        "encryptedPan": "",
        "cardExpirationDate": "",
        "hashedPan": "",
        "hydrogenStatusCode": "90000",
        "maskedPan": "",
        "numericCurrencyCode": "566",
        "originalTransactionData": "",
        "payerEmail": "LMNJJ12766D2F5927BF4",
        "paymentDescription": "",
        "paymentStateCode": 1,
        "productTypeCode": 4,
        "processorCode": 0,
        "responseCode": "00",
        "responseMessage": "Successful",
        "paymentFrequencyCode": 1,
        "rrn": "",
        "sourceAccountName": "Ladu Oke",
        "sourceAccountNumber": "1591018634",
        "sourceBank": "Access Bank",
        "sourceBankCode": "",
        "sourceCountryCode": "566",
        "stan": "",
        "statusDate": timestamp,
        "terminalId": "5tyuiG",
        "terminalTypeCode": 1,
        "transactionApprovedDate": timestamp,
        "transactionDate": timestamp,
        "transactionSourceSystemCode": 4,
        "cardSchemeTypeCode": null,
        "messageSentAt": timestamp,
        //"splitFee" : 300,
        "settlementAccounts": [
            {
                "CURRENCY": "NGN",
                "BANKNAME": "ABIB'S BANK 2",
                "ACCOUNTNAME": "TEST ABIB'S BANK 2",
                "ACCOUNTNUMBER": "1010101010",
                "BANKCODE": "999998",
                "PERCENTAGE": 50
            },
            {
                "CURRENCY": "NGN",
                "BANKNAME": "ABIB'S BANK 3",
                "ACCOUNTNAME": "TEST ABIB'S BANK 2",
                "ACCOUNTNUMBER": "1010101010",
                "BANKCODE": "999998",
                "PERCENTAGE": 50
            }


        ],
        "metaData": "test4"

    };

    JSON.stringify(requestBody);

    options = {
        method: 'POST',
        url: 'https://qa-api.hydrogenpay.com/transactioninjestion/api/v1/transactions',
        body: requestBody,
    };

    return cy.request(options);

})

Cypress.Commands.add("DefaultSettlementConfig", function (token) {

    cy.GenerateLoginToken().then((res) => {
        token = res.body.data.accessToken;

        cy.log(token);
        function getTimePlus2Mins() {
            const now = new Date();
            now.setMinutes(now.getMinutes() + 3);  // add 2 minutes

            return now.toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,  // 24-hour format
            });
        }

        let configTime = getTimePlus2Mins();

        requestBody = {
            "id": "526ba06a-257c-486b-824e-26843e1c695a",
            "code": 4,
            "settlementWindowType": 1,
            "weekDay": [
                {
                    "id": "4b840000-7dc0-d6a8-146d-08dde86f536f",
                    "name": null,
                    "dayOfWeekCode": 1,
                    "from": configTime,
                    "to": configTime,
                    "batch": configTime,
                    "productTypeCode": 0
                }
            ],
            "saturday": [
                {
                    "id": "4b840000-7dc0-d6a8-146d-08dde86f536f",
                    "name": null,
                    "dayOfWeekCode": 1,
                    "from": configTime,
                    "to": configTime,
                    "batch": configTime,
                    "productTypeCode": 0
                }
            ],
            "sunday": [
                {
                    "id": "4b840000-7dc0-d6a8-146d-08dde86f536f",
                    "name": null,
                    "dayOfWeekCode": 1,
                    "from": configTime,
                    "to": configTime,
                    "batch": configTime,
                    "productTypeCode": 0
                }
            ]
        };

        options = {
            method: 'POST',
            url: 'https://qa-dev.hydrogenpay.com/qa/payout/api/v1/DefaultSettlement/update-default-settlement',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: requestBody
        };

        return cy.request(options);
    });


})

Cypress.Commands.add("GenerateBatch2", function (username, password, amount, merchantId) {

    //Generate transactions for product
    cy.GenerateTransaction(amount, merchantId).then((res) => {
        cy.DefaultSettlementConfig().then((response) => {

            cy.wait(300000);
            cy.Login(username, password);

        })
    })

})

Cypress.Commands.add("GenerateBatch", function (username, password, amount, NumberOfMIDS) {

    cy.fixture("merchants2.csv").then((csvString) => {
        const parsed = Papa.parse(csvString, { header: true }).data;
        cy.wrap(null).then(() => {
            for (let i = 0; i < NumberOfMIDS && i < parsed.length; i++) {

                const mid = String(parsed[i].merchantId).trim();
                cy.GenerateTransaction(amount, mid);
            }
        }).then(() => {
            // only run after transactions are done
            cy.DefaultSettlementConfig().then((res) => {
                cy.wait(300000);
                cy.Login(username, password);
            })
        });
    })

})

