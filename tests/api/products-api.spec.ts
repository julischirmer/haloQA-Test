import { test, expect } from "@playwright/test";
import { ProductsApiService } from "../../api/services/products-api.service";
import type { ProductsListResponse } from "../../api/schemas/products.schema";
import { validateSchema } from "../../utils/schemaValidator";
import productsListSchema from "../../api/schemas/productsListSchema.json";

/**
 * API SCENARIO: Validate Product List Endpoint
 *
 * Tests the GET /api/productsList endpoint
 *
 * Validates:
 * - Status code (200)
 * - Response schema validation using external JSON Schema
 * - Non-empty product list
 * - Product data structure
 */

test.describe("API Scenario: Product List Endpoint Validation", () => {
  let productsApi: ProductsApiService;

  test("should return valid product list with correct status code and schema", async ({
    request,
  }) => {
    productsApi = new ProductsApiService(request);
    const response = await productsApi.getAllProducts();

    // Validate status code
    expect(
      response.status(),
      "Fail: Products API did not return 200 status code",
    ).toBe(200);

    // Get response body
    const body: ProductsListResponse =
      await productsApi.getProductsBody(response);

    // Validate response schema
    const isValid = validateSchema(productsListSchema, body);
    expect(isValid, "Fail: Response does not match expected schema").toBe(true);
    expect(
      body.products.length,
      "Fail: Products array is empty",
    ).toBeGreaterThan(0);
  });
});
