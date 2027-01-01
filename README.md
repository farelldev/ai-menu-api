# AI-Powered Menu API

A REST API for managing menu items and generating menu descriptions using Google Gemini. Built with Node.js, Express, and SQLite.

## Features

- **Menu Management:** Create, retrieve, update, and delete menu items.
- **Filtering & Search:** Filter menus by category, calories, and keywords.
- **Sorting:** Sort menu items by supported fields, including name, price, and calories.
- **Pagination:** Retrieve menu data in paginated results.
- **AI Description Generation:** Generate menu descriptions using Google Gemini.
- **Database:** SQLite database with initialization and seeding support.
- **API Testing:** Postman collection with example requests.

## Tech Stack

- Node.js
- Express.js
- SQLite with Better-SQLite3
- Google Gemini API
- Postman

## Project Structure

```text
ai-menu-api/
├── sql/
│   └── init.sql
├── src/
│   ├── controllers/
│   │   └── menuController.js
│   ├── models/
│   │   └── menuModel.js
│   ├── routes/
│   │   └── menuRoutes.js
│   ├── db.js
│   ├── server.js
│   └── swagger.js
├── .env.example
├── package.json
├── package-lock.json
├── README.md
└── ai-menu-api.postman_collection.json
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/farelldev/ai-menu-api.git
cd ai-menu-api
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables in a `.env` file:

```env
PORT=3000
GEMINI_API_KEY=your_api_key
BASE_URL=http://localhost:3000
```

4. Initialize the database:

```bash
npm run init-db
```

5. Start the server:

```bash
npm start
```

The API will be available at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/menu` | Retrieve menu items |
| GET | `/menu/:id` | Retrieve a menu item by ID |
| POST | `/menu` | Create a menu item |
| PUT | `/menu/:id` | Update a menu item |
| DELETE | `/menu/:id` | Delete a menu item |
| POST | `/menu/ai/generate-description` | Generate a menu description using Gemini |

## Query Parameters

The `GET /menu` endpoint supports filtering, searching, sorting, and pagination.

Example:

```http
GET /menu?category=drinks&sort=price&order=asc&page=1&limit=5
```

| Parameter | Example | Description |
|---|---|---|
| `category` | `foods` | Filter by category |
| `sort` | `price` | Field used for sorting |
| `order` | `asc` / `desc` | Sorting direction |
| `page` | `1` | Current page |
| `limit` | `5` | Number of items per page |
| `search` | `es` | Search menu items by keyword |

## Gemini AI Integration

The API includes an endpoint for generating menu descriptions based on a food or drink name.

**Endpoint**

```http
POST /menu/ai/generate-description
```

**Request Body**

```json
{
  "name": "Es Jeruk"
}
```

**Response**

```json
{
  "description": "Freshly squeezed orange juice served chilled over ice."
}
```

The endpoint uses Google Gemini to generate a description from the provided menu name.

## Postman Collection

A Postman collection is included in the repository for testing the available endpoints.

Import `ai-menu-api.postman_collection.json` into Postman to access the example requests and request configurations.

## Author

**Farelldeo Lionel Chalvary**

Software Engineering Student | Backend Developer

## License

This project is licensed under the MIT License.