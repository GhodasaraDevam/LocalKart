import dotenv from 'dotenv';

dotenv.config();

const configuredBaseUrl = process.env.BACKEND_URL || `http://127.0.0.1:${process.env.PORT || 5000}`;
const baseUrl = configuredBaseUrl.replace('://localhost', '://127.0.0.1');

const results = [];

const runCheck = async (name, fn) => {
  try {
    await fn();
    results.push({ name, ok: true });
  } catch (error) {
    results.push({ name, ok: false, error: error.message });
  }
};

const expectStatus = (actual, expected) => {
  if (actual !== expected) {
    throw new Error(`Expected status ${expected}, got ${actual}`);
  }
};

await runCheck('GET / should return 200', async () => {
  const response = await fetch(`${baseUrl}/`);
  expectStatus(response.status, 200);
});

await runCheck('GET /products should return 200', async () => {
  const response = await fetch(`${baseUrl}/products`);
  expectStatus(response.status, 200);
});

await runCheck('GET /orders/1/tracking without token should return 401', async () => {
  const response = await fetch(`${baseUrl}/orders/1/tracking`);
  expectStatus(response.status, 401);
});

await runCheck('POST /address without token should return 401', async () => {
  const response = await fetch(`${baseUrl}/address`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      street: 'Smoke Test',
      city: 'Test City',
      state: 'Test State',
      pincode: '000000',
      country: 'India',
    }),
  });
  expectStatus(response.status, 401);
});

const passed = results.filter((r) => r.ok).length;
const failed = results.length - passed;

for (const result of results) {
  if (result.ok) {
    console.log(`PASS: ${result.name}`);
  } else {
    console.error(`FAIL: ${result.name} -> ${result.error}`);
  }
}

console.log(`\nSmoke checks completed: ${passed}/${results.length} passed.`);

if (failed > 0) {
  process.exit(1);
}
