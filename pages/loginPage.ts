import { Page, Locator } from '@playwright/test';
import { testData } from '../data/testData';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#user_login');
        this.passwordInput = page.locator('#user_password');
        this.signInButton = page.getByRole('button');

    }

    async navigate() {
        await this.page.goto(testData.loginUrl);
    }

    async login(username: string, password: string) {
        await this.passwordInput.click();
        await this.passwordInput.focus();
        await this.passwordInput.fill(password);
        
        await this.usernameInput.click();
        await this.usernameInput.focus();
        await this.usernameInput.fill(username);
        
        await this.signInButton.click();
    }


}