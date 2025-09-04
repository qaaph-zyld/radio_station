const { execSync } = require('child_process');
const path = require('path');

console.log('Deploying to Netlify...');
try {
  // Deploy to a draft URL first
  console.log('\nDeploying to draft URL...');
  execSync('netlify deploy --dir=public', { stdio: 'inherit' });
  
  // If that succeeds, deploy to production
  console.log('\nDeploying to production...');
  execSync('netlify deploy --prod --dir=public', { stdio: 'inherit' });
  
  console.log('\n✓ Deployment completed successfully!');
} catch (error) {
  console.error('\n✗ Error during deployment:', error.message);
  console.log('\nTroubleshooting tips:');
  console.log('1. Make sure you are logged in to Netlify CLI with: netlify login');
  console.log('2. Check your netlify.toml for syntax errors');
  console.log('3. Ensure all required files are in the public directory');
  process.exit(1);
}
