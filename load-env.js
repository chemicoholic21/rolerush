// Helper script to load API key from .env file
// This is a Node.js script you can run to extract the API key
// Usage: node load-env.js

const fs = require('fs');
const path = require('path');

try {
  const envPath = path.join(__dirname, '.env');
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  // Look for GEMINI_API_KEY or API_KEY
  const apiKeyMatch = envContent.match(/(?:GEMINI_API_KEY|API_KEY)\s*=\s*(.+)/);
  
  if (apiKeyMatch) {
    const apiKey = apiKeyMatch[1].trim().replace(/['"]/g, '');
    console.log('API Key found:');
    console.log(apiKey);
    console.log('\nCopy this key and paste it into the extension settings.');
  } else {
    console.log('No API key found in .env file.');
    console.log('Make sure your .env file contains:');
    console.log('GEMINI_API_KEY=your_key_here');
    console.log('or');
    console.log('API_KEY=your_key_here');
  }
} catch (error) {
  console.error('Error reading .env file:', error.message);
  console.log('Make sure .env file exists in the project root.');
}

