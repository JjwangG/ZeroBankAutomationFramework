import { expect, test } from "@playwright/test"
import { LoginPage } from '../pages/loginPage';
import { testData } from "../data/testData";

test.describe('Login Page Tests', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test("Test 01 - Test that user can login", async ({ page }) => {

        await loginPage.login(testData.username, testData.password);
        await page.goBack();
        await expect(page).toHaveURL(testData.homeUrl);
    }
    );

    
});