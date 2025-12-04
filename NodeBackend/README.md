# Node Backend

## Description
A Node.js backend project for building scalable server applications.

## Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- Git
- MySQL database

## Environment Variables
Create a `.env` file in the project root with the following variables:

```env
NODE_ENV=development
PORT=8080
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=node_backend
DB_PORT=3306
```


## Installation
```bash
npm install
```

## Usage
```bash
npm run setup
npm start
```

## Setup
The `setup` command initializes the project by loading mock data into your environment. Run this before starting the server for the first time.


## Features
- Express.js server setup
- RESTful API endpoints
- Environment configuration
- Error handling

## Dependencies
- express
- dotenv
- nodejs

## Getting Started
1. Clone the repository
2. Install dependencies: `npm install`
4. Run setup to initialize mock data: `npm run setup`
5. Start the server: `npm start`



## API Endpoints

- **GET /users**: Returns a paginated list of users.

	- **Query parameters**:
		- `limit` — number of users to return per request. Default: `30`.
				- **Type**: integer
				- **Behavior**: If omitted, the server uses `30`. The value is passed directly to SQL `LIMIT`.

		- `skip` — number of users to skip (used as SQL `OFFSET`). Default: `0`.
				- **Type**: integer
				- **Behavior**: If omitted, the server uses `0`. The value is passed directly to SQL `OFFSET`.

	- **Response (JSON)**: Contains the returned users and pagination info.

		Example:

		```json
		{
			"users": [
				{ "id": 1, "name": "Alice" },
				{ "id": 2, "name": "Bob" }
			],
			"total": 123,
			"skip": 0,
			"limit": 30
		}
		```

	- **Quick curl**:

		```bash
		curl "http://localhost:3000/users?limit=10&skip=20"
		```

	- **Implementation note**: The server reads `limit` and `skip` from the query string and falls back to `30` and `0` respectively when missing. The endpoint returns `total` (total users count) to help with client-side paging.



