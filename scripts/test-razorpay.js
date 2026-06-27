#!/usr/bin/env node

/**
 * Test script to verify Razorpay API configuration
 * Run with: node scripts/test-razorpay.js
 */

import dotenv from 'dotenv';
dotenv.config({ path: '.env' });

async function testRazorpayConfig() {
  console.log('🔍 Testing Razorpay API Configuration...\n');

  // Check environment variables
  const rzpUser = process.env.RZP_USER;
  const rzpPass = process.env.RZP_PASS;

  console.log('📋 Environment Variables Check:');
  console.log(`  RZP_USER: ${rzpUser ? '✅ Set' : '❌ Missing'}`);
  console.log(`  RZP_PASS: ${rzpPass ? '✅ Set' : '❌ Missing'}`);

  if (!rzpUser || !rzpPass) {
    console.log('\n❌ Configuration Error:');
    console.log('   Please set RZP_USER and RZP_PASS in your .env.local file');
    console.log('   See RAZORPAY_SETUP.md for detailed instructions');
    process.exit(1);
  }

  // Test API connection
  console.log('\n🌐 Testing API Connection...');
  
  try {
    const credentials = Buffer.from(`${rzpUser}:${rzpPass}`).toString('base64');
    
    const response = await fetch(
      `https://api.razorpay.com/v1/engage/marketplace/program/${process.env.RZP_PROGRAM}/rewards`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${credentials}`,
          'Content-Type': 'application/json',
          'kong-debug': '1',
        },
      }
    );

    if (response.ok) {
      const data = await response.json();
      console.log('✅ API Connection Successful!');
      console.log(`   Status: ${response.status}`);
      console.log(`   Rewards found: ${data.items?.length || 0}`);
    } else {
      console.log('❌ API Connection Failed:');
      console.log(`   Status: ${response.status}`);
      console.log(`   Status Text: ${response.statusText}`);
      
      if (response.status === 401) {
        console.log('   💡 This usually means invalid credentials');
        console.log('   Please check your RZP_USER and RZP_PASS values');
      }
    }
  } catch (error) {
    console.log('❌ Network Error:');
    console.log(`   ${error.message}`);
    console.log('   Please check your internet connection');
  }

  console.log('\n📖 Next Steps:');
  console.log('   1. If all tests pass, your configuration is ready!');
  console.log('   2. Start your development server: npm run dev');
  console.log('   3. Visit your Shop page to see the gift cards');
}

// Run the test
testRazorpayConfig().catch(console.error);
