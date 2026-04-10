import { Page, Locator,expect } from '@playwright/test';

export class RegistrationPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly telephoneInput:Locator
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly checkedPolicy: Locator;
    readonly continueBtn: Locator;
    readonly msgConfirmation: Locator;
    readonly registerAccount:Locator

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('input[name="firstname"]');
        this.lastNameInput = page.locator('input[name="lastname"]');
        this.emailInput = page.locator('input[name="email"]');
        this.telephoneInput = page.locator('#input-telephone');
        this.passwordInput = page.locator('input[name="password"]');
        this.confirmPasswordInput = page.locator('input[name="confirm"]');
        this.checkedPolicy=page.locator("[name='agree']")
        this.continueBtn = page.locator('.btn-primary');
        this.msgConfirmation = page.locator('.col-sm-9 h1');
        this.registerAccount=page.locator(".col-sm-9 h1")
    }

    async goto() {
        await this.page.goto('/register');
    }

    async fillRegistrationForm(firstName: string, lastName: string, email: string, password: string,confirmpassword:string,telephone:string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.telephoneInput.fill(telephone);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(password);
        await this.checkedPolicy.check();
        await this.continueBtn.click();
        await expect(this.msgConfirmation).toBeVisible();
    }
    async setFirstName(firstName: string) {
        //await this.firstNameInput.waitFor({ state: 'visible' });
        await this.firstNameInput.fill(firstName);
    }

    async setLastName(lastName: string) {
        await this.lastNameInput.fill(lastName);
    }

    async setEmail(email: string) {
        await this.emailInput.fill(email);
    }

    async setTelephone(telephone: string) {
        await this.telephoneInput.fill(telephone);
    }

    async setPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async setConfirmPassword(confirmPassword: string) {
        await this.confirmPasswordInput.fill(confirmPassword);
    }

    async acceptPolicy() {
        await this.checkedPolicy.check();
    }

    async clickContinue() {
        await this.continueBtn.click();
    }

  
   


    async getconfirmationMsg() {
        //await this.msgConfirmation.waitFor({ state: 'visible' });

       return await this.msgConfirmation.textContent();
    }

   
}