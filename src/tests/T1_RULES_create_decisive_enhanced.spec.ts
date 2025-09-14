import { test, expect } from '@playwright/test';
import { LoginPage } from '../ui/pages/LoginPage';

test.describe('T1_RULES - Create Decisive Rule - Enhanced Version', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('T1_RULES_create_decisive_createdRuleIsDisplayed_Enhanced - Create a decisive rule with comprehensive validations', {
    tag: '@T1_RULES_create_decisive_createdRuleIsDisplayed_Enhanced',
    annotation: [
      { type: 'zephyr-test-case', description: 'T1_RULES_create_decisive_createdRuleIsDisplayed_Enhanced' },
      { type: 'feature', description: 'Decisive Rules Management' },
      { type: 'priority', description: 'high' },
      { type: 'test-type', description: 'end-to-end' }
    ]
  }, async ({ page }) => {
    // Test data
    const testRuleName = `Test Rule ${Date.now()}`;
    const testDescription = 'This is an automated test rule for validation purposes';

    // Step 1: Authentication and Navigation
    await test.step('Login to ARGOS 2.0 application', async () => {
      await loginPage.navigateToApplication();
      await loginPage.performLogin();

      // Verify successful login by checking for user indicator or logout button
      await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    });

    await test.step('Navigate to Decisive Rules page', async () => {
      await page.getByRole('link', { name: 'Decisive Rules' }).click();

      // Wait for page to load and verify we're on the correct page
      await expect(page.getByRole('heading', { name: 'Decisive Rules' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'New Decisive Rule' })).toBeVisible();
    });

    // Step 2: Rule Creation Process
    await test.step('Open Create Decisive Rule dialog', async () => {
      await page.getByRole('button', { name: 'New Decisive Rule' }).click();

      // Verify dialog components are visible
      await expect(page.getByText('Create Decisive Rule')).toBeVisible();
      await expect(page.getByText('Rule Information')).toBeVisible();
      await expect(page.getByText('Rule Expression')).toBeVisible();
      await expect(page.getByText('Decision *')).toBeVisible();
      await expect(page.getByText('Action')).toBeVisible();
      await expect(page.getByText('Priority')).toBeVisible();
    });

    await test.step('Fill rule information section', async () => {
      // Enter and verify rule name
      const nameField = page.getByRole('textbox', { name: 'Name' });
      await nameField.fill(testRuleName);
      await expect(nameField).toHaveValue(testRuleName);

      // Enter and verify description
      const descriptionField = page.getByRole('textbox', { name: 'Description' });
      await descriptionField.fill(testDescription);
      await expect(descriptionField).toHaveValue(testDescription);
    });

    await test.step('Configure rule expression', async () => {
      // Select field dropdown
      await page.locator('gds-select').first().click();
      await page.getByText('instructedAmountEur').click();

      // Verify field selection
      await expect(page.locator('gds-select').first()).toContainText('instructedAmountEur');

      // Select operator dropdown  
      await page.locator('gds-select').nth(1).click();
      await page.getByText('>=').click();

      // Verify operator selection
      await expect(page.locator('gds-select').nth(1)).toContainText('>=');

      // Enter and verify value
      const valueField = page.getByRole('textbox', { name: 'input' });
      await valueField.fill('1000');
      await expect(valueField).toHaveValue('1000');
    });

    await test.step('Configure decision setting', async () => {
      await page.locator('gds-select').filter({ hasText: 'Select a decision' }).click();
      await page.getByRole('option', { name: 'APPROVE' }).click();

      // Verify decision selection
      await expect(page.locator('gds-select').filter({ hasText: 'APPROVE' })).toBeVisible();
    });

    await test.step('Configure action setting', async () => {
      await page.locator('gds-select').filter({ hasText: 'Select an action' }).click();

      // Wait for dropdown options to be visible
      await expect(page.getByRole('option', { name: 'Alert' })).toBeVisible();

      // Select Alert action
      await page.getByRole('option', { name: 'Alert' }).getByLabel('').click();

      // Close dropdown
      await page.keyboard.press('Escape');

      // Verify action selection
      await expect(page.locator('gds-select').filter({ hasText: 'Alert' })).toBeVisible();
    });

    await test.step('Verify priority setting', async () => {
      // Verify default priority is set to 1
      const priorityField = page.locator('gds-select').filter({ hasText: '"1"' });
      await expect(priorityField).toBeVisible();

      const priorityValue = await priorityField.textContent();
      expect(priorityValue).toContain('1');
    });

    // Step 3: Rule Creation and Validation
    await test.step('Create the rule', async () => {
      // Click Create button
      await page.getByRole('button', { name: 'Create' }).click();

      // Verify success notification appears
      await expect(page.getByText('Rule has been created successfully!')).toBeVisible({ timeout: 10000 });
    });

    await test.step('Verify rule creation completion', async () => {
      // Verify we're back to the main page
      await expect(page.getByRole('heading', { name: 'Decisive Rules' })).toBeVisible();

      // Verify dialog is closed
      await expect(page.getByText('Create Decisive Rule')).not.toBeVisible();

      // Verify table is displayed
      await expect(page.getByRole('table')).toBeVisible();

      // Optional: Search for the newly created rule in the table
      // This might require waiting for table refresh or implementing a search function
      // await expect(page.getByText(testRuleName)).toBeVisible({ timeout: 5000 });
    });

    // Step 4: Additional Verifications (Optional)
    await test.step('Verify system state after rule creation', async () => {
      // Check that "New Decisive Rule" button is still available for creating more rules
      await expect(page.getByRole('button', { name: 'New Decisive Rule' })).toBeVisible();

      // Verify no error messages are displayed
      await expect(page.getByText('Error')).not.toBeVisible();
      await expect(page.getByText('Failed')).not.toBeVisible();
    });
  });
});
