const fs = require('fs');
const path = require('path');

async function globalTeardown(config) {
  console.log('🧹 Starting global teardown...');
  
  try {
    // Clean up authentication state file
    const authStatePath = path.join(__dirname, 'auth-state.json');
    if (fs.existsSync(authStatePath)) {
      fs.unlinkSync(authStatePath);
      console.log('🗑️ Authentication state file cleaned up');
    }
    
    // Clean up any temporary test data files
    const tempDir = path.join(__dirname, '..', 'temp');
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
      console.log('🗑️ Temporary test files cleaned up');
    }
    
    console.log('✅ Global teardown completed');
    
  } catch (error) {
    console.error('❌ Error during global teardown:', error);
  }
}

module.exports = globalTeardown;