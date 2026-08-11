import { Locator, Page } from "@playwright/test";

export class LoginPage {
    private page: Page;

    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.getByPlaceholder("Username");
        this.passwordInput = page.getByPlaceholder("Password");
        this.loginButton = page.getByRole("button", { name: "Login" });
        this.errorMessage = page.getByText(
    "Epic sadface: Sorry, this user has been locked out."
);
    }

    async open() {
        await this.page.goto("https://www.saucedemo.com");
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async getErrorMessage() {
    return await this.errorMessage.textContent();
}
}