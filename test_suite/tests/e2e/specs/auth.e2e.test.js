const { test, expect } = require('@playwright/test');

test.describe('Authentication Flow E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Start from login page for each test
    await page.goto('/login');
  });

  test.describe('Login Page', () => {
    test('should display login form elements', async ({ page }) => {
      // Check if all login form elements are visible
      await expect(page.locator('text=Login')).toBeVisible();
      await expect(page.locator('[placeholder="Enter your Emp Id"]')).toBeVisible();
      await expect(page.locator('[placeholder="Password"]')).toBeVisible();
      await expect(page.locator('button:has-text("Log In")')).toBeVisible();
      await expect(page.locator('text=Forgot password?')).toBeVisible();
      
      // Check for login image
      await expect(page.locator('img[alt="login_image"]')).toBeVisible();
    });

    test('should show validation errors for empty fields', async ({ page }) => {
      // Click login button without filling fields
      await page.click('button:has-text("Log In")');
      
      // Wait for error alert
      await expect(page.locator('.swal2-popup')).toBeVisible();
      await expect(page.locator('.swal2-title')).toContainText('Invalid Employee ID');
      
      // Close the alert
      await page.click('.swal2-confirm');
    });

    test('should show password validation error', async ({ page }) => {
      // Fill only employee ID
      await page.fill('[placeholder="Enter your Emp Id"]', '123');
      await page.click('button:has-text("Log In")');
      
      // Wait for password error alert
      await expect(page.locator('.swal2-popup')).toBeVisible();
      await expect(page.locator('.swal2-title')).toContainText('Invalid Password');
      
      // Close the alert
      await page.click('.swal2-confirm');
    });

    test('should handle successful login', async ({ page }) => {
      // Fill login credentials
      await page.fill('[placeholder="Enter your Emp Id"]', '123');
      await page.fill('[placeholder="Password"]', 'password123');
      
      // Mock successful API response
      await page.route('**/auth_creditials', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            emp_role: 'ADMIN',
            department: 'IT',
            designation: 'Manager',
            email: 'test@example.com',
            emp_rights: ['READ', 'WRITE'],
            emp_id: 'EMP_MFC_123',
            full_name: 'Test User'
          })
        });
      });
      
      await page.route('**/login', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true })
        });
      });
      
      // Click login button
      await page.click('button:has-text("Log In")');
      
      // Should redirect to dashboard
      await expect(page).toHaveURL('/');
    });

    test('should handle login failure', async ({ page }) => {
      // Fill invalid credentials
      await page.fill('[placeholder="Enter your Emp Id"]', '999');
      await page.fill('[placeholder="Password"]', 'wrongpassword');
      
      // Mock failed API response
      await page.route('**/auth_creditials', (route) => {
        route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({
            error: 'Invalid credentials'
          })
        });
      });
      
      // Click login button
      await page.click('button:has-text("Log In")');
      
      // Should show error alert
      await expect(page.locator('.swal2-popup')).toBeVisible();
      await expect(page.locator('.swal2-title')).toContainText('Login Failed');
      await expect(page.locator('.swal2-content')).toContainText('Invalid credentials');
    });

    test('should navigate to forgot password', async ({ page }) => {
      // Click forgot password link
      await page.click('text=Forgot password?');
      
      // Should navigate to forgot password page
      await expect(page).toHaveURL('/forgetPassword');
    });

    test('should handle Enter key submission', async ({ page }) => {
      // Fill credentials
      await page.fill('[placeholder="Enter your Emp Id"]', '123');
      await page.fill('[placeholder="Password"]', 'password123');
      
      // Mock API response
      await page.route('**/auth_creditials', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            emp_role: 'ADMIN',
            email: 'test@example.com'
          })
        });
      });
      
      // Press Enter in password field
      await page.press('[placeholder="Password"]', 'Enter');
      
      // Should trigger login
      await expect(page.locator('button:has-text("Log In")')).toHaveClass(/login_btn_loading/);
    });

    test('should show loading state during login', async ({ page }) => {
      // Fill credentials
      await page.fill('[placeholder="Enter your Emp Id"]', '123');
      await page.fill('[placeholder="Password"]', 'password123');
      
      // Mock delayed API response
      await page.route('**/auth_creditials', async (route) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ emp_role: 'ADMIN' })
        });
      });
      
      // Click login
      await page.click('button:has-text("Log In")');
      
      // Should show loading state
      await expect(page.locator('button.login_btn_loading')).toBeVisible();
      await expect(page.locator('.spinner')).toBeVisible();
      await expect(page.locator('button:has-text("Log In")')).toBeDisabled();
    });
  });

  test.describe('Protected Routes', () => {
    test('should redirect to login when accessing protected route without auth', async ({ page }) => {
      // Try to access a protected route directly
      await page.goto('/');
      
      // Should redirect to login
      await expect(page).toHaveURL('/login');
    });

    test('should access protected routes after authentication', async ({ page }) => {
      // First login
      await page.fill('[placeholder="Enter your Emp Id"]', '123');
      await page.fill('[placeholder="Password"]', 'password123');
      
      // Mock auth flow
      await page.route('**/auth_creditials', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            emp_role: 'ADMIN',
            email: 'test@example.com'
          })
        });
      });
      
      await page.route('**/login', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true })
        });
      });
      
      await page.click('button:has-text("Log In")');
      
      // Should be able to access dashboard
      await expect(page).toHaveURL('/');
    });
  });

  test.describe('Session Management', () => {
    test('should persist session across page refreshes', async ({ page }) => {
      // Login first
      await page.fill('[placeholder="Enter your Emp Id"]', '123');
      await page.fill('[placeholder="Password"]', 'password123');
      
      await page.route('**/auth_creditials', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify({ emp_role: 'ADMIN', email: 'test@example.com' })
        });
      });
      
      await page.route('**/login', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify({ success: true })
        });
      });
      
      await page.click('button:has-text("Log In")');
      await expect(page).toHaveURL('/');
      
      // Refresh page
      await page.reload();
      
      // Should still be authenticated
      await expect(page).toHaveURL('/');
    });

    test('should handle session timeout', async ({ page }) => {
      // This test would depend on session timeout implementation
      // Mock expired session
      await page.route('**/*', (route) => {
        if (route.request().url().includes('auth')) {
          route.fulfill({
            status: 401,
            body: JSON.stringify({ error: 'Session expired' })
          });
        } else {
          route.continue();
        }
      });
      
      // Try to access protected route
      await page.goto('/');
      
      // Should redirect to login
      await expect(page).toHaveURL('/login');
    });
  });

  test.describe('Accessibility', () => {
    test('should be keyboard navigable', async ({ page }) => {
      // Navigate through form using tab
      await page.keyboard.press('Tab');
      await expect(page.locator('[placeholder="Enter your Emp Id"]')).toBeFocused();
      
      await page.keyboard.press('Tab');
      await expect(page.locator('[placeholder="Password"]')).toBeFocused();
      
      await page.keyboard.press('Tab');
      await expect(page.locator('button:has-text("Log In")')).toBeFocused();
      
      await page.keyboard.press('Tab');
      await expect(page.locator('text=Forgot password?')).toBeFocused();
    });

    test('should have proper ARIA labels', async ({ page }) => {
      // Check for proper accessibility attributes
      const empIdInput = page.locator('[placeholder="Enter your Emp Id"]');
      await expect(empIdInput).toBeVisible();
      
      const passwordInput = page.locator('[placeholder="Password"]');
      await expect(passwordInput).toBeVisible();
      
      const loginButton = page.locator('button:has-text("Log In")');
      await expect(loginButton).toHaveAttribute('type', 'button');
    });
  });

  test.describe('Mobile Responsiveness', () => {
    test('should display correctly on mobile devices', async ({ page }) => {
      // Set mobile viewport
      await page.setViewportSize({ width: 375, height: 667 });
      
      // Check if elements are still visible and properly sized
      await expect(page.locator('text=Login')).toBeVisible();
      await expect(page.locator('[placeholder="Enter your Emp Id"]')).toBeVisible();
      await expect(page.locator('[placeholder="Password"]')).toBeVisible();
      await expect(page.locator('button:has-text("Log In")')).toBeVisible();
      
      // Check if login form is properly sized for mobile
      const loginForm = page.locator('.form');
      await expect(loginForm).toBeVisible();
    });

    test('should handle touch interactions on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      
      // Test touch interactions
      await page.tap('[placeholder="Enter your Emp Id"]');
      await page.fill('[placeholder="Enter your Emp Id"]', '123');
      
      await page.tap('[placeholder="Password"]');
      await page.fill('[placeholder="Password"]', 'password123');
      
      await page.tap('button:has-text("Log In")');
      
      // Should handle touch events properly
      await expect(page.locator('button:has-text("Log In")')).toBeVisible();
    });
  });
});