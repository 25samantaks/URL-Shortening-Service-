# URL Shortener

A simple REST API that shortens long URLs, redirects short links to the original page, and counts how many times each link is opened. It also includes a web page to try it out.

## Features
- Create a short URL
- Get the original URL from a short code
- Update a short URL
- Delete a short URL
- Get statistics (number of times a link was opened)
- Open a short link and be redirected to the original URL

## Tech Used
- Node.js and Express (server)
- MongoDB and Mongoose (database)
- HTML, CSS and JavaScript (web page)

## How to Run

1. Install [Node.js](https://nodejs.org) and [MongoDB Community Server](https://www.mongodb.com/try/download/community). Make sure MongoDB is running.
2. Download the project: click the green **Code** button, then **Download ZIP**, and extract it.
   Or use Git:
   ```
   git clone https://github.com/25samantaks/URL-Shortening-Service-.git
   ```
3. Open the project folder in a terminal.
4. Install the packages:
   ```
   npm install
   ```
5. Start the server:
   ```
   npm start
   ```
6. Open http://localhost:3000 in your browser.

## API Endpoints
| Action | Request | Success | Errors |
|---|---|---|---|
| Create short URL | `POST /shorten` with `{ "url": "https://example.com" }` | 201 | 400 |
| Get original URL | `GET /shorten/abc123` | 200 | 404 |
| Update short URL | `PUT /shorten/abc123` with `{ "url": "https://new.com" }` | 200 | 400, 404 |
| Delete short URL | `DELETE /shorten/abc123` | 204 | 404 |
| Get statistics | `GET /shorten/abc123/stats` | 200 | 404 |
| Redirect | `GET /abc123` | 302 | 404 |

### Example response
```json
{
  "id": "6761a2f0c1b2a3d4e5f60718",
  "url": "https://www.example.com/some/long/url",
  "shortCode": "abc123",
  "createdAt": "2026-12-17T12:00:00.000Z",
  "updatedAt": "2026-12-17T12:00:00.000Z"
}
```

## Topics Learnt
- **Database indexing:** `shortCode` has a unique index, so lookups are fast and no two links share a code.
- **HTTP redirects:** opening `/abc123` sends a 302 redirect to the original URL. A 302 is used so every visit reaches the server and is counted.

## Settings
| Name | Meaning | Default |
|---|---|---|
| `PORT` | Port the server uses | 3000 |
| `MONGO_URL` | MongoDB connection string | mongodb://127.0.0.1:27017/shortener |

## Folder Structure
```
├── server.js        the API and the redirect
├── package.json     the project's packages
└── public           the web page (HTML, CSS, JavaScript)
```

## Notes
- No authentication is used, as the assignment does not require it.
- Only opening a short link increases its visit count.
