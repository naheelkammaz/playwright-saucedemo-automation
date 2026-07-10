import { test, expect } from '@playwright/test';
import { BooksApiClient } from '../../src/api/booksApiClient';
import { randomEmail, randomCustomerName } from '../../src/utils/helpers';
import testData from '../data/testData.json';

// Shared across both test cases — persists because of test.describe.serial
let accessToken: string;
let orderId: string;
let customerName: string;

// serial — runs TC_API_001 first, then TC_API_002 in the same worker
// This ensures the token and orderId from TC_API_001 are available in TC_API_002
test.describe.serial('Simple Books API — Orders', () => {

  // ───────────────────────────────────────────────────────────────────────────
  // TC_API_001 — [POST] Create New Book Order
  // ───────────────────────────────────────────────────────────────────────────
  test('TC_API_001 — should register a client, create an order and return a valid orderId', async ({ request }) => {
    const api = new BooksApiClient(request);

    // Step 1: Register a new client with a dynamic email to get a Bearer token
    const clientEmail = randomEmail();
    console.log(`Registering client with email: ${clientEmail}`);

    accessToken = await api.registerClient(
      testData.api.clientRegistration.clientName,
      clientEmail
    );

    expect(accessToken).toBeTruthy();
    console.log(`Access token received: ${accessToken.substring(0, 20)}...`);

    // Step 2: Create an order using the token
    customerName = randomCustomerName();
    console.log(`Creating order for customer: ${customerName}`);

    const result = await api.createOrder(
      accessToken,
      testData.api.order.bookId,
      customerName
    );

    // Step 3: Assert 201 Created status code
    expect(result.status).toBe(201);

    // Step 4: Assert that a valid orderId is returned
    expect(result.orderId).toBeTruthy();
    expect(typeof result.orderId).toBe('string');

    // Store for TC_API_002
    orderId = result.orderId;
    console.log(`Order created successfully. orderId: ${orderId}`);
  });

  // ───────────────────────────────────────────────────────────────────────────
  // TC_API_002 — [GET] Fetch Created Order
  // ───────────────────────────────────────────────────────────────────────────
  test('TC_API_002 — should fetch the order and verify the response payload', async ({ request }) => {
    const api = new BooksApiClient(request);

    // Step 1: Fetch the order using the orderId from TC_API_001
    console.log(`Fetching order: ${orderId}`);
    const result = await api.getOrder(accessToken, orderId);

    // Step 2: Assert 200 OK status code
    expect(result.status).toBe(200);

    // Step 3: Verify the response payload matches what was submitted
    expect(result.body.id).toBe(orderId);
    expect(result.body.bookId).toBe(testData.api.order.bookId);
    expect(result.body.customerName).toBe(customerName);

    console.log(`Order verified: ${JSON.stringify(result.body, null, 2)}`);
  });

});
