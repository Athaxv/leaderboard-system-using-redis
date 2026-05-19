# Leaderboard

A real-time leaderboard management system built with Express.js and Redis. This project demonstrates how to efficiently manage and query competitive rankings using Redis sorted sets.

## Features

- 🏆 Real-time leaderboard tracking
- 👥 User participation management
- 📊 Dynamic score updates
- ⚡ High-performance queries using Redis sorted sets
- 📱 RESTful API endpoints

## Tech Stack

- **Runtime**: [Bun](https://bun.com) - A fast all-in-one JavaScript runtime
- **Framework**: Express.js
- **Database**: Redis (for sorted sets and fast queries)
- **Language**: TypeScript

## Prerequisites

- [Bun](https://bun.com) installed
- Redis server running locally (or update the connection string in `index.ts`)
- Docker (optional, for running Redis in a container)

## Installation

```bash
bun install
```

## Setup

### Running Redis locally (optional)

Using Docker:
```bash
docker-compose up
```

Or install Redis locally and start the service.

## Running the Application

```bash
bun run index.ts
```

The server will start on `http://localhost:3000` (or the configured port).

## API Endpoints

### 1. Register a User in Contest
**POST** `/participate`

Register a new user to participate in the contest with an initial score of 0.

```bash
curl -X POST http://localhost:3000/participate \
	-H "Content-Type: application/json" \
	-d '{"name": "john_doe"}'
```

Response:
```json
{
	"message": "john_doe added to contest"
}
```

### 2. Increase User Score
**POST** `/leaderboard/score`

Increase a user's score by 10 points.

```bash
curl -X POST http://localhost:3000/leaderboard/score \
	-H "Content-Type: application/json" \
	-d '{"name": "john_doe"}'
```

Response:
```json
{
	"message": "Score increased"
}
```

### 3. Get Top 10 Leaderboard
**GET** `/leaderboard`

Retrieve the top 10 users with their scores, sorted in descending order.

```bash
curl http://localhost:3000/leaderboard
```

Response:
```json
{
	"data": ["john_doe", "100", "jane_smith", "90", "bob_wilson", "80", ...]
}
```

## Project Structure

```
src/
├── index.ts    # Main application file with all API routes
```

## How It Works

- **Redis Sorted Sets**: Uses `ZADD` for adding users, `ZINCRBY` for score updates, and `ZREVRANGE` for retrieving the top 10 users
- **Contest Channel**: All user data is stored under the "leaderboard" channel in Redis
- **Real-time Updates**: Changes are immediately reflected in the leaderboard

## Development

Built as a learning project to understand:
- Low-Level Design (LLD) patterns
- Redis data structures for competitive scoring
- RESTful API design
- Real-time data management
