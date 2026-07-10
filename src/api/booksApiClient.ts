import { APIRequestContext } from '@playwright/test';

/**
 * BooksApiClient
 * Wrapper for the Simple Books API (https://simple-books-api.click)
 * Handles authentication and order operations.
 */
export class BooksApiClient {
  constructor(private request: APIRequestContext) {}

  /**
   * Registers a new API client and returns a Bearer token.
   * POST /api-clients/
   * @param clientName - Name of the client
   * @param clientEmail - Must be unique per registration
   */
  async registerClient(clientName: string, clientEmail: string): Promise<string> {
    const response = await this.request.post('/api-clients/', {
      data: {
        clientName,
        clientEmail,
      },
    });

    const body = await response.json();
    return body.accessToken as string;
  }

  /**
   * Creates a new book order using the provided Bearer token.
   * POST /orders
   * @param accessToken - Bearer token from registerClient()
   * @param bookId - ID of the book to order
   * @param customerName - Name of the customer
   */
  async createOrder(
    accessToken: string,
    bookId: number,
    customerName: string
  ): Promise<{ status: number; orderId: string }> {
    const response = await this.request.post('/orders', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      data: {
        bookId,
        customerName,
      },
    });

    const body = await response.json();
    return {
      status: response.status(),
      orderId: body.orderId as string,
    };
  }

  /**
   * Fetches an existing order by ID.
   * GET /orders/:orderId
   * @param accessToken - Bearer token from registerClient()
   * @param orderId - Order ID from createOrder()
   */
  async getOrder(
    accessToken: string,
    orderId: string
  ): Promise<{ status: number; body: Record<string, unknown> }> {
    const response = await this.request.get(`/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const body = await response.json();
    return {
      status: response.status(),
      body,
    };
  }
}
