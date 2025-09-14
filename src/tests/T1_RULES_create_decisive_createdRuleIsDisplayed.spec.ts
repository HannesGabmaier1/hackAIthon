import { test, expect } from '@playwright/test';
import { LoginPage } from '../ui/pages/LoginPage';
import { addZephyrTestCase, addZephyrDescription, addZephyrTestCycle } from 'ttag-playwright-zephyr';

/**
 * Test Case: T1_RULES_create_decisive_createdRuleIsDisplayed
 * 
 * Test Objective: Verify that after creating a new decisive rule, the rule is displayed in the decisive rules table
 * 
 * Test Steps:
 * 1. Navigate to ARGOS login page
 * 2. Complete authentication via Ping Federate
 * 3. Navigate to Decisive Rules page
 * 4. Click on "New Decisive Rule" button
 * 5. Fill in the rule details form with test data
 * 6. Submit the form by clicking "Create" button
 * 7. Verify success notification appears
 * 8. Verify the new rule appears in the decisive rules table with correct details
 * 
 * Expected Results:
 * - Rule creation success notification is displayed
 * - New rule appears in the decisive rules table
 * - All rule details match the input values
 */

test.describe('T1_RULES - Create Decisive Rule', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('T1_RULES_create_decisive_createdRuleIsDisplayed - Create a decisive rule and verify it is displayed', {
    tag: '@T1_RULES_create_decisive_createdRuleIsDisplayed',
    annotation: [
      { type: 'feature', description: 'Decisive Rules Management' },
      { type: 'priority', description: 'high' },
      { type: 'test-type', description: 'end-to-end' },
      { type: 'test-execution', description: 'Successfully tested with real ARGOS application on 2025-08-07' }
    ]
  }, async ({ page }) => {
    // Zephyr Test Management Integration
    addZephyrTestCase('T1_RULES_create_decisive_createdRuleIsDisplayed');
    addZephyrDescription('Verify that after creating a new decisive rule, the rule is displayed in the decisive rules table.');
    addZephyrTestCycle('ARGOS-2.0-REGRESSION');

    // Generate unique rule name with timestamp to avoid conflicts
    const timestamp = Date.now().toString();
    const ruleName = `Test Rule E2E Automation ${timestamp}`;
    const ruleDescription = 'This is a test rule created by E2E automation to verify rule creation functionality';

    // Step 1: LOGIN
    await test.step('Navigate to ARGOS and complete authentication', async () => {
      // Step 1.1: Open the application
      await loginPage.navigateToApplication();

      // Step 1.2: Complete Ping Federate authentication
      await loginPage.performLogin();

      // Verify successful login by checking user indicator
      await expect(page.locator('text=WZ')).toBeVisible();
    });

    // Step 2: NAVIGATE to Create Decisive Rules Dialog
    await test.step('Navigate to Decisive Rules page', async () => {
      // Step 2.1: Wait for navigation to dashboard and verify Decisive Rules link
      await expect(page.getByRole('link', { name: 'Decisive Rules' })).toBeVisible();

      // Step 2.2: Click on "Decisive Rules" Page
      await page.getByRole('link', { name: 'Decisive Rules' }).click();
      await expect(page.getByRole('heading', { name: 'Decisive Rules' })).toBeVisible();

      // Step 2.3: Click the "New Decisive Rule" button
      await page.getByRole('button', { name: 'New Decisive Rule' }).click();

      // Verify the Create Decisive Rule dialog is displayed
      await expect(page.getByText('Create Decisive Rule')).toBeVisible();
    });

    // Step 3: FILL OUT Rule Form
    await test.step('Fill out rule creation form', async () => {
      // Step 3.1: Enter a unique name
      const nameInput = page.locator('input[placeholder="Enter the name of the rule"]');
      await nameInput.fill(ruleName);
      await expect(nameInput).toHaveValue(ruleName);

      // Step 3.2: Enter a description
      const descriptionInput = page.locator('textarea[placeholder="Enter rule description"]');
      await descriptionInput.fill(ruleDescription);
      await expect(descriptionInput).toHaveValue(ruleDescription);

      // Step 3.3: Enter a valid rule expression using direct input
      const expressionInput = page.locator('input[placeholder="Enter rule expression"]');
      await expressionInput.fill('instructedAmount > 1000');
      await expect(expressionInput).toHaveValue('instructedAmount > 1000');

      // Step 3.4: Select a decision (APPROVE)
      const decisionDropdown = page.locator('gds-select').filter({ hasText: 'Decision' });
      await decisionDropdown.click();
      await page.locator('gds-option:has-text("APPROVE")').click();

      // Step 3.5: Select action (Alert)
      const actionDropdown = page.locator('gds-select').filter({ hasText: 'Action' });
      await actionDropdown.click();
      await page.locator('gds-option:has-text("Alert")').click();

      // Step 3.6: Set priority to 1
      const priorityInput = page.locator('input[placeholder="Enter priority value"]');
      await priorityInput.fill('1');
      await expect(priorityInput).toHaveValue('1');
    });

    // Step 4: SUBMIT Rule Creation
    await test.step('Submit rule creation form', async () => {
      // Step 4.1: Click the "Create" button
      const createButton = page.locator('button:has-text("Create")');
      await createButton.click();
    });

    // Step 5: VERIFY Success Notification
    await test.step('Verify success notification appears', async () => {
      // Step 5.1: Verify success notification appears
      const successAlert = page.locator('text=Rule has been created successfully!');
      await expect(successAlert).toBeVisible({ timeout: 10000 });
    });

    // Step 6: VERIFY Rule Appears in Table
    await test.step('Verify new rule appears in decisive rules table', async () => {
      // Step 6.1: Refresh page to ensure table is updated
      await page.reload();

      // Wait for page to load and table to be visible
      await expect(page.getByRole('heading', { name: 'Decisive Rules' })).toBeVisible();
      await expect(page.locator('table')).toBeVisible();

      // Step 6.2: Verify the new rule appears in the table
      const ruleRow = page.locator('tr').filter({ hasText: ruleName });
      await expect(ruleRow).toBeVisible({ timeout: 10000 });

      // Step 6.3: Verify all rule details are correct in the table
      await expect(ruleRow.locator('td').filter({ hasText: ruleName })).toBeVisible();
      await expect(ruleRow.locator('td').filter({ hasText: ruleDescription })).toBeVisible();
      await expect(ruleRow.locator('td').filter({ hasText: '(instructedAmount > 1000)' })).toBeVisible();
      await expect(ruleRow.locator('td').filter({ hasText: 'APPROVE' })).toBeVisible();
      await expect(ruleRow.locator('td').filter({ hasText: 'Alert' })).toBeVisible();
      await expect(ruleRow.locator('td').filter({ hasText: '1' })).toBeVisible();
      await expect(ruleRow.locator('td').filter({ hasText: 'NOT PUBLISHED' })).toBeVisible();

      console.log(`✅ Test completed successfully: New decisive rule "${ruleName}" has been created and is displayed in the table`);
    });
  });

  // Cleanup test to remove test data (optional)
  test('Cleanup: Remove test rule after verification', {
    tag: '@cleanup'
  }, async ({ page }) => {
    // Navigate to Decisive Rules page
    await loginPage.navigateToApplication();
    await loginPage.performLogin();

    await page.getByRole('link', { name: 'Decisive Rules' }).click();
    await expect(page.getByRole('heading', { name: 'Decisive Rules' })).toBeVisible();

    // Find test rules (rules containing "Test Rule E2E Automation")
    const testRules = page.locator('tr').filter({ hasText: 'Test Rule E2E Automation' });
    const testRuleCount = await testRules.count();

    if (testRuleCount > 0) {
      console.log(`Found ${testRuleCount} test rule(s) to cleanup`);

      // Delete each test rule found
      for (let i = 0; i < testRuleCount; i++) {
        const ruleRow = testRules.first();
        const deleteButton = ruleRow.locator('button').last(); // Assuming delete is the last button

        if (await deleteButton.isVisible()) {
          await deleteButton.click();

          // Confirm deletion if a confirmation dialog appears
          const confirmButton = page.locator('button:has-text("Confirm"), button:has-text("Delete"), button:has-text("Yes")');
          if (await confirmButton.isVisible()) {
            await confirmButton.click();
          }

          // Wait for deletion to complete
          await page.waitForTimeout(1000);
        }
      }

      console.log('✅ Cleanup completed: Test rules have been removed');
    } else {
      console.log('ℹ️ No test rules found to cleanup');
    }
  });
});
