import { Page, expect } from '@playwright/test';

/**
 * LoginPage class handles all login-related interactions for ARGOS application
 * Includes Ping Federate authentication flow
 */
export class LoginPage {
    readonly page: Page;
    readonly loginUrl: string;

    constructor(page: Page) {
        this.page = page;
        this.loginUrl = 'https://argos-ui-route-argos-dev.apps.okd01.mer05-test.mercury.rbi.cloud/login';
    }

    /**
     * Navigate to the ARGOS application login page
     */
    async navigateToApplication(): Promise<void> {
        await this.page.goto(this.loginUrl);
        await expect(this.page).toHaveTitle('ARGOS 2.0');
    }

    /**
     * Perform login via Ping Federate authentication
     * This method handles the complete authentication flow
     */
    async performLogin(): Promise<void> {
        // Click on Login button to initiate Ping Federate authentication
        const loginButton = this.page.locator('button:has-text("Login")');
        await expect(loginButton).toBeVisible();
        await loginButton.click();

        // Wait for Ping Federate authentication to complete and redirect back to ARGOS
        // The authentication should automatically redirect to the decisive-rules page
        await this.page.waitForURL('**/decisive-rules', { timeout: 30000 });

        // Verify successful login by checking for user indicator
        await expect(this.page.locator('text=WZ')).toBeVisible();
    }

    /**
     * Verify if user is logged in by checking for user indicator
     */
    async isLoggedIn(): Promise<boolean> {
        try {
            await expect(this.page.locator('text=WZ')).toBeVisible({ timeout: 5000 });
            return true;
        } catch {
            return false;
        }
    }

    /**
     * Perform logout
     */
    async logout(): Promise<void> {
        const logoutButton = this.page.locator('button:has-text("Logout")');
        if (await logoutButton.isVisible()) {
            await logoutButton.click();
            // Wait for redirect to login page
            await this.page.waitForURL('**/login', { timeout: 10000 });
        }
    }
}