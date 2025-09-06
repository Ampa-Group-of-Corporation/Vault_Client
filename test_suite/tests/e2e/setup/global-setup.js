const { chromium } = require('@playwright/test');

async function globalSetup(config) {
  console.log('🚀 Starting global setup for E2E tests...');
  
  // Create a browser instance for authentication setup
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // Navigate to login page and perform authentication
    await page.goto('/login');
    
    // Wait for login form to be visible
    await page.waitForSelector('[placeholder="Enter your Emp Id"]');
    
    // Perform login with test credentials
    await page.fill('[placeholder="Enter your Emp Id"]', '123');
    await page.fill('[placeholder="Password"]', 'password123');
    await page.click('button[type="button"]:has-text("Log In")');
    
    // Wait for successful login - either redirect to home or dashboard
    await page.waitForURL('/');
    
    // Save authentication state for reuse in tests
    await context.storageState({ path: 'tests/e2e/setup/auth-state.json' });
    
    console.log('✅ Authentication state saved successfully');
    
  } catch (error) {
    console.error('❌ Failed to setup authentication state:', error);
    throw error;
  } finally {
    await browser.close();
  }
  
  console.log('✅ Global setup completed');
}

module.exports = globalSetup;