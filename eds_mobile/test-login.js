// Simple test script to verify backend connectivity
// Run with: node test-login.js

const https = require('http');

const testLogin = async () => {
  console.log('🧪 Testing EDS Mobile App Backend Connection...\n');

  // Test data
  const loginData = JSON.stringify({
    email: 'admin@example.com',
    password: 'password123'
  });

  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/v1/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(loginData)
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          console.log('✅ Backend Response:', {
            status: res.statusCode,
            success: response.success,
            message: response.message,
            hasUser: !!response.user,
            hasToken: !!response.token
          });
          resolve(response);
        } catch (error) {
          console.error('❌ Error parsing response:', error);
          console.log('Raw response:', data);
          reject(error);
        }
      });
    });

    req.on('error', (error) => {
      console.error('❌ Connection Error:', error.message);
      console.log('\n💡 Make sure your backend server is running on http://localhost:3000');
      reject(error);
    });

    req.write(loginData);
    req.end();
  });
};

// Backend connectivity check
const testBackend = async () => {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/v1/users',
    method: 'GET'
  };

  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 401) {
          console.log('🏥 Backend Check: ✅ Server is running (authentication required)');
        } else {
          console.log('🏥 Backend Check:', {
            status: res.statusCode,
            message: res.statusCode < 500 ? 'Server is running' : 'Server error'
          });
        }
        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.log('🏥 Backend Check: ❌ Backend not responding');
      reject(error);
    });

    req.end();
  });
};

// Run tests
const runTests = async () => {
  try {
    // Test backend connectivity
    await testBackend();

    // Test login endpoint
    await testLogin();
    
    console.log('\n🎉 Backend connectivity test completed!');
    console.log('\n📱 You can now run your mobile app with:');
    console.log('   ionic serve');
    
  } catch (error) {
    console.log('\n❌ Backend connectivity test failed!');
    console.log('\n🔧 Troubleshooting steps:');
    console.log('1. Make sure your backend server is running');
    console.log('2. Check if the server is on port 3000');
    console.log('3. Verify the login endpoint exists');
    console.log('4. Check server logs for errors');
  }
};

runTests();
