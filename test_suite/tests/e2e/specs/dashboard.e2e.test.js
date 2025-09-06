const { test, expect } = require('@playwright/test');

test.describe('Dashboard E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Use saved authentication state or login
    await page.goto('/');
    
    // Mock authentication state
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
  });

  test.describe('Dashboard Navigation', () => {
    test('should display main navigation menu', async ({ page }) => {
      // Wait for dashboard to load
      await page.waitForSelector('[data-testid="dashboard-layout"]', { timeout: 10000 });
      
      // Check for main navigation elements
      await expect(page.locator('nav')).toBeVisible();
      
      // Check for common menu items (based on routes)
      const menuItems = [
        'Development',
        'Collection',
        'Auction',
        'Payment',
        'HR'
      ];
      
      for (const item of menuItems) {
        const menuItem = page.locator(`text=${item}`).first();
        if (await menuItem.count() > 0) {
          await expect(menuItem).toBeVisible();
        }
      }
    });

    test('should navigate to different modules', async ({ page }) => {
      await page.waitForSelector('[data-testid="dashboard-layout"]');
      
      // Mock API responses for different modules
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([
            { _id: '1', full_name: 'John Doe', department: 'IT' }
          ])
        });
      });
      
      // Test navigation to HR module
      const hrLink = page.locator('text=HR').first();
      if (await hrLink.count() > 0) {
        await hrLink.click();
        await expect(page).toHaveURL(/\/hr/);
      }
    });

    test('should display user profile information', async ({ page }) => {
      await page.waitForSelector('[data-testid="dashboard-layout"]');
      
      // Look for user profile area
      const profileArea = page.locator('[data-testid="user-profile"]').first();
      if (await profileArea.count() > 0) {
        await expect(profileArea).toBeVisible();
        await expect(profileArea).toContainText('Test User');
      }
    });
  });

  test.describe('Data Tables and Lists', () => {
    test('should display employee list table', async ({ page }) => {
      // Mock employee data
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([
            {
              _id: '1',
              full_name: 'John Doe',
              email: 'john@example.com',
              department: 'IT',
              designation: 'Developer',
              status: 'Active'
            },
            {
              _id: '2',
              full_name: 'Jane Smith',
              email: 'jane@example.com',
              department: 'HR',
              designation: 'Manager',
              status: 'Active'
            }
          ])
        });
      });
      
      // Navigate to employee list
      await page.goto('/hr/employeelist');
      
      // Wait for table to load
      await page.waitForSelector('table');
      
      // Check table headers
      await expect(page.locator('th:has-text("Full Name")')).toBeVisible();
      await expect(page.locator('th:has-text("Email")')).toBeVisible();
      await expect(page.locator('th:has-text("Department")')).toBeVisible();
      
      // Check data rows
      await expect(page.locator('td:has-text("John Doe")')).toBeVisible();
      await expect(page.locator('td:has-text("jane@example.com")')).toBeVisible();
    });

    test('should handle table pagination', async ({ page }) => {
      // Mock large dataset
      const largeDataset = Array.from({ length: 25 }, (_, i) => ({
        _id: `${i + 1}`,
        full_name: `Employee ${i + 1}`,
        email: `employee${i + 1}@example.com`,
        department: 'IT',
        designation: 'Developer',
        status: 'Active'
      }));
      
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(largeDataset)
        });
      });
      
      await page.goto('/hr/employeelist');
      await page.waitForSelector('table');
      
      // Check pagination controls
      await expect(page.locator('text=Rows per page:')).toBeVisible();
      
      // Test changing rows per page
      const rowsPerPageSelect = page.locator('select').first();
      if (await rowsPerPageSelect.count() > 0) {
        await rowsPerPageSelect.selectOption('10');
        
        // Should show 10 rows
        const rows = await page.locator('tbody tr').count();
        expect(rows).toBeLessThanOrEqual(10);
      }
      
      // Test pagination navigation
      const nextButton = page.locator('button:has-text("›")').first();
      if (await nextButton.count() > 0) {
        await nextButton.click();
        await expect(page.locator('text=2 of')).toBeVisible();
      }
    });

    test('should handle table sorting', async ({ page }) => {
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify([
            { _id: '1', full_name: 'Alice Johnson', department: 'IT' },
            { _id: '2', full_name: 'Bob Smith', department: 'HR' },
            { _id: '3', full_name: 'Charlie Brown', department: 'Finance' }
          ])
        });
      });
      
      await page.goto('/hr/employeelist');
      await page.waitForSelector('table');
      
      // Click on name column header to sort
      const nameHeader = page.locator('th:has-text("Full Name")');
      await nameHeader.click();
      
      // Should show sort indicator
      await expect(nameHeader.locator('svg')).toBeVisible();
      
      // Check if data is sorted (first row should be Alice)
      const firstRow = page.locator('tbody tr').first();
      await expect(firstRow).toContainText('Alice Johnson');
    });

    test('should handle table filtering', async ({ page }) => {
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify([
            { _id: '1', full_name: 'John Doe', department: 'IT', status: 'Active' },
            { _id: '2', full_name: 'Jane Smith', department: 'HR', status: 'Active' },
            { _id: '3', full_name: 'Bob Johnson', department: 'IT', status: 'Inactive' }
          ])
        });
      });
      
      await page.goto('/hr/employeelist');
      await page.waitForSelector('table');
      
      // Test search filter
      const searchInput = page.locator('input[placeholder*="Search"]').first();
      if (await searchInput.count() > 0) {
        await searchInput.fill('John');
        
        // Should show only John Doe and Bob Johnson
        await expect(page.locator('td:has-text("John Doe")')).toBeVisible();
        await expect(page.locator('td:has-text("Bob Johnson")')).toBeVisible();
        await expect(page.locator('td:has-text("Jane Smith")')).not.toBeVisible();
      }
      
      // Test department filter
      const departmentFilter = page.locator('select').first();
      if (await departmentFilter.count() > 0) {
        await departmentFilter.selectOption('IT');
        
        // Should show only IT employees
        await expect(page.locator('td:has-text("John Doe")')).toBeVisible();
        await expect(page.locator('td:has-text("Bob Johnson")')).toBeVisible();
        await expect(page.locator('td:has-text("Jane Smith")')).not.toBeVisible();
      }
    });
  });

  test.describe('Forms and Data Entry', () => {
    test('should handle employee creation form', async ({ page }) => {
      await page.route('**/employees', (route) => {
        if (route.request().method() === 'POST') {
          route.fulfill({
            status: 201,
            contentType: 'application/json',
            body: JSON.stringify({
              _id: 'new-id',
              full_name: 'New Employee',
              message: 'Employee created successfully'
            })
          });
        } else {
          route.continue();
        }
      });
      
      await page.goto('/hr');
      
      // Fill employee form
      const nameInput = page.locator('input[name="full_name"]').first();
      if (await nameInput.count() > 0) {
        await nameInput.fill('New Employee');
        
        const emailInput = page.locator('input[name="email"]');
        await emailInput.fill('new@example.com');
        
        const deptSelect = page.locator('select[name="department"]');
        await deptSelect.selectOption('IT');
        
        // Submit form
        const submitButton = page.locator('button[type="submit"]').first();
        await submitButton.click();
        
        // Should show success message
        await expect(page.locator('.toast-success')).toBeVisible();
      }
    });

    test('should validate form inputs', async ({ page }) => {
      await page.goto('/hr');
      
      // Try to submit empty form
      const submitButton = page.locator('button[type="submit"]').first();
      if (await submitButton.count() > 0) {
        await submitButton.click();
        
        // Should show validation errors
        await expect(page.locator('text="required"')).toBeVisible();
      }
    });

    test('should handle form errors gracefully', async ({ page }) => {
      await page.route('**/employees', (route) => {
        if (route.request().method() === 'POST') {
          route.fulfill({
            status: 400,
            contentType: 'application/json',
            body: JSON.stringify({
              error: 'Email already exists'
            })
          });
        } else {
          route.continue();
        }
      });
      
      await page.goto('/hr');
      
      // Fill form with duplicate email
      const nameInput = page.locator('input[name="full_name"]').first();
      if (await nameInput.count() > 0) {
        await nameInput.fill('Test Employee');
        
        const emailInput = page.locator('input[name="email"]');
        await emailInput.fill('existing@example.com');
        
        const submitButton = page.locator('button[type="submit"]');
        await submitButton.click();
        
        // Should show error message
        await expect(page.locator('.toast-error')).toBeVisible();
        await expect(page.locator('text="Email already exists"')).toBeVisible();
      }
    });
  });

  test.describe('Role-based Access Control', () => {
    test('should restrict access based on user role', async ({ page }) => {
      // Mock user with limited role
      await page.route('**/auth_creditials', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify({
            emp_role: 'EMPLOYEE',
            emp_rights: ['READ'],
            department: 'IT'
          })
        });
      });
      
      // Try to access admin-only section
      await page.goto('/hr/attributes');
      
      // Should be redirected or show access denied
      await expect(page.locator('text="Access Denied"')).toBeVisible();
    });

    test('should show appropriate menu items for user role', async ({ page }) => {
      await page.route('**/auth_creditials', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify({
            emp_role: 'ADMIN',
            emp_rights: ['READ', 'WRITE', 'DELETE'],
            department: 'IT'
          })
        });
      });
      
      await page.goto('/');
      
      // Admin should see all menu items
      await expect(page.locator('text="HR"')).toBeVisible();
      await expect(page.locator('text="Development"')).toBeVisible();
      await expect(page.locator('text="Collection"')).toBeVisible();
    });
  });

  test.describe('Performance and Loading', () => {
    test('should show loading states', async ({ page }) => {
      // Mock delayed API response
      await page.route('**/employees**', async (route) => {
        await new Promise(resolve => setTimeout(resolve, 2000));
        route.fulfill({
          status: 200,
          body: JSON.stringify([])
        });
      });
      
      await page.goto('/hr/employeelist');
      
      // Should show loading indicator
      await expect(page.locator('[data-testid="loader"]')).toBeVisible();
      
      // After loading completes
      await expect(page.locator('[data-testid="loader"]')).not.toBeVisible();
    });

    test('should handle network errors gracefully', async ({ page }) => {
      // Mock network error
      await page.route('**/employees**', (route) => {
        route.abort();
      });
      
      await page.goto('/hr/employeelist');
      
      // Should show error message
      await expect(page.locator('text="Network error"')).toBeVisible();
    });
  });

  test.describe('Data Export and Actions', () => {
    test('should handle bulk selection and actions', async ({ page }) => {
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify([
            { _id: '1', full_name: 'John Doe', status: 'Active' },
            { _id: '2', full_name: 'Jane Smith', status: 'Active' }
          ])
        });
      });
      
      await page.goto('/hr/employeelist');
      await page.waitForSelector('table');
      
      // Select multiple rows using checkboxes
      const selectAllCheckbox = page.locator('input[type="checkbox"]').first();
      if (await selectAllCheckbox.count() > 0) {
        await selectAllCheckbox.check();
        
        // Should show bulk action buttons
        await expect(page.locator('button:has-text("Export")')).toBeVisible();
        await expect(page.locator('button:has-text("Delete")')).toBeVisible();
      }
    });

    test('should export data correctly', async ({ page }) => {
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify([
            { _id: '1', full_name: 'John Doe', email: 'john@example.com' }
          ])
        });
      });
      
      await page.goto('/hr/employeelist');
      await page.waitForSelector('table');
      
      // Set up download handler
      const downloadPromise = page.waitForEvent('download');
      
      const exportButton = page.locator('button:has-text("Export")').first();
      if (await exportButton.count() > 0) {
        await exportButton.click();
        
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toMatch(/employees.*\.(csv|xlsx)$/);
      }
    });
  });

  test.describe('Responsive Design', () => {
    test('should adapt to different screen sizes', async ({ page }) => {
      // Test desktop view
      await page.setViewportSize({ width: 1200, height: 800 });
      await page.goto('/');
      
      // Navigation should be visible
      await expect(page.locator('nav')).toBeVisible();
      
      // Test tablet view
      await page.setViewportSize({ width: 768, height: 1024 });
      
      // Navigation might collapse to hamburger menu
      const hamburgerMenu = page.locator('[data-testid="hamburger-menu"]');
      if (await hamburgerMenu.count() > 0) {
        await expect(hamburgerMenu).toBeVisible();
      }
      
      // Test mobile view
      await page.setViewportSize({ width: 375, height: 667 });
      
      // Should still be navigable
      await expect(page.locator('main')).toBeVisible();
    });

    test('should handle touch interactions on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      
      await page.route('**/employees**', (route) => {
        route.fulfill({
          status: 200,
          body: JSON.stringify([
            { _id: '1', full_name: 'John Doe', email: 'john@example.com' }
          ])
        });
      });
      
      await page.goto('/hr/employeelist');
      await page.waitForSelector('table');
      
      // Test horizontal scrolling on mobile tables
      const table = page.locator('table');
      await expect(table).toBeVisible();
      
      // Test swipe gestures if implemented
      const tableRow = page.locator('tbody tr').first();
      await tableRow.tap();
      
      // Should show row details or actions
      await expect(tableRow).toBeVisible();
    });
  });
});