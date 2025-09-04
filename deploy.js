const fs = require('fs-extra');
const { execSync } = require('child_process');
const path = require('path');

// Ensure public directory exists
const publicDir = path.join(process.cwd(), 'public');
fs.ensureDirSync(publicDir);

// Create necessary directories
const dirs = [
  'public/css',
  'public/js',
  'public/netlify/functions'
];

dirs.forEach(dir => {
  fs.ensureDirSync(path.join(process.cwd(), dir));
  console.log(`Ensured directory exists: ${dir}`);
});

// Copy files to public directory
const filesToCopy = [
  { from: 'index.html', to: 'public' },
  { from: 'schedule.json', to: 'public' },
  { from: 'css/style.css', to: 'public/css' },
  { from: 'js/player.js', to: 'public/js' },
  { from: 'js/schedule.js', to: 'public/js' },
  { from: 'netlify/functions/metadata.js', to: 'public/netlify/functions' },
  { from: 'netlify.toml', to: 'public' }
];

// Copy files with better error handling
filesToCopy.forEach(({ from, to }) => {
  try {
    const source = path.resolve(process.cwd(), from);
    const targetDir = path.resolve(process.cwd(), to);
    const target = path.join(targetDir, path.basename(from));
    
    // Ensure target directory exists
    fs.ensureDirSync(targetDir);
    
    // Copy file
    fs.copyFileSync(source, target);
    console.log(`✓ Copied ${from} to ${path.relative(process.cwd(), target)}`);
  } catch (error) {
    console.error(`✗ Error copying ${from}:`, error.message);
    process.exit(1);
  }
});

// Install dependencies
console.log('\nInstalling dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✓ Dependencies installed successfully.');
} catch (error) {
  console.error('✗ Error installing dependencies:', error.message);
  process.exit(1);
}

// Deploy to Netlify
console.log('\nDeploying to Netlify...');
console.log('Current working directory:', process.cwd());

try {
  // First, try to deploy without production flag to get the site URL
  console.log('\nStarting deployment...');
  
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
