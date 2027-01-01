const id = [{ in: "path", name: "id", required: true, description: "Menu item ID", schema: { type: "integer", example: 1 } }];
const q = (name, description, schema = { type: "string" }) => ({ in: "query", name, description, schema });
const body = (properties, required) => ({
  required: true,
  content: { "application/json": { schema: { type: "object", required, properties } } }
});
const res = (code, description) => ({ [code]: { description } });

const menu = body({
  name: { type: "string", example: "Iced Caffe Latte" },
  category: { type: "string", example: "drinks" },
  calories: { type: "integer", example: 180 },
  price: { type: "integer", example: 25000 },
  ingredients: { type: "array", items: { type: "string" }, example: ["coffee", "milk", "ice", "sugar"] },
  description: { type: "string", example: "Classic iced coffee with milk" }
});

module.exports = {
  openapi: "3.0.0",
  info: {
    title: "AI-Powered Menu API",
    version: "1.0.0",
    description: "REST API for managing a menu catalog, with AI-generated descriptions powered by Gemini."
  },
  paths: {
    "/menu": {
      get: {
        summary: "Get all menu items",
        parameters: [
          q("category", "Filter by category", { type: "string", example: "drinks" }),
          q("search", "Search by keyword", { type: "string", example: "latte" }),
          q("sort", "Field to sort by", { type: "string", example: "price" }),
          q("order", "Sort direction", { type: "string", enum: ["asc", "desc"] }),
          q("page", "Page number", { type: "integer", example: 1 }),
          q("limit", "Items per page", { type: "integer", example: 5 })
        ],
        responses: res(200, "List of menu items")
      },
      post: { summary: "Create a menu item", requestBody: menu, responses: res(201, "Menu item created") }
    },
    "/menu/{id}": {
      get: { summary: "Get a menu item by ID", parameters: id, responses: res(200, "Menu item details") },
      put: { summary: "Update a menu item", parameters: id, requestBody: menu, responses: res(200, "Menu item updated") },
      delete: { summary: "Delete a menu item", parameters: id, responses: res(200, "Menu item deleted") }
    },
    "/menu/ai/generate-description": {
      post: {
        summary: "Generate a menu description with Gemini AI",
        requestBody: body({ name: { type: "string", example: "Fried Rice" } }, ["name"]),
        responses: {
          ...res(200, "Generated description"),
          ...res(400, "Name is required"),
          ...res(500, "AI error")
        }
      }
    }
  }
};