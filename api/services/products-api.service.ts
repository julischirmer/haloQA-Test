import { APIRequestContext } from "@playwright/test";

/**
 * Products API Service
 */
export class ProductsApiService {
  private apiPath: string;

  constructor(private request: APIRequestContext) {
    this.apiPath = "/api";
  }

  /**
   * Get all products from the API
   * Endpoint: GET /api/productsList
   * @returns API Response
   */
  async getAllProducts() {
    const response = await this.request.get(`${this.apiPath}/productsList`);
    return response;
  }

  /**
   * Parse products response body
   * @param response - API Response
   * @returns Parsed JSON body
   */
  async getProductsBody(response: any) {
    return await response.json();
  }
}
