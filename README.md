# Library Management System Backend

This backend application provides user authentication, role-based access control, book management, member management, and borrow/return workflows for a library.

The API supports two roles:
- `librarian` — manage books and members
- `member` — view books, borrow books, and return books

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- express-validator
- Swagger

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file at the project root:

```env
PORT=5000
DATABASE_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/library
JWT_SECRET=your_jwt_secret
```

3. Start the server

```bash
npm run dev
```

## API Documentation

Swagger UI is available after the server starts at:

- `http://localhost:5000/api-docs`

Use Swagger to explore endpoints, view request schemas, and test routes directly from the browser.

## Testing with Postman

You can test the API in Postman by following these steps:

1. Create a new request collection.
2. Add these endpoints:
   - `POST http://localhost:5000/api/auth/register`
   - `POST http://localhost:5000/api/auth/login`
   - `GET http://localhost:5000/api/books`
   - `POST http://localhost:5000/api/books`
   - `POST http://localhost:5000/api/books/:id/borrow`
   - `POST http://localhost:5000/api/books/:id/return`
   - `GET http://localhost:5000/api/members`
   - `GET http://localhost:5000/api/members/me/books`
3. Use `application/json` for body requests.
4. Save the login token and add it to the `Authorization` header for protected routes:

```text
Authorization: Bearer <token>
```

### Example request bodies

`POST /api/auth/register`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

`POST /api/auth/login`

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

`POST /api/books` (librarian only)

```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "9780743273565",
  "category": "Fiction",
  "quantity": 5,
  "availableQuantity": 5
}
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Books

- `POST /api/books` (librarian only)
- `GET /api/books`
- `GET /api/books/:id`
- `PUT /api/books/:id` (librarian only)
- `DELETE /api/books/:id` (librarian only)
- `POST /api/books/:id/borrow` (member only)
- `POST /api/books/:id/return` (member only)

### Members

- `GET /api/members` (librarian only)
- `DELETE /api/members/:id` (librarian only)
- `GET /api/members/me/books` (member only)

## Notes

- Use `Authorization: Bearer <token>` for all protected endpoints.
- Search and pagination are supported on `GET /api/books`.
- Default registration creates users with the `member` role.
