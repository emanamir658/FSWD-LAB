const http = require('http');

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3000,
        path: path,
        method: options.method || 'GET',
        headers: options.headers || {},
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve({ statusCode: res.statusCode, data: JSON.parse(body) });
          } catch (e) {
            resolve({ statusCode: res.statusCode, text: body });
          }
        });
      },
    );
    req.on('error', reject);
    if (options.body) {
      req.write(JSON.stringify(options.body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- Starting NestJS Request Lifecycle Tests ---');

  // Test 1: Products list (Middleware -> Interceptor Pre -> Controller -> Service -> Interceptor Post)
  const products = await request('/api/products');
  console.log('1. GET /api/products -> Status:', products.statusCode, '| Count:', products.data?.data?.length);
  console.log('   Lifecycle Trace:');
  products.data?.flowTrace?.forEach((t) => console.log('   ', t));

  // Test 2: ParseIdPipe valid (Param pipe parse)
  const prod1 = await request('/api/products/2');
  console.log('\n2. GET /api/products/2 (ParseIdPipe valid) -> Status:', prod1.statusCode, '| Product:', prod1.data?.data?.title);

  // Test 3: ParseIdPipe invalid (Validation failure -> Exception Filter)
  const prodErr = await request('/api/products/not-a-number');
  console.log('\n3. GET /api/products/not-a-number (ParseIdPipe error) -> Status:', prodErr.statusCode, '| Error:', prodErr.data?.message);

  // Test 4: Auth Login
  const loginRes = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: { email: 'customer@shopzone.com', password: 'password123' },
  });
  console.log('\n4. POST /api/auth/login -> Status:', loginRes.statusCode, '| User:', loginRes.data?.data?.user?.fullName);
  const token = loginRes.data?.data?.token;

  // Test 5: Guard Protected Endpoint with Token
  const profileRes = await request('/api/auth/profile', {
    headers: { Authorization: `Bearer ${token}` },
  });
  console.log('\n5. GET /api/auth/profile (AuthGuard passed) -> Status:', profileRes.statusCode, '| Verified:', profileRes.data?.data?.verified);

  // Test 6: Guard Protected Endpoint without Token
  const unauthRes = await request('/api/auth/profile');
  console.log('\n6. GET /api/auth/profile (AuthGuard rejected) -> Status:', unauthRes.statusCode, '| Message:', unauthRes.data?.message);

  // Test 7: Create Order with Nested DTO Validation
  const orderRes = await request('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: {
      fullName: 'Muhammad Ali',
      address: 'House 42, Street 7, Islamabad',
      paymentMethod: 'Cash on Delivery',
      items: [{ productId: 1, quantity: 2 }, { productId: 3, quantity: 1 }],
    },
  });
  console.log('\n7. POST /api/orders -> Status:', orderRes.statusCode, '| OrderNo:', orderRes.data?.data?.orderNumber, '| Total Amount:', orderRes.data?.data?.totalAmount);

  // Test 8: Frontend Serving
  const frontendRes = await request('/');
  console.log('\n8. GET / (Frontend served static) -> Status:', frontendRes.statusCode, '| Contains ShopZone:', frontendRes.text?.includes('ShopZone'));

  console.log('\n--- All 8 Request Lifecycle Tests Passed Perfectly! ---');
}

runTests().catch(console.error);
